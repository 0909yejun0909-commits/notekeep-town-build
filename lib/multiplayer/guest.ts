'use client';

import { bus } from '@/game/bus';
import { publishWorld, walk } from '@/lib/vault/open';
import { makeLinkResolver } from '@/lib/vault/parse';
import { parseTownEdits } from '@/lib/townEdits';
import type { NoteRef, VaultHandle } from '@/lib/types';
import { homeBalance, showHostPurse, startVisitingWallet, stopWallet, subscribeWallet, walletNow } from '@/lib/walletStore';
import { base64ToBytes, importRoomKey } from './crypto.ts';
import { NO_PERMS, type HostOp, type HostResult, type NoteResponse, type Perms, type PurseView, type WorldPayload } from './protocol.ts';
import { Room, RoomError } from './room.ts';
import { RELAY_URL, endSession, setGuestAccess, setHostRequester, setSessionShare, startSession, type SessionEnd } from './session.ts';
import { boardId, lifetimeCoins, metPlayer } from '@/lib/coinLedger';
import { deriveRoom, normalizeCode, playerId } from './worldCode.ts';

// A visit to someone else's world. The visitor finds the world's relay room by its code, says
// who they are, and is sent the world as the host lets them see it, along with what they may do
// in it. Reading, writing and building all go to the host as requests; the host decides.

// A code typed in, or in the address after #join= (never sent to a server). `arriving` is set
// when the page was reloaded to travel here, so the journey's animation carries on.
// `town`: a code after #world= instead, for a ready-made world or home (lib/vault/open.ts
// townWithCode), which needs no one else's computer.
// `restart`: with a new copy of that ready-made world.
export type Invite = { code: string; arriving: boolean; town?: boolean; restart?: boolean };

export class JoinError extends Error {
  reason: SessionEnd;
  constructor(reason: SessionEnd) {
    super(reason);
    this.reason = reason;
  }
}

const REQUEST_TIMEOUT_MS = 15_000;
const WORLD_TIMEOUT_MS = 15_000;

// Read once and taken out of the address, so a reload goes home rather than back again.
let invite: Invite | null | undefined;
export function readInvite(): Invite | null {
  if (invite === undefined) {
    const params = new URLSearchParams(location.hash.slice(1));
    const code = params.get('join');
    const town = params.get('world');
    invite = code ? { code, arriving: params.get('tp') === '1' } : town ? { code: town, arriving: true, town: true, restart: params.get('new') === '1' } : null;
    if (invite) history.replaceState(null, '', location.pathname + location.search);
  }
  return invite;
}

// The address that takes this browser to a world: the page, reloaded, with the code after the #.
export function travelUrl(code: string): string {
  return `${location.pathname}${location.search}#join=${encodeURIComponent(code)}&tp=1`;
}

export function townUrl(code: string, restart = false): string {
  return `${location.pathname}${location.search}#world=${encodeURIComponent(code)}${restart ? '&new=1' : ''}`;
}

// Joins the world with this code.
export async function joinWorld(
  code: string,
  name: string,
  localDir: FileSystemDirectoryHandle | null,
  onVault: (v: VaultHandle) => void,
): Promise<void> {
  if (!RELAY_URL) throw new JoinError('no-relay');
  const clean = normalizeCode(code);
  if (!clean) throw new JoinError('bad-code');
  const { roomId, key } = await deriveRoom(clean);
  return enter(roomId, key, clean, name, localDir, onVault);
}

// What the town outside looks like: house exteriors and the host's village edits.
function exteriorKey(p: WorldPayload): string {
  return JSON.stringify([
    p.world.regions.map((r) => r.houses.map((h) => [h.id, h.variant, h.material, h.wallColor, h.roofColor])),
    p.town ? parseTownEdits(p.town) : null,
  ]);
}

// Joins a relay room by its id and key, however they were come by.
export async function joinRoom(
  invite: { roomId: string; key: string },
  name: string,
  localDir: FileSystemDirectoryHandle | null,
  onVault: (v: VaultHandle) => void,
): Promise<void> {
  let key: CryptoKey;
  try {
    key = await importRoomKey(invite.key);
  } catch {
    throw new JoinError('broken-link');
  }
  return enter(invite.roomId, key, null, name, localDir, onVault);
}

async function enter(
  roomId: string,
  key: CryptoKey,
  code: string | null,
  name: string,
  localDir: FileSystemDirectoryHandle | null,
  onVault: (v: VaultHandle) => void,
): Promise<void> {

  // Read the local copy before joining: once in the room, nothing may await before the
  // listeners below are attached, or the presence of people already there is lost.
  const local = new Map<string, FileSystemFileHandle>();
  if (localDir) await walk(localDir, '', local);
  const resolveLocal = makeLinkResolver([...local.keys()]);
  // Notes by exact path only — a same-named file elsewhere in the guest's copy is a
  // different note. Embeds resolve by name, the way Obsidian does.
  const readLocalNote = async (id: string): Promise<File | null> => (await local.get(id)?.getFile()) ?? null;
  const readLocalEmbed = async (link: string): Promise<File | null> => {
    const path = resolveLocal(link);
    return (path && (await local.get(path)?.getFile())) || null;
  };

  let room: Room;
  try {
    room = await Room.join(RELAY_URL, roomId, key);
  } catch (err) {
    throw new JoinError(err instanceof RoomError ? err.reason : 'relay-unreachable');
  }

  const pending = new Map<string, { resolve: (r: NoteResponse) => void; reject: (e: Error) => void; timer: ReturnType<typeof setTimeout> }>();
  let reqCounter = 0;
  const ask = (path: string, kind: 'text' | 'binary') =>
    new Promise<NoteResponse>((resolve, reject) => {
      const reqId = String(++reqCounter);
      const timer = setTimeout(() => {
        pending.delete(reqId);
        reject(new Error("Couldn't reach the host.", { cause: 'host' }));
      }, REQUEST_TIMEOUT_MS);
      pending.set(reqId, { resolve, reject, timer });
      room.send('host', { t: 'note-req', reqId, path, kind }).catch(() => {});
    });

  // Things asked of the host, each answered by a `res` with the same id.
  const asked = new Map<string, { resolve: (r: HostResult) => void; timer: ReturnType<typeof setTimeout> }>();
  const request = (op: HostOp) =>
    new Promise<HostResult>((resolve) => {
      const reqId = `q${++reqCounter}`;
      const timer = setTimeout(() => {
        asked.delete(reqId);
        resolve({ ok: false, error: "Couldn't reach the host." });
      }, REQUEST_TIMEOUT_MS);
      asked.set(reqId, { resolve, timer });
      room.send('host', { t: 'req', reqId, ...op }).catch(() => {
        clearTimeout(timer);
        asked.delete(reqId);
        resolve({ ok: false, error: 'That was too large to send.' });
      });
    });

  let perms: Perms = NO_PERMS;
  let latest: WorldPayload | null = null;
  const findNote = (id: string): NoteRef | undefined =>
    latest?.world.regions.flatMap((r) => r.houses.flatMap((h) => h.rooms.flatMap((rm) => rm.notes))).find((n) => n.id === id);

  // The same functions for the whole visit: a reader open on a note mustn't start over each
  // time the host sends the world again.
  const readNote = async (id: string) => {
    const file = await readLocalNote(id);
    if (file) return file.text();
    const res = await ask(id, 'text');
    if (!res.ok) throw new Error(res.error, { cause: 'host' });
    return res.text ?? '';
  };
  const readBinary = async (path: string) => {
    const file = await readLocalEmbed(path);
    if (file) return file;
    const res = await ask(path, 'binary');
    if (!res.ok) throw new Error(res.error, { cause: 'host' });
    return new Blob([base64ToBytes(res.b64 ?? '')], { type: res.mime ?? '' });
  };
  const writeNote = async (id: string, content: string) => {
    const res = await request({ op: 'note-write', path: id, text: content });
    if (!res.ok) throw new Error(res.error, { cause: 'host' });
    // From here on the host's copy is the newer one.
    local.delete(id);
  };
  const createNote = async (folder: string, title: string) => {
    const res = await request({ op: 'note-create', folder, title });
    if (!res.ok) throw new Error(res.error, { cause: 'host' });
    // The host sends the world with the note in it before it answers.
    const note = res.noteId ? findNote(res.noteId) : undefined;
    if (!note || !latest) throw new Error('The note was made, but the host has not sent it yet.', { cause: 'host' });
    return { world: latest.world, note };
  };
  // Writing is only offered when the host allows it; the host checks again when asked.
  const makeHandle = (p: WorldPayload): VaultHandle => ({
    world: p.world, readNote, readBinary, ...(perms.write ? { writeNote, createNote } : {}),
  });

  const game = () => (window as any).__game;
  // The host's world, put on screen. What changed is judged against what's on screen now, so the
  // host echoing this visitor's own building back doesn't redraw the town under them.
  let building = false;
  let held: WorldPayload | null = null;
  let townDirty = false;
  const apply = (p: WorldPayload, initial: boolean) => {
    latest = p;
    // In the middle of building: the host's news waits until this visitor is done.
    if (building || townDirty) {
      held = p;
      return;
    }
    held = null;
    const reg = game()?.registry;
    const shown = reg?.get('world');
    const before = shown ? exteriorKey({ ...p, world: shown, town: reg.get('sessionTown') ?? undefined }) : '';
    const exteriorChanged = before !== exteriorKey(p);
    const layoutsChanged = JSON.stringify(reg?.get('sessionLayouts') ?? {}) !== JSON.stringify(p.layouts);
    // The scenes change the world they're given (a new coat of paint shows at once), so they get
    // a copy: `latest` stays what the host said.
    const mine: WorldPayload = structuredClone(p);
    publishWorld(mine.world, null, { layouts: mine.layouts, town: mine.town, biome: mine.biome });
    onVault(makeHandle(mine));
    setSessionShare(p.share);
    if (!initial && (exteriorChanged || layoutsChanged)) bus.emit('world-updated', { exteriorChanged });
  };

  // This visitor's changes to the grounds, sent once they've stopped for a moment, or when they
  // finish building.
  let townTimer: ReturnType<typeof setTimeout> | null = null;
  const sendTown = async () => {
    if (townTimer) clearTimeout(townTimer);
    townTimer = null;
    const town = game()?.registry?.get('sessionTown');
    if (!townDirty || !town) return;
    const res = await request({ op: 'town', town: structuredClone(town) });
    townDirty = false;
    if (!res.ok) bus.emit('guest-refused', { error: res.error });
    else if (held) apply(held, false);
  };
  const onTownEdited = () => {
    townDirty = true;
    if (building) return;
    if (townTimer) clearTimeout(townTimer);
    townTimer = setTimeout(() => void sendTown(), 400);
  };
  const onBuild = () => {
    building = true;
  };
  const onBuilt = () => {
    building = false;
    if (townDirty) void sendTown();
    else if (held) apply(held, false);
  };
  // The host said no to a change that's already on screen: back to what the host last sent.
  const onRefused = ({ error }: { error: string }) => {
    bus.emit('visit-notice', { text: error });
    if (latest) apply(latest, false);
  };
  bus.on('guest-town-edited', onTownEdited);
  bus.on('open-town-editor', onBuild);
  bus.on('close-town-editor', onBuilt);
  bus.on('guest-refused', onRefused);

  // What the host lets this visitor do. Building needs coins: the visitor's own, brought
  // along, or the host's purse when the host shares it.
  const access = (next: Perms, hostName: string, purse: PurseView | null) => {
    const changed = JSON.stringify(next) !== JSON.stringify(perms);
    perms = next;
    setGuestAccess(next, hostName);
    if (!next.build) {
      if (walletNow().active) stopWallet();
    } else if (next.hostCoins && purse) {
      showHostPurse(purse, async (action) => {
        const res = await request(action);
        if (!res.ok) bus.emit('visit-notice', { text: res.error });
      });
    } else {
      startVisitingWallet();
    }
    if (!changed) return;
    if (latest && joined) onVault(makeHandle({ ...latest, world: game()?.registry?.get('world') ?? latest.world }));
    bus.emit('perms-changed', undefined);
  };

  // The host keeps a note of each visitor's own purse and what they've spent of it here.
  let lastBalance: number | null = null;
  const offWallet = subscribeWallet(() => {
    const w = walletNow();
    if (!w.active || w.source !== 'visiting') {
      lastBalance = null;
      return;
    }
    if (lastBalance === w.balance) return;
    const spent = lastBalance !== null && w.balance < lastBalance ? lastBalance - w.balance : 0;
    lastBalance = w.balance;
    room.send('host', { t: 'status', coins: w.balance, spent, board: { id: boardId(), total: lifetimeCoins() } }).catch(() => {});
  });

  const hello = () => room.send('host', { t: 'hello', playerId: playerId(), name, coins: homeBalance(), board: { id: boardId(), total: lifetimeCoins() } }).catch(() => {});

  let first: (p: WorldPayload) => void = () => {};
  let failed: (reason: SessionEnd) => void = () => {};
  const firstWorld = new Promise<WorldPayload>((resolve, reject) => {
    first = resolve;
    failed = (reason) => reject(new JoinError(reason));
  });
  const worldTimer = setTimeout(() => failed('broken-link'), WORLD_TIMEOUT_MS);
  let joined = false;

  // Listen before anything is sent: the host's presence arrives right after we join.
  const offRoom = room.on((e) => {
    if (e.kind === 'dropped' && joined) bus.emit('visit-notice', { text: 'The connection dropped. Getting it back...' });
    if (e.kind === 'reconnected') hello();
    if (e.kind === 'reconnected' && joined) bus.emit('visit-notice', { text: 'Connected again.' });
    if (e.kind === 'closed' && !joined) failed(e.reason);
    if (e.kind === 'undecryptable' && e.from === room.hostId && !joined) failed('broken-link');
    if (e.kind !== 'message' || e.from !== room.hostId) return;
    if (e.msg.t === 'world') {
      if (joined) apply(e.msg, false);
      else first(e.msg);
    } else if (e.msg.t === 'note-res') {
      const waiting = pending.get(e.msg.reqId);
      if (!waiting) return;
      clearTimeout(waiting.timer);
      pending.delete(e.msg.reqId);
      waiting.resolve(e.msg);
    } else if (e.msg.t === 'res') {
      const waiting = asked.get(e.msg.reqId);
      if (!waiting) return;
      clearTimeout(waiting.timer);
      asked.delete(e.msg.reqId);
      const { t: _t, reqId: _id, ...result } = e.msg;
      waiting.resolve(result as HostResult);
    } else if (e.msg.t === 'you') {
      access(e.msg.perms, e.msg.hostName, e.msg.purse);
      if (e.msg.board) metPlayer(e.msg.board.id, e.msg.hostName, e.msg.board.total);
    } else if (e.msg.t === 'bye') {
      if (joined) endSession(e.msg.reason);
      else failed(e.msg.reason);
    }
  });

  startSession(room, 'guest', name, { share: 'notes', code }, () => {
    offRoom();
    offWallet();
    setHostRequester(null);
    if (walletNow().active && walletNow().source !== 'own') stopWallet();
    if (townTimer) clearTimeout(townTimer);
    bus.off('guest-town-edited', onTownEdited);
    bus.off('open-town-editor', onBuild);
    bus.off('close-town-editor', onBuilt);
    bus.off('guest-refused', onRefused);
    for (const waiting of asked.values()) {
      clearTimeout(waiting.timer);
      waiting.resolve({ ok: false, error: "Couldn't reach the host." });
    }
    asked.clear();
    clearTimeout(worldTimer);
    for (const waiting of pending.values()) {
      clearTimeout(waiting.timer);
      waiting.reject(new Error("Couldn't reach the host.", { cause: 'host' }));
    }
    pending.clear();
  });
  setHostRequester(request);
  hello();

  let payload: WorldPayload;
  try {
    payload = await firstWorld;
  } catch (err) {
    endSession(null);
    throw err;
  }
  clearTimeout(worldTimer);
  joined = true;
  apply(payload, true);
}
