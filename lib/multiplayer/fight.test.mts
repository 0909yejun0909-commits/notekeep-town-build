import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MOVES_BY_STRENGTH, champion, healthAfter, healthBefore, maxHealth, strengthOf, strikes, wounds } from './fight.ts';
import { REVEAL_MS, points } from './quizmaster.ts';

const s = (id: string, score: number, gain = 0) => ({ id, name: id, score, right: 0, gain });
const Q = { battle: 'x', n: 0, double: false };

test('one against one, what you score is what they lose', () => {
  const scores = [s('me', 373, 173), s('bob', 110, 0)];
  assert.equal(healthBefore(scores, 'bob', 5) - healthAfter(scores, 'bob', 5), 173);
  assert.deepEqual(wounds(scores, strikes(scores, 'me', Q), 5).map((w) => [w.id, w.amount]), [['bob', 173]]);
});

test('everyone else takes the full blow', () => {
  const scores = [s('me', 196, 196), s('bob', 0), s('katy', 150, 150)];
  assert.deepEqual(wounds(scores, strikes(scores, 'me', Q), 5).map((w) => [w.id, w.amount]), [['me', 150], ['bob', 346], ['katy', 196]]);
});

test('most health is always most points, and nobody drops before the last question', () => {
  for (let i = 0; i < 300; i++) {
    const n = 2 + (i % 15);
    const scores = Array.from({ length: n }, (_, k) => s(`p${k}`, Math.floor(Math.random() * 1200)));
    const byHealth = [...scores].sort((a, b) => healthAfter(scores, b.id, 5) - healthAfter(scores, a.id, 5));
    const top = champion(scores);
    if (top) assert.equal(healthAfter(scores, top, 5), healthAfter(scores, byHealth[0].id, 5));
    for (const p of scores) assert.ok(healthAfter(scores, p.id, 5) >= 0);
  }
  const perfect = [s('a', 6 * points(0)), s('b', 0)];
  assert.equal(healthAfter(perfect, 'b', 5), 0);
  assert.equal(healthAfter([s('a', 0), s('b', 0)], 'a', 5), maxHealth(5, 2));
});

test('quicker answers get stronger moves', () => {
  assert.deepEqual([0, 100, 129, 130, 165, 200].map((g) => strengthOf(g, false)), ['miss', 'light', 'light', 'medium', 'heavy', 'heavy']);
  assert.equal(strengthOf(220, true), 'grand');
  assert.equal(strengthOf(0, true), 'miss');
});

test('a move is the same on every screen, and not used twice running', () => {
  const scores = [s('me', 190, 190), s('bob', 190, 190)];
  const seen = new Set<string>();
  let last = '';
  for (let n = 0; n < 12; n++) {
    const [mine, theirs] = strikes(scores, 'me', { ...Q, n }).map((p) => p.move);
    assert.notEqual(mine, theirs, 'not both the same');
    assert.equal(strikes(scores, 'bob', { ...Q, n }).find((p) => p.from === 'me')!.move, mine);
    assert.notEqual(mine, last);
    last = mine;
    seen.add(mine);
  }
  assert.equal(seen.size, MOVES_BY_STRENGTH.heavy.length);
});

test('everybody has struck and been hurt before the next question', () => {
  for (const scores of [[s('me', 100, 100), s('b', 180, 180)], Array.from({ length: 16 }, (_, k) => s(k ? `p${k}` : 'me', 150, 150))]) {
    const plan = strikes(scores, 'me', { ...Q, double: true });
    assert.equal(plan.length, scores.length);
    assert.ok(Math.max(...plan.map((p) => p.lands)) < REVEAL_MS, 'lands in time');
    for (const w of wounds(scores, plan, 5)) assert.ok(w.at > 0 && w.at < REVEAL_MS);
  }
  const [mine, theirs] = strikes([s('me', 100, 100), s('b', 180, 180)], 'me', Q);
  assert.ok(theirs.at < mine.at, 'the better answer strikes first');
});

test('equal top scores have no champion', () => {
  assert.equal(champion([s('a', 300), s('b', 300), s('c', 100)]), null);
  assert.equal(champion([s('a', 100), s('b', 300)]), 'b');
  assert.equal(champion([s('a', 100)]), null);
});
