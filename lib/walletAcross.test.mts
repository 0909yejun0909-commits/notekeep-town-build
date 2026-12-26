import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';

const store = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
const { coinsAcross, spendAcross, startWallet, stopWallet, walletNow } = await import('./walletStore.ts');

const put = (town: string, balance: number) => store.set(`wallet:${town}`, JSON.stringify({ balance, record: 0, inventory: { rug: 1 }, streak: { days: 2, lastDay: null }, v: 2 }));
const left = (town: string) => JSON.parse(store.get(`wallet:${town}`)!).balance;
beforeEach(() => {
  stopWallet();
  store.clear();
});

test('with no town open, a price is paid from the towns in turn, and nothing else in them changes', () => {
  put('a', 130);
  put('b', 100);
  assert.equal(coinsAcross(['a', 'b', 'never-opened']), 230);
  assert.equal(spendAcross(['a', 'b'], 200), true);
  assert.deepEqual([left('a'), left('b')], [0, 30]);
  assert.deepEqual(JSON.parse(store.get('wallet:b')!).inventory, { rug: 1 });
});

test('too little between them: nobody pays', () => {
  put('a', 130);
  put('b', 60);
  assert.equal(spendAcross(['a', 'b'], 200), false);
  assert.deepEqual([left('a'), left('b')], [130, 60]);
  assert.equal(spendAcross(['a'], 0), true);
});

test("the open town's purse is counted once, and pays first", () => {
  put('a', 130);
  put('b', 100);
  startWallet('b', true, new Map());
  assert.equal(coinsAcross(['a', 'b']), 230);
  assert.equal(spendAcross(['a', 'b'], 150), true);
  assert.equal(walletNow().balance, 0);
  assert.deepEqual([left('a'), left('b')], [80, 0]);
});

test("the tutorial's coins buy nothing", () => {
  put('a', 40);
  startWallet('demo', false, new Map());
  assert.equal(coinsAcross(['a']), 40);
});
