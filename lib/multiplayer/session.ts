'use client';

import { useSyncExternalStore } from 'react';
import type { Direction } from '@/game/gridMovement';
import { MAX_CHAT, NO_PERMS, cleanName, type BattleMessage, type HostOp, type HostResult, type Perms, type Presence, type SceneId, type ShareMode } from './protocol.ts';
import type { EndReason, Room, RoomEvent } from './room.ts';

// The one store for a shared world: yours with visitors in it, or someone else's you're
// visiting. React reads it through useSession; Phaser reads presence through onPresence, which
// never touches React state (it fires ~7×/s per walking player).

// Where the relay (relay/server.mts) runs. While developing, the one `npm run relay` starts on
// this computer; a published copy of the game has to be told (NEXT_PUBLIC_RELAY_URL).
export const RELAY_URL = process.env.NEXT_PUBLIC_RELAY_URL ?? (process.env.NODE_ENV === 'development' ? 'ws://localhost:8787' : '');

export type SessionEnd = EndReason | 'broken-link' | 'bad-code' | 'blocked' | 'sent-home' | 'no-relay';

export const END_MESSAGES: Record<SessionEnd, string> = {
  'host-left': 'The owner closed their world, so the visit is over.',
  'room-not-found': "That world isn't open right now. Its owner has to be in it, with visitors switched on.",
  'room-full': 'That world is full (16 people).',
  'too-large': 'A message was too large for the multiplayer server.',
  'too-many-connections': 'Too many connections from your network right now. Close a few tabs and try again.',
  'room-taken': 'This world is already open in another tab or window.',
  'connection-lost': 'Lost the connection to the world.',
  'relay-unreachable': "Couldn't reach the multiplayer server.",
  'broken-link': "That code didn't open the world. Check it with the owner: they may have made a new one.",
  'bad-code': "That isn't a world code. A code looks like ABCD-EFGH-JKLM.",
  blocked: "This world's owner isn't letting you in.",
  'sent-home': "This world's owner sent you home.",
  'no-relay': 'Multiplayer needs a server, and none is set up for this copy of the game yet.',
};

export type Peer = { id: string; name: string };
export type ChatLine = { id: number; from: string; name: string; text: string; at: number };

export type SessionState = {
  status: 'off' | 'live' | 'ended';
  role: 'host' | 'guest' | null;
  selfId: string | null;
  name: string;
  share: ShareMode;
  // The world's code: the host's own, or the one a visitor came in with.
  code: string | null;
  // Visiting: what the host lets you do here, and what they're called.
  perms: Perms;
  hostName: string;
  peers: Peer[];
  chat: ChatLine[];
  end: SessionEnd | null;
};

const OFF: SessionState = {
  status: 'off', role: null, selfId: null, name: '', share: 'notes', code: null, perms: NO_PERMS, hostName: '', peers: [], chat: [], end: null,
};
const MAX_LINES = 100;
const NAME_KEY = 'notekeep:name';

let state = OFF;
let room: Room | null = null;
let cleanup: ((reason: SessionEnd | null) => void) | null = null;
let selfPresence: Omit<Presence, 'name'> = { scene: null, gx: 0, gy: 0, facing: 'down' };
let nextChatId = 1;
const listeners = new Set<() => void>();
const presences = new Map<string, Presence>();
const presenceListeners = new Set<(peerId: string, p: Presence | null) => void>();

function set(patch: Partial<SessionState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function getSession(): SessionState {
  return state;
}

export function subscribeSession(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useSession(): SessionState {
  return useSyncExternalStore(subscribeSession, getSession, () => OFF);
}

// Someone else is connected to this study session, so the town must not change shape under them.
export function othersInTown(): boolean {
  return state.status === 'live' && state.peers.length > 0;
}

export function loadName(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveName(name: string) {
  try {
    localStorage.setItem(NAME_KEY, cleanName(name));
  } catch {
    // Private browsing — the name just isn't remembered.
  }
}

function sendSelfPresence(to: string) {
  if (!room || state.status !== 'live') return;
  room.send(to, { t: 'presence', name: state.name, ...selfPresence }).catch(() => {});
}

function upsertPresence(peerId: string, p: Presence) {
  presences.set(peerId, p);
  presenceListeners.forEach((l) => l(peerId, p));
  const i = state.peers.findIndex((x) => x.id === peerId);
  if (i === -1) set({ peers: [...state.peers, { id: peerId, name: p.name }] });
  else if (state.peers[i].name !== p.name) set({ peers: state.peers.map((x) => (x.id === peerId ? { ...x, name: p.name } : x)) });
}

function dropPeer(peerId: string) {
  if (presences.delete(peerId)) presenceListeners.forEach((l) => l(peerId, null));
  if (state.peers.some((x) => x.id === peerId)) set({ peers: state.peers.filter((x) => x.id !== peerId) });
}

function addChat(from: string, name: string, text: string) {
  const line: ChatLine = { id: nextChatId++, from, name, text, at: Date.now() };
  set({ chat: [...state.chat, line].slice(-MAX_LINES) });
}

function handleRoomEvent(e: RoomEvent) {
  switch (e.kind) {
    case 'peer-joined':
      sendSelfPresence(e.peerId);
      break;
    case 'peer-left':
      dropPeer(e.peerId);
      break;
    case 'reconnected':
      // Everyone else sees us leave and rejoin, and re-announces themselves to the new id.
      for (const id of [...presences.keys()]) dropPeer(id);
      set({ selfId: e.selfId });
      sendSelfPresence('all');
      break;
    case 'message':
      if (e.msg.t === 'presence') {
        const { t: _t, ...p } = e.msg;
        upsertPresence(e.from, p);
      } else if (e.msg.t === 'chat') {
        addChat(e.from, presences.get(e.from)?.name ?? 'Someone', e.msg.text);
      } else if (e.msg.t === 'battle') {
        const { t: _t, ...m } = e.msg;
        battleListeners.forEach((l) => l(e.from, m as BattleMessage));
      }
      break;
    case 'closed':
      endSession(e.reason);
      break;
  }
}

export function startSession(
  r: Room,
  role: 'host' | 'guest',
  name: string,
  opts: { share: ShareMode; code: string | null },
  onEnd: (reason: SessionEnd | null) => void,
) {
  room = r;
  cleanup = onEnd;
  set({ ...OFF, status: 'live', role, selfId: r.selfId, name: cleanName(name), share: opts.share, code: opts.code });
  r.on(handleRoomEvent);
  sendSelfPresence('all');
}

export function endSession(reason: SessionEnd | null) {
  const r = room;
  room = null;
  const done = cleanup;
  cleanup = null;
  done?.(reason);
  r?.close();
  for (const id of [...presences.keys()]) dropPeer(id);
  set(reason ? { ...OFF, status: 'ended', role: state.role, end: reason } : OFF);
}

export function dismissEnd() {
  set(OFF);
}

export function setSessionShare(share: ShareMode) {
  if (state.share !== share) set({ share });
}

// Visiting: the host said what you may do in their world.
export function setGuestAccess(perms: Perms, hostName: string) {
  set({ perms, hostName });
}

// Whether the town being drawn may be changed from here: it's one's own, or its owner lets this
// visitor build.
export function mayBuild(): boolean {
  return state.role !== 'guest' || state.perms.build;
}

// Visiting: asking the host to do something (save a note, change a room). lib/multiplayer/guest.ts
// provides the way while a visit is on; scenes and the vault handle go through askHost.
let requester: ((op: HostOp) => Promise<HostResult>) | null = null;

export function setHostRequester(fn: ((op: HostOp) => Promise<HostResult>) | null) {
  requester = fn;
}

export function askHost(op: HostOp): Promise<HostResult> {
  return requester ? requester(op) : Promise.resolve({ ok: false, error: "You're not visiting a world." });
}

// The name others see: the one saved, or "Player".
export function playerName(): string {
  return cleanName(loadName() || 'Player');
}

export function sendChat(text: string) {
  const clean = text.trim().slice(0, MAX_CHAT);
  if (!clean || !room || state.status !== 'live' || !state.selfId) return;
  room.send('all', { t: 'chat', text: clean }).catch(() => {});
  addChat(state.selfId, state.name, clean);
}

// Quiz battles (lib/multiplayer/battle.ts).
const battleListeners = new Set<(from: string, m: BattleMessage) => void>();
export function onBattle(cb: (from: string, m: BattleMessage) => void): () => void {
  battleListeners.add(cb);
  return () => void battleListeners.delete(cb);
}
export function sendBattle(to: string, m: BattleMessage) {
  if (room && state.status === 'live') room.send(to, { t: 'battle', ...m }).catch(() => {});
}

export function setSelfPresence(p: { scene: SceneId; gx: number; gy: number; facing: Direction }) {
  selfPresence = p;
  sendSelfPresence('all');
}

export function onPresence(cb: (peerId: string, p: Presence | null) => void): () => void {
  presenceListeners.add(cb);
  return () => {
    presenceListeners.delete(cb);
  };
}

export function currentPresences(): Array<[string, Presence]> {
  return [...presences.entries()];
}
