import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, v),
  removeItem: (k: string) => void mem.delete(k),
  key: (i: number) => [...mem.keys()][i] ?? null,
  get length() {
    return mem.size;
  },
};
const { CHARACTER_PRICE, buyForHero, heroCoins, heroCost } = await import('./heroShop.ts');
const { startWallet, stopWallet, walletNow } = await import('./walletStore.ts');
const { equip, getEquipped, isUnlocked, stopAchievements } = await import('./achievementStore.ts');

const HOME = 'wallet:notekeep:your-town';
const put = (key: string, balance: number, unlocks: string[] = []) => mem.set(key, JSON.stringify({ balance, record: 0, inventory: {}, unlocks, streak: { days: 0, lastDay: null }, v: 2 }));
const left = (key: string) => JSON.parse(mem.get(key)!).balance;
beforeEach(() => {
  stopWallet();
  stopAchievements();
  mem.clear();
});

test('with no town open, clothes and characters are bought and kept', () => {
  put(HOME, 200);
  assert.equal(heroCoins(), 200);
  assert.equal(isUnlocked('skin', 'knight-iron'), false);
  assert.equal(buyForHero(['shirtColor:blue', 'skin:knight-iron']), true);
  assert.equal(left(HOME), 200 - 15 - CHARACTER_PRICE.skin);
  assert.deepEqual([heroCost('shirtColor:blue'), heroCost('skin:knight-iron')], [0, 0]);
  equip({ skin: 'knight-iron' });
  assert.equal(getEquipped().skin, 'knight-iron');
  assert.equal(buyForHero(['skin:knight-iron']), true);
  assert.equal(left(HOME), 35);
});

test('the developer\'s dragon can\'t be bought by anyone else', () => {
  put(HOME, 100_000);
  assert.equal(buyForHero(['pet:dragon']), false);
  assert.equal(left(HOME), 100_000);
  equip({ pet: 'dragon' });
  assert.equal(getEquipped().pet, null);
  const env = process.env as Record<string, string | undefined>;
  const was = env.NODE_ENV;
  env.NODE_ENV = 'development';
  assert.equal(heroCost('pet:dragon'), 0);
  assert.equal(getEquipped().pet, 'dragon');
  env.NODE_ENV = was;
  if (was === undefined) delete env.NODE_ENV;
});

test('too few coins: nothing is bought and nothing is taken', () => {
  put(HOME, 100);
  assert.equal(buyForHero(['shirtColor:blue', 'skin:knight-iron']), false);
  assert.equal(left(HOME), 100);
  assert.equal(heroCost('shirtColor:blue'), 15);
  assert.equal(isUnlocked('skin', 'knight-iron'), false);
});

test('what one world bought before, or earned, is the hero\'s everywhere', () => {
  put('wallet:notekeep:world-bio', 0, ['hairStyle:4']);
  mem.set('achievements:notekeep:world-bio', JSON.stringify({ stats: {}, seen: {}, unlocked: { 'first-page': 1 }, collected: {} }));
  assert.equal(heroCost('hairStyle:4'), 0);
  assert.equal(heroCost('pet:cat'), 0);
  assert.equal(heroCost('pet:frog'), CHARACTER_PRICE.pet);
});

test("the tutorial's hero pays with the tutorial's coins, and never with real ones", () => {
  put(HOME, 500);
  startWallet('demo', false, new Map());
  assert.equal(heroCoins(), walletNow().balance);
  assert.equal(buyForHero(['shirtColor:blue']), true);
  assert.equal(left(HOME), 500);
  assert.equal(buyForHero(['skin:knight-iron']), false);
});
