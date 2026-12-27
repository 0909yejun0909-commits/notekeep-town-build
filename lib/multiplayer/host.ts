'use client';

import { useSyncExternalStore } from 'react';
import { bus } from '@/game/bus';
import { applyExteriorOverride, getExteriorOverride, saveExteriorOverride } from '@/lib/exteriorStore';
import { getLayout, saveLayout } from '@/lib/interiorStore';
import { emptyTownEdits, loadTownEdits, saveTownEdits, type TownEdits } from '@/lib/townEdits';
import { HOUSE_FOOTPRINT } from '@/lib/houseCatalog';
import type { House, InteriorLayout, TownBiome, VaultHandle, WorldModel } from '@/lib/types';
import { available } from '@/lib/wallet';
import { computeDefaultLayout } from '@/lib/interiorLayout';
import { boardId, lifetimeCoins, metPlayer } from '@/lib/coinLedger';
import { buy, commitLayoutChange, creditReturned, noteSaved, purseNow, spend, subscribeWallet, unlockAll, walletNow } from '@/lib/walletStore';
import { bytesToBase64 } from './crypto.ts';
import { noteIdsOf, resolveNoteRequest } from './noteAccess.ts';
import { MAX_NOTE_BYTES, type HostOp, type HostResult, type NoteResponse, type Perms, type ShareMode, type WorldPayload } from './protocol.ts';
import { Room, RoomError } from './room.ts';
import { END_MESSAGES, RELAY_URL, endSession, getSession, onPresence, playerName, startSession } from './session.ts';
import {
  everyoneLeft, onVisitorChange, openVisitors, permsOf, recordVisitor, visitor, visitorArrived, visitorIsAt, visitorLeft,
} from './visitors.ts';
import { deriveRoom, resetWorldCode, worldCodeFor } from './worldCode.ts';

// The owner's side of a shared world. The world is open while its owner is in it with visitors
// switched on: a relay room found by the world's code. Every visitor is known by the id they
// say hello with, and everything a visitor asks for is checked here against what the owner
// allows them (lib/multiplayer/visitors.ts) before it's done.

function hostFingerprint(): string | undefined {
  return (window as any).__game?.registry?.get('vaultFingerprint');
}

// The town exactly as the host sees it: saved exteriors baked into each house, every
// saved interior alongside, previews blanked unless notes are shared.
export function buildWorldPayload(world: WorldModel, fingerprint: string | undefined, share: ShareMode): WorldPayload {
  const copy: WorldModel = structuredClone(world);
  const layouts: Record<string, InteriorLayout> = {};
  for (const region of copy.regions) {
    for (const house of region.houses) {
      if (fingerprint) {
        const exterior = getExteriorOverride(fingerprint, house.id);
        if (exterior) applyExteriorOverride(house, exterior);
        for (const room of house.rooms) {
          const layout = getLayout(fingerprint, room.id);
          if (layout) layouts[room.id] = layout;
        }
      }
      if (share === 'town') {
        for (const room of house.rooms) for (const note of room.notes) note.preview = '';
      }
    }
  }
  const biome = typeof window !== 'undefined' ? ((window as any).__game?.registry?.get('townBiome') as TownBiome | undefined) : undefined;
  return { world: copy, layouts, share, town: fingerprint ? loadTownEdits(fingerprint) : emptyTownEdits(), ...(biome ? { biome } : {}) };
}

// A visitor's town edits, laid over the host's: land bought and trees cut are never lost to a
// visitor's older copy, and where houses stand stays the host's say.
export function mergeTown(host: TownEdits, guest: TownEdits): TownEdits {
  return {
    ...guest,
    plots: [...new Set([...host.plots, ...guest.plots])],
    cut: [...new Set([...host.cut, ...guest.cut])],
    houses: host.houses,
    // Putting a house away is its owner's to do.
    stored: host.stored,
    size: host.size,
  };
}

// Whether a visitor's new spot for a house is one the game could have picked: near where it stands
// (game/housePlacement.ts spotForShape looks 16 tiles around) and clear of every other house.
export function spotAllowed(houses: House[], pins: TownEdits['houses'], houseId: string, variant: number, at: [number, number]): boolean {
  const from = pins[houseId];
  if (!from || Math.abs(at[0] - from[0]) > 30 || Math.abs(at[1] - from[1]) > 30) return false;
  const [w, h] = HOUSE_FOOTPRINT[variant] ?? HOUSE_FOOTPRINT[0];
  return houses.every((o) => {
    const p = pins[o.id];
    if (o.id === houseId || !p) return true;
    const [ow, oh] = HOUSE_FOOTPRINT[o.variant] ?? HOUSE_FOOTPRINT[0];
    return at[0] + w <= p[0] || p[0] + ow <= at[0] || at[1] + h <= p[1] || p[1] + oh <= at[1];
  });
}

// What a visitor may unlock with the owner's coins: looks for houses and rooms, not outfits.
const BUILD_UNLOCKS = /^(shape|material|wall|roof|roomSize):/;

// Where a visitor may add a note: a house's folder or a folder inside one. '' is the vault's
// root, allowed only when the town has loose notes there.
export function folderInTown(world: WorldModel, folder: string): boolean {
  const houses = world.regions.flatMap((r) => r.houses.map((h) => h.id));
  if (folder === '') return houses.includes('.');
  if (folder.split('/').some((seg) => seg === '' || seg.startsWith('.'))) return false;
  return houses.some((id) => id !== '.' && (folder === id || folder.startsWith(`${id}/`)));
}

// ---- Whether the world is open, for the settings panel ----

export type HostStatus = { state: 'closed' | 'opening' | 'open' | 'error'; error: string | null; code: string | null };
let status: HostStatus = { state: 'closed', error: null, code: null };
const statusListeners = new Set<() => void>();
const CLOSED: HostStatus = { state: 'closed', error: null, code: null };

function setStatus(patch: Partial<HostStatus>) {
  status = { ...status, ...patch };
  statusListeners.forEach((l) => l());
}

export function useHostStatus(): HostStatus {
  return useSyncExternalStore(
    (cb) => {
      statusListeners.add(cb);
      return () => statusListeners.delete(cb);
    },
    () => status,
    () => CLOSED,
  );
}

const wantedKey = (fingerprint: string) => `worldopen:${fingerprint}`;

// Whether this town's owner left it open to visitors last time.
export function worldWanted(fingerprint: string): boolean {
  try {
    return localStorage.getItem(wantedKey(fingerprint)) === '1';
  } catch {
    return false;
  }
}

function rememberWanted(fingerprint: string, wanted: boolean) {
  try {
    if (wanted) localStorage.setItem(wantedKey(fingerprint), '1');
    else localStorage.removeItem(wantedKey(fingerprint));
  } catch {
    // Storage unavailable: it's just not remembered.
  }
}

// The code of the town that's open in this tab, for the settings panel.
export function showWorldCode(): string | null {
  const fingerprint = hostFingerprint();
  if (!fingerprint) return null;
  const code = worldCodeFor(fingerprint);
  if (status.code !== code) setStatus({ code });
  return code;
}

let sendHomeNow: ((playerId: string) => void) | null = null;

// Sends an online visitor back to their own title screen. They can come back.
export function sendHome(playerId: string) {
  sendHomeNow?.(playerId);
}

export function closeWorld() {
  const fingerprint = hostFingerprint();
  if (fingerprint) rememberWanted(fingerprint, false);
  if (getSession().role === 'host') endSession(null);
  setStatus({ state: 'closed', error: null });
}

// A new code: the world closes, and whoever had the old code can't find it any more.
export function newWorldCode(): string | null {
  const fingerprint = hostFingerprint();
  if (!fingerprint) return null;
  const wasOpen = status.state === 'open' || status.state === 'opening';
  if (getSession().role === 'host') endSession(null);
  const code = resetWorldCode(fingerprint);
  setStatus({ state: 'closed', error: wasOpen ? 'New code made. Switch visitors on again to open the world with it.' : null, code });
  rememberWanted(fingerprint, false);
  return code;
}

// Opens the world to visitors. `onWorld` is told when a visitor's request changed the world
// (a note added), so the page's own copy follows.
export async function openWorld(vault: VaultHandle, onWorld: (world: WorldModel) => void): Promise<void> {
  if (status.state === 'opening' || status.state === 'open') return;
  const fingerprint = hostFingerprint();
  if (!RELAY_URL) return setStatus({ state: 'error', error: END_MESSAGES['no-relay'] });
  if (!fingerprint) return setStatus({ state: 'error', error: 'Open a town of your own first.' });
  const code = worldCodeFor(fingerprint);
  setStatus({ state: 'opening', error: null, code });
  let room: Room;
  try {
    const { roomId, key } = await deriveRoom(code);
    room = await Room.create(RELAY_URL, key, roomId);
  } catch (err) {
    setStatus({ state: 'error', error: END_MESSAGES[err instanceof RoomError ? err.reason : 'relay-unreachable'] });
    return;
  }
  rememberWanted(fingerprint, true);
  openVisitors(fingerprint);

  // The town as it is now, not when it was opened: a note or room added since must reach
  // visitors who come later.
  const liveWorld = (): WorldModel => ((window as any).__game?.registry?.get('world') as WorldModel | undefined) ?? vault.world;
  const allowedMedia = new Set<string>();
  // Who's here: relay connection -> the player it said it was.
  const peers = new Map<string, string>();
  const share = (perms: Perms): ShareMode => (perms.read ? 'notes' : 'town');

  const sendYou = (peerId: string) => {
    const perms = permsOf(peers.get(peerId) ?? '');
    room.send(peerId, { t: 'you', perms, hostName: getSession().name, purse: perms.build && perms.hostCoins ? purseNow() : null, board: { id: boardId(), total: lifetimeCoins() } }).catch(() => {});
  };
  const sendWorld = (peerId: string) => {
    const perms = permsOf(peers.get(peerId) ?? '');
    room.send(peerId, { t: 'world', ...buildWorldPayload(liveWorld(), fingerprint, share(perms)) }).catch(() => {});
  };
  const sendWorldToAll = () => {
    for (const peerId of peers.keys()) sendWorld(peerId);
  };

  const roomsOf = (world: WorldModel) => world.regions.flatMap((r) => r.houses.flatMap((h) => h.rooms.map((room) => ({ house: h, room }))));

  // One thing a visitor asked for, done if they're allowed it.
  const perform = async (playerId: string, op: HostOp): Promise<HostResult> => {
    const perms = permsOf(playerId);
    const no = (error: string): HostResult => ({ ok: false, error });
    const world = liveWorld();
    switch (op.op) {
      case 'note-write': {
        if (!perms.write) return no("The owner hasn't let you edit notes here.");
        if (!vault.writeNote) return no("This world's notes can't be changed.");
        if (!noteIdsOf(world).has(op.path)) return no('That note is not in this town.');
        if (new TextEncoder().encode(op.text).length > MAX_NOTE_BYTES) return no('This note is too large.');
        await vault.writeNote(op.path, op.text);
        noteSaved(op.path, op.text, op.path.split('/').pop()?.replace(/\.md$/i, '') ?? op.path);
        recordVisitor(playerId, { add: { notesEdited: 1 } });
        bus.emit('remote-note-saved', { id: op.path });
        return { ok: true };
      }
      case 'note-create': {
        if (!perms.write) return no("The owner hasn't let you add notes here.");
        if (!vault.createNote) return no("Notes can't be added to this world.");
        if (!folderInTown(world, op.folder)) return no("Notes can only go in one of the town's houses.");
        const made = await vault.createNote(op.folder, op.title);
        onWorld(made.world);
        recordVisitor(playerId, { add: { notesCreated: 1 } });
        sendWorldToAll();
        return { ok: true, noteId: made.note.id };
      }
      case 'layout': {
        if (!perms.build) return no("The owner hasn't let you build here.");
        const found = roomsOf(world).find((r) => r.room.id === op.roomId);
        if (!found) return no('That room is not in this town.');
        const before = getLayout(fingerprint, op.roomId) ?? computeDefaultLayout(found.house, found.room);
        if (perms.hostCoins) {
          const inventory = purseNow()?.inventory ?? {};
          const short = op.layout.placements.some((p) => available(inventory, before.placements, op.layout.placements, p.item) < 0);
          if (short) return no("The owner doesn't have all of those pieces.");
        }
        // Pieces taken out go back to the owner. Pieces put in are the owner's own only when
        // the visitor is spending the owner's coins; otherwise the visitor brought them.
        if (perms.hostCoins) commitLayoutChange(before.placements, op.layout.placements);
        else creditReturned(before.placements, op.layout.placements);
        saveLayout(fingerprint, op.roomId, op.layout);
        recordVisitor(playerId, { add: { changes: 1 } });
        bus.emit('room-changed', { roomId: op.roomId });
        sendWorldToAll();
        return { ok: true };
      }
      case 'exterior': {
        if (!perms.build) return no("The owner hasn't let you build here.");
        if (!world.regions.some((r) => r.houses.some((h) => h.id === op.houseId))) return no('That house is not in this town.');
        const town = loadTownEdits(fingerprint);
        const houses = buildWorldPayload(world, fingerprint, 'town').world.regions.flatMap((r) => r.houses);
        const at = op.at ?? town.houses[op.houseId];
        if (at && houses.find((h) => h.id === op.houseId)?.variant !== op.variant) {
          if (!spotAllowed(houses, town.houses, op.houseId, op.variant, at)) return no("There's no room for that one here.");
          const now = (window as any).__game?.scene?.getScene('OverworldScene')?.plotSize as [number, number] | undefined;
          const size: [number, number] | undefined = now ? [Math.max(now[0], town.size?.[0] ?? 0), Math.max(now[1], town.size?.[1] ?? 0)] : town.size;
          saveTownEdits(fingerprint, { ...town, ...(size ? { size } : {}), houses: { ...town.houses, [op.houseId]: at } });
        }
        saveExteriorOverride(fingerprint, op.houseId, op.variant, op.material, op.wallColor, op.roofColor);
        recordVisitor(playerId, { add: { changes: 1 } });
        bus.emit('world-updated', { exteriorChanged: true });
        sendWorldToAll();
        return { ok: true };
      }
      case 'town': {
        if (!perms.build) return no("The owner hasn't let you build here.");
        saveTownEdits(fingerprint, mergeTown(loadTownEdits(fingerprint), op.town));
        recordVisitor(playerId, { add: { changes: 1 } });
        bus.emit('world-updated', { exteriorChanged: true });
        sendWorldToAll();
        return { ok: true };
      }
      case 'buy':
      case 'spend':
      case 'unlock': {
        if (!perms.build || !perms.hostCoins) return no("The owner hasn't let you spend their coins.");
        if (op.op === 'unlock' && !op.ids.every((id) => BUILD_UNLOCKS.test(id))) return no("The owner's coins are for building.");
        const before = walletNow().balance;
        const done = op.op === 'buy' ? buy(op.item) : op.op === 'spend' ? spend(op.amount) : unlockAll(op.ids);
        const paid = Math.max(0, before - walletNow().balance);
        if (paid > 0) recordVisitor(playerId, { add: { spentYours: paid } });
        return done ? { ok: true } : no("The owner's purse can't cover that.");
      }
    }
  };

  const offRoom = room.on(async (e) => {
    if (e.kind === 'dropped') bus.emit('visit-notice', { text: 'The connection dropped. Getting it back...' });
    if (e.kind === 'reconnected') bus.emit('visit-notice', { text: 'Your world is open to visitors again.' });
    if (e.kind === 'peer-left') {
      const playerId = peers.get(e.peerId);
      peers.delete(e.peerId);
      // Still here on another connection (a reconnect) or really gone.
      if (playerId && ![...peers.values()].includes(playerId)) visitorLeft(playerId);
      return;
    }
    if (e.kind !== 'message') return;
    const msg = e.msg;
    if (msg.t === 'hello') {
      const v = visitorArrived(msg.playerId, msg.name, msg.coins);
      if (v.blocked) {
        room.send(e.from, { t: 'bye', reason: 'blocked' }).catch(() => {});
        return;
      }
      peers.set(e.from, msg.playerId);
      if (msg.board) metPlayer(msg.board.id, msg.name, msg.board.total);
      sendYou(e.from);
      sendWorld(e.from);
      return;
    }
    // Everything else is only heard from someone who has said who they are and isn't blocked.
    const playerId = peers.get(e.from);
    if (!playerId || visitor(playerId)?.blocked) return;
    if (msg.t === 'status') {
      recordVisitor(playerId, { coins: msg.coins, add: { spentOwn: msg.spent } });
      if (msg.board) metPlayer(msg.board.id, visitor(playerId)?.name ?? 'Guest', msg.board.total);
    } else if (msg.t === 'note-req') {
      const { reqId } = msg;
      const reply = await resolveNoteRequest(vault, share(permsOf(playerId)), noteIdsOf(liveWorld()), allowedMedia, msg);
      const res: NoteResponse = !reply.ok
        ? { t: 'note-res', reqId, ok: false, error: reply.error }
        : 'text' in reply
          ? { t: 'note-res', reqId, ok: true, text: reply.text }
          : { t: 'note-res', reqId, ok: true, b64: bytesToBase64(reply.bytes), mime: reply.mime };
      room.send(e.from, res).catch(() =>
        room.send(e.from, { t: 'note-res', reqId, ok: false, error: 'This file is too large to share.' }).catch(() => {}),
      );
    } else if (msg.t === 'req') {
      const { t: _t, reqId, ...op } = msg;
      let result: HostResult;
      try {
        result = await perform(playerId, op as HostOp);
      } catch (err) {
        result = { ok: false, error: err instanceof Error ? err.message : "That didn't work." };
      }
      room.send(e.from, { t: 'res', reqId, ...result }).catch(() => {});
    }
  });

  const peersOf = (playerId: string) => [...peers].filter(([, id]) => id === playerId).map(([peerId]) => peerId);

  // A visitor's permissions changed (or they were blocked): they're told at once, and sent
  // the world again, since what they may read decides what's in it.
  const offVisitors = onVisitorChange((playerId) => {
    if (!playerId) return;
    for (const peerId of peersOf(playerId)) {
      if (visitor(playerId)?.blocked !== false) {
        room.send(peerId, { t: 'bye', reason: 'blocked' }).catch(() => {});
        peers.delete(peerId);
      } else {
        sendYou(peerId);
        sendWorld(peerId);
      }
    }
  });

  // Visitors spending the owner's coins see the purse change as it does.
  let purseTimer: ReturnType<typeof setTimeout> | null = null;
  const offWallet = subscribeWallet(() => {
    if (purseTimer) return;
    purseTimer = setTimeout(() => {
      purseTimer = null;
      for (const [peerId, playerId] of peers) {
        const perms = permsOf(playerId);
        if (perms.build && perms.hostCoins) sendYou(peerId);
      }
    }, 50);
  });

  const offPresence = onPresence((peerId, p) => {
    const playerId = peers.get(peerId);
    if (playerId) visitorIsAt(playerId, p?.scene ?? null);
  });

  sendHomeNow = (playerId) => {
    for (const peerId of peersOf(playerId)) {
      room.send(peerId, { t: 'bye', reason: 'sent-home' }).catch(() => {});
      peers.delete(peerId);
    }
    visitorLeft(playerId);
  };

  // The scene saves the edit in its own handler; send on the next tick so the save is in.
  const onCommit = () => setTimeout(sendWorldToAll, 0);
  bus.on('commit-exterior-variant', onCommit);
  bus.on('commit-interior-layout', onCommit);
  // Village edits are saved as they're made; visitors get them when building is done.
  bus.on('close-town-editor', onCommit);
  // A note, room or house the owner added, or a rename.
  bus.on('world-replaced', onCommit);
  const registryEvents = (window as any).__game?.registry?.events;
  registryEvents?.on('changedata-townBiome', onCommit);

  startSession(room, 'host', playerName(), { share: 'notes', code }, (end) => {
    offRoom();
    offVisitors();
    offWallet();
    offPresence();
    if (purseTimer) clearTimeout(purseTimer);
    bus.off('commit-exterior-variant', onCommit);
    bus.off('commit-interior-layout', onCommit);
    bus.off('close-town-editor', onCommit);
    bus.off('world-replaced', onCommit);
    registryEvents?.off('changedata-townBiome', onCommit);
    sendHomeNow = null;
    everyoneLeft();
    setStatus(end ? { state: 'error', error: END_MESSAGES[end] } : { state: 'closed', error: null });
  });
  setStatus({ state: 'open', error: null });
}
