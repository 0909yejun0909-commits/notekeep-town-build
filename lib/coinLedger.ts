import { useSyncExternalStore } from 'react';
import { onOtherTab } from './otherTabs';

// Every coin a player has ever been given, over all their towns, whatever became of it: spending
// never takes it down. And the leaderboard made of it: them, and the players they've met by
// visiting or being visited, as each last said (lib/multiplayer). There's no server, so a player
// they've never met can't be on it.

export type BoardRow = { id: string; name: string; total: number; seen: number; you: boolean };
type Met = { name: string; total: number; seen: number };
type Ledger = { total: number; wallets: string[]; met: Record<string, Met> };

const LEDGER_KEY = 'notekeep:coin-ledger';
const ID_KEY = 'notekeep:boardId';
const MAX_MET = 200;
const MAX_TOTAL = 1_000_000_000;
export const BOARD_ID = /^[a-z0-9]{20}$/;

const listeners = new Set<() => void>();
let ledger: Ledger | null = null;
let version = 0;

const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.min(MAX_TOTAL, Math.floor(v)) : 0);

function read(): Ledger {
  if (ledger) return ledger;
  const out: Ledger = { total: 0, wallets: [], met: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(LEDGER_KEY) ?? 'null');
    if (raw && typeof raw === 'object') {
      out.total = count(raw.total);
      if (Array.isArray(raw.wallets)) out.wallets = raw.wallets.filter((w: unknown) => typeof w === 'string');
      for (const [id, m] of Object.entries<any>(raw.met ?? {})) {
        if (BOARD_ID.test(id) && typeof m?.name === 'string') out.met[id] = { name: m.name.slice(0, 24), total: count(m.total), seen: count(m.seen) };
      }
    }
  } catch {
    // Unreadable or unavailable: counting starts again.
  }
  return (ledger = out);
}

onOtherTab((key) => {
  if (key !== LEDGER_KEY) return;
  ledger = null;
  version++;
  listeners.forEach((l) => l());
});

function save(next: Ledger) {
  ledger = next;
  version++;
  try {
    localStorage.setItem(LEDGER_KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable: it lasts until the page reloads.
  }
  listeners.forEach((l) => l());
}

export const lifetimeCoins = () => read().total;

export function coinsGained(amount: number) {
  if (count(amount) > 0) save({ ...read(), total: count(read().total + amount) });
}

// A wallet this hasn't counted yet: `had` is what it's been given so far, as near as can be told.
export function countWallet(key: string, had: number) {
  const l = read();
  if (!l.wallets.includes(key)) save({ ...l, wallets: [...l.wallets, key], total: count(l.total + count(had)) });
}
export const walletCounted = (key: string) => read().wallets.includes(key);

// Who this player is on other players' leaderboards. Not the id a host knows them by
// (worldCode.ts playerId), which would let anyone who had it visit as them.
export function boardId(): string {
  try {
    const saved = localStorage.getItem(ID_KEY);
    if (saved && BOARD_ID.test(saved)) return saved;
    const id = [...crypto.getRandomValues(new Uint8Array(20))].map((b) => (b % 36).toString(36)).join('');
    localStorage.setItem(ID_KEY, id);
    return id;
  } catch {
    return '';
  }
}

export function metPlayer(id: string, name: string, total: number, now = Date.now()) {
  if (!BOARD_ID.test(id) || id === boardId()) return;
  const l = read();
  const met = { ...l.met, [id]: { name, total: count(total), seen: now } };
  const kept = Object.entries(met).sort(([, a], [, b]) => b.seen - a.seen).slice(0, MAX_MET);
  save({ ...l, met: Object.fromEntries(kept) });
}

export function leaderboard(name: string): BoardRow[] {
  const l = read();
  const rows = Object.entries(l.met).map(([id, m]) => ({ id, ...m, you: false }));
  return [...rows, { id: 'you', name, total: l.total, seen: 0, you: true }].sort((a, b) => b.total - a.total || Number(b.you) - Number(a.you) || a.name.localeCompare(b.name));
}

export function subscribeLedger(cb: () => void): () => void {
  listeners.add(cb);
  return () => void listeners.delete(cb);
}
export const useLedger = () => useSyncExternalStore(subscribeLedger, () => version, () => 0);
