import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, v),
  removeItem: (k: string) => void mem.delete(k),
};
const { leaderboard, lifetimeCoins, metPlayer, boardId } = await import('./coinLedger.ts');
const wallet = await import('./walletStore.ts');
const ach = await import('./achievementStore.ts');
const note = Array.from({ length: 30 }, (_, i) => `w${i}`).join(' ');
beforeEach(() => wallet.stopWallet());

test('coins that were spent still count, and opening a ready-made world adds none', () => {
  mem.set('wallet:old', JSON.stringify({ balance: 40, record: 6, inventory: {}, unlocks: ['biome:snow'], streak: { days: 0, lastDay: null }, v: 2 }));
  mem.set('achievements:old', JSON.stringify({ stats: { coinsEarned: 60 } }));
  wallet.startWallet('old', true, new Map(), 100);
  assert.equal(lifetimeCoins(), 160, 'what is left plus the snow it bought');
  wallet.noteSaved('a.md', note, 'a');
  const before = lifetimeCoins();
  assert.ok(wallet.spend(30));
  assert.equal(lifetimeCoins(), before);
  wallet.startWallet('ready', true, new Map(), 100, false);
  assert.equal(lifetimeCoins(), before);
  wallet.startWallet('old', true, new Map(), 100);
  assert.equal(lifetimeCoins(), before, 'a wallet is only counted once');
});

test('an achievement pays once, and only once it is done', () => {
  ach.startAchievements('old', true);
  wallet.startWallet('old', true, new Map(), 100);
  const had = [wallet.walletNow().balance, lifetimeCoins()];
  assert.equal(ach.collect('first-page', wallet.payAchievement), false);
  ach.trackDistinct('notesRead', 'a.md');
  assert.equal(ach.collect('first-page', () => false), false, 'nowhere to put them: still waiting');
  assert.equal(ach.collect('first-page', wallet.payAchievement), true);
  assert.equal(ach.collect('first-page', wallet.payAchievement), false);
  assert.deepEqual([wallet.walletNow().balance, lifetimeCoins()], had.map((n) => n + 10));
  ach.startAchievements('old', true);
  assert.equal(ach.collect('first-page', wallet.payAchievement), false, 'still collected after coming back');
});

test('the board ranks the players met, latest total kept, and never lists you twice', () => {
  metPlayer('a'.repeat(20), 'Ada', 9_000);
  metPlayer('b'.repeat(20), 'Bo', 5);
  metPlayer('b'.repeat(20), 'Bo', 7);
  metPlayer(boardId(), 'Me', 1e6);
  metPlayer('nonsense', 'X', 1e6);
  assert.deepEqual(leaderboard('Me').map((r) => [r.name, r.you]), [['Ada', false], ['Me', true], ['Bo', false]]);
  assert.equal(leaderboard('Me')[2].total, 7);
});
