import { useSyncExternalStore } from 'react';
import type { Perms } from './protocol.ts';

// Everyone who has visited this town, kept by the town's owner in this browser: what each may
// do here, and what they've done. The host's side of a visit (lib/multiplayer/host.ts) reads
// permissions from here for every request, so changing one takes effect at once.

export const DEFAULT_PERMS: Perms = { read: true, write: false, build: false, hostCoins: false };

// `hint` is said to the owner, `guest` to the visitor.
export const PERM_INFO: { id: keyof Perms; label: string; short: string; hint: string; guest: string }[] = [
  { id: 'read', label: 'Read notes', short: 'Read', hint: 'Open your notes. Without this they only see the town and note titles.', guest: 'You can read the notes here' },
  { id: 'write', label: 'Edit notes', short: 'Write', hint: 'Change your notes and add new ones.', guest: 'You can edit notes and add new ones' },
  { id: 'build', label: 'Edit the world', short: 'Build', hint: 'Decorate the town, houses and rooms, and buy land for it, with their own coins.', guest: 'You can build here' },
  { id: 'hostCoins', label: 'Spend your coins', short: 'Their coins', hint: 'What they build is paid from your purse instead of theirs. Needs "Edit the world".', guest: "Building here spends the owner's coins, not yours" },
];

export type Visitor = {
  id: string;
  name: string;
  firstSeen: number;
  lastSeen: number;
  visits: number;
  seconds: number; // time spent here over every finished visit
  perms: Perms;
  blocked: boolean;
  coins: number | null; // their own purse, as they last reported it
  notesCreated: number;
  notesEdited: number;
  changes: number; // things built or changed in the town, houses and rooms
  spentOwn: number; // their own coins spent here
  spentYours: number; // the host's coins they spent
};

type Book = { defaults: Perms; visitors: Record<string, Visitor> };
export type VisitorsView = { defaults: Perms; list: Visitor[]; online: Record<string, { since: number; where: string | null }> };

const EMPTY: VisitorsView = { defaults: DEFAULT_PERMS, list: [], online: {} };
const MAX_VISITORS = 200;

let key: string | null = null;
let book: Book = { defaults: DEFAULT_PERMS, visitors: {} };
let online = new Map<string, { since: number; where: string | null }>();
let view: VisitorsView = EMPTY;
const listeners = new Set<() => void>();
const changeListeners = new Set<(id: string | null) => void>();

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0);
const perms = (p: any, fallback: Perms): Perms =>
  p && typeof p === 'object'
    ? { read: p.read === true, write: p.write === true, build: p.build === true, hostCoins: p.hostCoins === true }
    : { ...fallback };

export function parseBook(raw: unknown): Book {
  const out: Book = { defaults: { ...DEFAULT_PERMS }, visitors: {} };
  if (!raw || typeof raw !== 'object') return out;
  const r = raw as Record<string, any>;
  out.defaults = perms(r.defaults, DEFAULT_PERMS);
  if (r.visitors && typeof r.visitors === 'object') {
    for (const [id, v] of Object.entries<any>(r.visitors)) {
      if (!v || typeof v !== 'object' || !/^[A-Za-z0-9_-]{22}$/.test(id)) continue;
      out.visitors[id] = {
        id,
        name: typeof v.name === 'string' ? v.name.slice(0, 24) : 'Guest',
        firstSeen: num(v.firstSeen),
        lastSeen: num(v.lastSeen),
        visits: num(v.visits),
        seconds: num(v.seconds),
        perms: perms(v.perms, out.defaults),
        blocked: v.blocked === true,
        coins: typeof v.coins === 'number' ? num(v.coins) : null,
        notesCreated: num(v.notesCreated),
        notesEdited: num(v.notesEdited),
        changes: num(v.changes),
        spentOwn: num(v.spentOwn),
        spentYours: num(v.spentYours),
      };
    }
  }
  return out;
}

function publish(changed: string | null) {
  view = {
    defaults: book.defaults,
    list: Object.values(book.visitors).sort((a, b) => Number(online.has(b.id)) - Number(online.has(a.id)) || b.lastSeen - a.lastSeen),
    online: Object.fromEntries(online),
  };
  if (key) {
    try {
      localStorage.setItem(key, JSON.stringify(book));
    } catch {
      // Storage full or unavailable: the list lasts until the page reloads.
    }
  }
  listeners.forEach((l) => l());
  changeListeners.forEach((l) => l(changed));
}

// The visitors of the town with this fingerprint (null: a town that isn't saved, the tutorial's).
export function openVisitors(fingerprint: string | null) {
  key = fingerprint ? `visitors:${fingerprint}` : null;
  online = new Map();
  let raw: unknown = null;
  try {
    raw = key ? JSON.parse(localStorage.getItem(key) ?? 'null') : null;
  } catch {
    raw = null;
  }
  book = parseBook(raw);
  publish(null);
}

export function visitor(id: string): Visitor | undefined {
  return book.visitors[id];
}

// What this visitor may do right now: nothing once blocked.
export function permsOf(id: string): Perms {
  const v = book.visitors[id];
  return !v || v.blocked ? { read: false, write: false, build: false, hostCoins: false } : v.perms;
}

// A visitor has said hello. Someone new starts with the default permissions.
export function visitorArrived(id: string, name: string, coins: number | null, now = Date.now()): Visitor {
  const known = book.visitors[id];
  if (!known && Object.keys(book.visitors).length >= MAX_VISITORS) {
    // The list is full: the one seen longest ago, who isn't here now, makes room.
    const oldest = Object.values(book.visitors).filter((v) => !online.has(v.id) && !v.blocked).sort((a, b) => a.lastSeen - b.lastSeen)[0];
    if (oldest) delete book.visitors[oldest.id];
  }
  const v: Visitor = known
    ? { ...known, name, coins, lastSeen: now, visits: known.visits + (online.has(id) ? 0 : 1) }
    : {
        id, name, coins, firstSeen: now, lastSeen: now, visits: 1, seconds: 0, perms: { ...book.defaults }, blocked: false,
        notesCreated: 0, notesEdited: 0, changes: 0, spentOwn: 0, spentYours: 0,
      };
  book.visitors[id] = v;
  if (!v.blocked && !online.has(id)) online.set(id, { since: now, where: null });
  publish(id);
  return v;
}

export function visitorLeft(id: string, now = Date.now()) {
  const here = online.get(id);
  if (!here) return;
  online.delete(id);
  const v = book.visitors[id];
  if (v) book.visitors[id] = { ...v, lastSeen: now, seconds: v.seconds + Math.max(0, Math.round((now - here.since) / 1000)) };
  publish(id);
}

export function everyoneLeft() {
  for (const id of [...online.keys()]) visitorLeft(id);
}

// Where an online visitor is ("overworld" or a house), for the list.
export function visitorIsAt(id: string, where: string | null) {
  const here = online.get(id);
  if (!here || here.where === where) return;
  online.set(id, { ...here, where });
  publish(null);
}

export function recordVisitor(id: string, patch: Partial<Pick<Visitor, 'coins'>> & { add?: Partial<Record<'notesCreated' | 'notesEdited' | 'changes' | 'spentOwn' | 'spentYours', number>> }) {
  const v = book.visitors[id];
  if (!v) return;
  const next = { ...v, ...(patch.coins !== undefined ? { coins: patch.coins } : {}) };
  for (const [k, n] of Object.entries(patch.add ?? {})) next[k as 'changes'] += n ?? 0;
  book.visitors[id] = next;
  publish(null);
}

export function setVisitorPerm(id: string, perm: keyof Perms, value: boolean) {
  const v = book.visitors[id];
  if (!v) return;
  book.visitors[id] = { ...v, perms: { ...v.perms, [perm]: value } };
  publish(id);
}

export function setVisitorBlocked(id: string, blocked: boolean) {
  const v = book.visitors[id];
  if (!v) return;
  book.visitors[id] = { ...v, blocked };
  if (blocked) online.delete(id);
  publish(id);
}

export function forgetVisitor(id: string) {
  delete book.visitors[id];
  online.delete(id);
  publish(id);
}

// What someone visiting for the first time may do.
export function setDefaultPerm(perm: keyof Perms, value: boolean) {
  book.defaults = { ...book.defaults, [perm]: value };
  publish(null);
}

// Called with the visitor whose permissions (or place on the list) changed, for the host to
// tell them; null for changes that don't concern one visitor.
export function onVisitorChange(cb: (id: string | null) => void): () => void {
  changeListeners.add(cb);
  return () => {
    changeListeners.delete(cb);
  };
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useVisitors(): VisitorsView {
  return useSyncExternalStore(subscribe, () => view, () => EMPTY);
}
