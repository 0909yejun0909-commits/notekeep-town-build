import { useSyncExternalStore } from 'react';
import { track } from './achievementStore';
import { coinsGained, countWallet, walletCounted } from './coinLedger';
import type { CatalogItemId } from './types';
import {
  HEAD_BYTES, MIN_WORDS, MORE_WORDS, NOTE_REWARD, STARTER_GRANT, applyLayoutChange, currentStreak, localDay, nextMilestone, priceOf, rewardUnits, settle,
  settleStudy, unlockPrice, withStreak, wordCount, type Inventory, type WalletData,
} from './wallet';
import { DEFAULT_APPEARANCE } from './characterCatalog';
import { onOtherTab } from './otherTabs';
import { movedPath } from './vault/paths';

export type Notice = { id: number; amount: number; text: string };
export type WalletView = {
  active: boolean;
  balance: number;
  inventory: Inventory;
  unlocks: readonly string[];
  notice: Notice | null;
  streak: number;
  studiedToday: boolean;
  // Whose coins these are: the town's own; the player's own, taken along to a world they're
  // visiting; or the host's, shown to a visitor who may spend them.
  source: 'own' | 'visiting' | 'host';
};

// What a visitor spending the host's coins asks the host to do (lib/multiplayer/protocol.ts HostOp).
export type PurseAction = { op: 'buy'; item: string } | { op: 'spend'; amount: number } | { op: 'unlock'; ids: string[] };
export type Purse = { balance: number; inventory: Inventory; unlocks: string[] };

// key null = the demo town, whose notes reset on reload, so its wallet does too.
// `units` is each note's reward units (wallet.ts rewardUnits). A note in `unsure` was only
// read as far as its head when the town opened, so its count may be short: its first save
// sets its real count without paying for words that were already there.
// `mode` 'visiting' is the player's own wallet in someone else's world: it spends, but notes
// written there don't pay. 'host' is a copy of the host's purse: every purchase is also sent to
// the host (`remote`), whose answer replaces the copy.
type Session = {
  key: string | null; units: Map<string, number>; unsure: Set<string>; data: WalletData;
  mode: 'own' | 'visiting' | 'host'; remote?: (action: PurseAction) => void;
};

const total = (s: Session) => {
  let n = 0;
  for (const u of s.units.values()) n += u;
  return n;
};

const INACTIVE: WalletView = { active: false, balance: 0, inventory: {}, unlocks: [], notice: null, streak: 0, studiedToday: false, source: 'own' };
// The wallet of the town last opened as one's own: the coins a player takes visiting.
const HOME_KEY = 'notekeep:home-wallet';
const NO_UNLOCKS: readonly string[] = [];

let session: Session | null = null;
let view: WalletView = INACTIVE;
let nextNoticeId = 1;
const listeners = new Set<() => void>();

function load(key: string): WalletData | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (
      typeof d !== 'object' || d === null ||
      typeof d.balance !== 'number' || typeof d.record !== 'number' ||
      typeof d.inventory !== 'object' || d.inventory === null ||
      (d.unlocks !== undefined && !Array.isArray(d.unlocks))
    ) {
      return null;
    }
    // Saves from before the study streak have none; a malformed one is dropped, not the wallet.
    if (d.streak !== undefined && (typeof d.streak !== 'object' || d.streak === null || typeof d.streak.days !== 'number')) {
      delete d.streak;
    }
    return withStreak(d);
  } catch {
    return null;
  }
}

// Coins earned or spent on this wallet in another tab.
onOtherTab((key) => {
  const data = session?.key === key ? load(key) : null;
  if (!session || !data) return;
  session.data = data;
  publish();
});

function publish(notice?: Notice | null) {
  if (!session) {
    view = INACTIVE;
  } else {
    const today = localDay(new Date());
    view = {
      active: true,
      balance: session.data.balance,
      inventory: session.data.inventory,
      unlocks: session.data.unlocks ?? NO_UNLOCKS,
      notice: notice === undefined ? view.notice : notice,
      streak: currentStreak(session.data.streak, today),
      studiedToday: session.data.streak.lastDay === today,
      source: session.mode,
    };
    if (session.key) {
      try {
        localStorage.setItem(session.key, JSON.stringify(session.data));
      } catch {
        // Storage full or unavailable (private browsing) — the wallet just won't persist.
      }
    }
  }
  listeners.forEach((l) => l());
}

function notice(amount: number, text: string): Notice {
  return { id: nextNoticeId++, amount, text };
}

// Coins that came in are counted for good (lib/coinLedger.ts), except in a town that isn't saved.
function gained(amount: number) {
  if (session?.key && amount > 0) coinsGained(amount);
}

// What a wallet from before coins were counted had been given: what's left plus what its things
// cost, or what its achievements counted as earned, whichever is more.
function hadSoFar(vaultName: string, saved: WalletData, grant: number, ready: boolean): number {
  let earned = 0;
  try {
    earned = Number(JSON.parse(localStorage.getItem(`achievements:${vaultName}`) ?? 'null')?.stats?.coinsEarned) || 0;
  } catch {
    earned = 0;
  }
  if (ready) return earned;
  const things = Object.entries(saved.inventory).reduce((n, [item, k]) => n + (priceOf(item) ?? 0) * k, 0);
  const looks = (saved.unlocks ?? []).reduce((n, id) => n + unlockPrice(id, DEFAULT_APPEARANCE), 0);
  return Math.max(saved.balance + things + looks, grant + earned);
}

// Coins to test with: once per browser, and only under `npm run dev`. A built game never gives them.
const TEST_COINS = 500;
const TEST_COINS_KEY = 'notekeep:test-coins';

function testCoins(): number {
  if (process.env.NODE_ENV !== 'development') return 0;
  try {
    if (localStorage.getItem(TEST_COINS_KEY)) return 0;
    localStorage.setItem(TEST_COINS_KEY, '1');
    return TEST_COINS;
  } catch {
    return 0;
  }
}

// `heads` holds each note's text, or only its first HEAD_BYTES for a big vault.
export function startWallet(vaultName: string, persist: boolean, heads: Map<string, string>, grant = STARTER_GRANT, forTesting = true) {
  const key = persist ? `wallet:${vaultName}` : null;
  const units = new Map<string, number>();
  const unsure = new Set<string>();
  const encoder = new TextEncoder();
  for (const [id, head] of heads) {
    units.set(id, rewardUnits(head));
    if (encoder.encode(head).length >= HEAD_BYTES - 4) unsure.add(id);
  }
  const notes = [...units.values()].filter((u) => u > 0).length;
  session = { key, units, unsure, data: null as unknown as WalletData, mode: 'own' };
  if (key) {
    try {
      localStorage.setItem(HOME_KEY, key);
    } catch {
      // Storage unavailable: there's just no purse to take visiting.
    }
  }
  const saved = key ? load(key) : null;
  const { data, earned, fresh } = settle(saved, total(session), notes, grant);
  session.data = data;
  // The coins a ready-made world starts with don't count, or just opening them all would.
  if (key && !walletCounted(key)) countWallet(key, saved ? hadSoFar(vaultName, saved, grant, !forTesting) : forTesting ? grant : 0);
  if (earned > 0) track('coinsEarned', earned);
  const extra = key && forTesting ? testCoins() : 0;
  gained(earned + extra);
  if (extra > 0) session.data = { ...session.data, balance: session.data.balance + extra };
  publish(
    extra > 0 ? notice(extra, 'Coins for testing. Only when the game runs with npm run dev.')
    : fresh
      ? notice(grant, `Welcome to town! A new note of ${MIN_WORDS}+ words earns ${NOTE_REWARD} coins, and every ${MORE_WORDS} words more another ${NOTE_REWARD}.`)
      : earned > 0
        ? notice(earned, 'You wrote more since your last visit!')
        : null,
  );
}

// Notes brought into town from a folder: they count as already paid for, so only words
// written after this pay.
export function notesAdded(heads: Map<string, string>) {
  if (!session) return;
  const encoder = new TextEncoder();
  let extra = 0;
  for (const [id, head] of heads) {
    const u = rewardUnits(head);
    extra += u - (session.units.get(id) ?? 0);
    session.units.set(id, u);
    if (encoder.encode(head).length >= HEAD_BYTES - 4) session.unsure.add(id);
  }
  if (extra > 0) {
    session.data = { ...session.data, record: session.data.record + extra };
    publish();
  }
}

// A house was renamed: its notes are the same notes under new paths, already counted.
export function notesMoved(from: string, to: string) {
  if (!session) return;
  session.units = new Map([...session.units].map(([id, u]) => [movedPath(id, from, to), u]));
  session.unsure = new Set([...session.unsure].map((id) => movedPath(id, from, to)));
}

export function stopWallet() {
  session = null;
  publish();
}

// ---- Visiting someone else's world ----

// The player's own coins, brought along: the wallet of their own town, as saved. What they
// buy with it is theirs and is saved back; nothing written while visiting pays. Without a town
// of their own they come with an empty purse.
export function startVisitingWallet() {
  if (session?.mode === 'visiting') return;
  let key: string | null = null;
  try {
    key = localStorage.getItem(HOME_KEY);
  } catch {
    key = null;
  }
  const saved = key ? load(key) : null;
  session = {
    key: saved ? key : null,
    units: new Map(),
    unsure: new Set(),
    data: saved ?? withStreak({ balance: 0, record: 0, inventory: {}, unlocks: [], v: 2 } as unknown as WalletData),
    mode: 'visiting',
  };
  publish(null);
}

// What's in the player's own purse at home, for a host to see who's visiting. Null without one.
export function homeBalance(): number | null {
  if (session?.mode === 'visiting') return session.data.balance;
  try {
    const key = localStorage.getItem(HOME_KEY);
    return key ? (load(key)?.balance ?? null) : null;
  } catch {
    return null;
  }
}

// The host's purse, as the host showed it: `send` passes each purchase on to the host.
export function showHostPurse(purse: Purse, send: (action: PurseAction) => void) {
  const base = session?.mode === 'host' ? session.data : withStreak({ balance: 0, record: 0, inventory: {}, unlocks: [], v: 2 } as unknown as WalletData);
  session = {
    key: null,
    units: new Map(),
    unsure: new Set(),
    data: { ...base, balance: purse.balance, inventory: purse.inventory, unlocks: purse.unlocks },
    mode: 'host',
    remote: send,
  };
  publish(null);
}

// The town's own purse, for its host to show a visitor.
export function purseNow(): Purse | null {
  return session?.mode === 'own' ? { balance: session.data.balance, inventory: session.data.inventory, unlocks: session.data.unlocks ?? [] } : null;
}

export function subscribeWallet(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

// A visitor building with their own coins took pieces out of a room: they go back into the
// host's inventory, not the visitor's.
export function creditReturned(saved: { item: CatalogItemId }[], draft: { item: CatalogItemId }[]) {
  if (!session || session.mode !== 'own') return;
  const count = (list: { item: CatalogItemId }[]) => {
    const n = new Map<CatalogItemId, number>();
    for (const p of list) n.set(p.item, (n.get(p.item) ?? 0) + 1);
    return n;
  };
  const before = count(saved);
  const after = count(draft);
  const inventory = { ...session.data.inventory };
  let changed = false;
  for (const [item, n] of before) {
    const back = n - (after.get(item) ?? 0);
    if (back <= 0) continue;
    inventory[item] = (inventory[item] ?? 0) + back;
    changed = true;
  }
  if (!changed) return;
  session.data = { ...session.data, inventory };
  publish();
}

export function noteSaved(id: string, content: string, title: string) {
  if (!session || session.mode !== 'own') return;
  const next = rewardUnits(content);
  if (session.unsure.delete(id)) {
    // Its real count, now known: anything above the guess was already written.
    const extra = next - (session.units.get(id) ?? 0);
    if (extra > 0) session.data = { ...session.data, record: session.data.record + extra };
  }
  session.units.set(id, next);
  const { data, earned } = settle(session.data, total(session));
  session.data = data;
  if (earned > 0) track('coinsEarned', earned);
  gained(earned);
  publish(earned > 0 ? notice(earned, `You wrote "${title}"!`) : undefined);
}

// What saving this draft would pay, or the word count it next pays at. Null when it can't pay:
// no wallet, a note not fully read yet, or deleted notes left the count below the record.
export function noteProgress(id: string, draft: string): { words: number; needed: number; reward: number } | null {
  if (!session || session.mode !== 'own' || session.unsure.has(id)) return null;
  const words = wordCount(draft);
  const others = total(session) - (session.units.get(id) ?? 0);
  const pay = Math.max(0, others + rewardUnits(draft) - session.data.record) * NOTE_REWARD;
  if (pay > 0) return { words, needed: words, reward: pay };
  const needed = nextMilestone(words);
  if (others + rewardUnits(draft) + 1 <= session.data.record) return null;
  return { words, needed, reward: NOTE_REWARD };
}

// Passing a quiz at a desk. Returns the coins paid: 0 when today's reward is already taken.
export function studyPassed(): number {
  if (!session || session.mode === 'host') return 0;
  const { data, earned } = settleStudy(session.data, localDay(new Date()));
  session.data = data;
  gained(earned);
  if (earned > 0) {
    const days = data.streak.days;
    publish(notice(earned, days === 1 ? 'Studied today! Come back tomorrow to start a streak.' : `Study streak: ${days} days!`));
  }
  return earned;
}

// Per-vault storage for things that aren't money (the computer's blocklist, arcade scores),
// next to the wallet. Null in the demo town, whose wallet doesn't persist either.
export function vaultStorageKey(suffix: string): string | null {
  return session?.key ? `${session.key}:${suffix}` : null;
}

export function buy(item: CatalogItemId): boolean {
  const price = priceOf(item);
  if (!session || price === null || session.data.balance < price) return false;
  const inventory = { ...session.data.inventory, [item]: (session.data.inventory[item] ?? 0) + 1 };
  session.data = { ...session.data, balance: session.data.balance - price, inventory };
  session.remote?.({ op: 'buy', item });
  publish();
  return true;
}

// What an unlock costs right now: 0 when it's free or already bought.
export function unlockCost(view: WalletView, id: string): number {
  return view.unlocks.includes(id) ? 0 : unlockPrice(id, DEFAULT_APPEARANCE);
}

// Looks a ready-made world comes with: its player owns them from the start.
export function giveUnlocks(ids: string[]) {
  if (session?.mode !== 'own') return;
  session.data = { ...session.data, unlocks: [...new Set([...(session.data.unlocks ?? []), ...ids])] };
  publish(session ? view.notice : null);
}

// Buys every id at once, or none if they cost more than the balance. Without a wallet (the
// title screen, a study-session guest) only free things can be had.
export function unlockAll(ids: string[]): boolean {
  const todo = [...new Set(ids)].filter((id) => unlockCost(view, id) > 0);
  if (todo.length === 0) return true;
  // The host's coins buy things for the host's town, never an outfit.
  if (!session || (session.mode === 'host' && todo.some((id) => /Style:|Color:/.test(id)))) return false;
  const price = todo.reduce((n, id) => n + unlockPrice(id, DEFAULT_APPEARANCE), 0);
  if (session.data.balance < price) return false;
  session.data = {
    ...session.data,
    balance: session.data.balance - price,
    unlocks: [...(session.data.unlocks ?? []), ...todo],
  };
  session.remote?.({ op: 'unlock', ids: todo });
  publish();
  return true;
}

// The tutorial makes sure every purchase it asks for is affordable. Only the tutorial town's
// wallet, which isn't saved, is ever topped up.
export function topUpTutorial(min: number) {
  if (!session || session.key !== null || session.data.balance >= min) return;
  const gift = min - session.data.balance;
  session.data = { ...session.data, balance: min };
  publish(notice(gift, 'Tutorial bonus, so you can try everything.'));
}

// Coins for something other than a note (resting, meditating). No wallet, nothing paid.
export function reward(amount: number, text: string) {
  if (!session || session.mode === 'host' || amount <= 0) return;
  session.data = { ...session.data, balance: session.data.balance + amount };
  track('coinsEarned', amount);
  gained(amount);
  publish(notice(amount, text));
}

// An achievement's coins, collected. Not counted as earned by writing, which has achievements of
// its own. False without a wallet of one's own to put them in.
export function payAchievement(amount: number, name: string): boolean {
  if (!session || session.mode !== 'own') return false;
  session.data = { ...session.data, balance: session.data.balance + amount };
  gained(amount);
  publish(notice(amount, `${name} collected!`));
  return true;
}

// Pays for something with no inventory of its own (village building). False, and nothing
// spent, when the balance is short or there's no wallet.
export function spend(amount: number): boolean {
  if (amount <= 0) return true;
  if (!session || session.data.balance < amount) return false;
  session.data = { ...session.data, balance: session.data.balance - amount };
  session.remote?.({ op: 'spend', amount });
  publish();
  return true;
}

// ---- Buying something that isn't any one town's: another world (lib/ownWorlds.ts) ----

// The purses to pay from, by where they're kept: the open one first (unless it's a host's, or the
// tutorial's), then the towns named, as saved.
function purses(towns: string[]): string[] {
  const here = session && session.mode !== 'host' && session.key ? [session.key] : [];
  return [...new Set([...here, ...towns.map((t) => `wallet:${t}`)])];
}
const isOpen = (key: string) => session?.key === key && session.mode !== 'host';

// The tutorial town's purse is open: its coins aren't kept, and buy only what's in the tutorial.
export const inTutorialPurse = () => session?.mode === 'own' && session.key === null;

export function coinsAcross(towns: string[]): number {
  return purses(towns).reduce((n, key) => n + (isOpen(key) ? session!.data.balance : (load(key)?.balance ?? 0)), 0);
}

// All of it or none: false when there isn't enough between them.
export function spendAcross(towns: string[], amount: number): boolean {
  if (amount <= 0) return true;
  if (coinsAcross(towns) < amount) return false;
  let left = amount;
  for (const key of purses(towns)) {
    const saved = isOpen(key) ? session!.data : load(key);
    const part = Math.min(left, Math.max(0, saved?.balance ?? 0));
    if (!saved || part === 0) continue;
    if (isOpen(key)) spend(part);
    else {
      try {
        localStorage.setItem(key, JSON.stringify({ ...saved, balance: saved.balance - part }));
      } catch {
        return false;
      }
    }
    left -= part;
    if (left === 0) break;
  }
  return true;
}

export function commitLayoutChange(saved: { item: CatalogItemId }[], draft: { item: CatalogItemId }[]) {
  if (!session) return;
  let inventory = applyLayoutChange(session.data.inventory, saved, draft);
  if (session.mode === 'visiting') {
    // In someone else's room, with one's own pieces: what's put down is used up, but what's
    // taken out was the host's and goes back to the host (creditReturned, on their side).
    const own = session.data.inventory;
    inventory = Object.fromEntries(Object.entries(own).map(([item, n]) => [item, Math.min(n, inventory[item] ?? 0)]).filter(([, n]) => (n as number) > 0));
  }
  session.data = { ...session.data, inventory };
  publish();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

// The wallet as it is right now, for code outside React (the game scenes).
export function walletNow(): WalletView {
  return view;
}

export function useWallet(): WalletView {
  return useSyncExternalStore(subscribe, () => view, () => INACTIVE);
}
