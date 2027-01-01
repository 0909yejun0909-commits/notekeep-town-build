import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseAppMessage, type BattleMessage } from './protocol.ts';
import { Quizmaster, REVEAL_MS, SECONDS, points, type BattleQuestion } from './quizmaster.ts';

const Q: BattleQuestion[] = [
  { prompt: 'one', options: ['a', 'b', 'c', 'd'], answer: 1 },
  { prompt: 'two', options: ['a', 'b', 'c', 'd'], answer: 3 },
];

function battle(questions = Q) {
  const said: BattleMessage[] = [];
  let timers: { at: number; fn: () => void }[] = [];
  let now = 0;
  const m = new Quizmaster('x', questions, {
    tell: (_, msg) => said.push(structuredClone(msg)),
    after: (ms, fn) => {
      const t = { at: now + ms, fn };
      timers.push(t);
      return () => { timers = timers.filter((o) => o !== t); };
    },
  });
  const pass = (ms: number) => {
    now += ms;
    for (const t of timers.filter((o) => o.at <= now)) { timers = timers.filter((o) => o !== t); t.fn(); }
  };
  return { m, said, last: () => said[said.length - 1], pass };
}

test('a battle from lobby to winner', () => {
  const { m, last, pass } = battle();
  m.join('me', 'Ada');
  assert.equal(m.start(), false, 'not alone');
  m.join('you', 'Bo');
  assert.equal(m.start(), true);
  assert.equal(m.join('late', 'Cy'), false);
  const asked = last();
  assert.ok(asked.k === 'ask' && !('answer' in asked), 'the answer is never sent with the question');
  m.pick('me', 0, 1, 0);
  assert.deepEqual(last(), { k: 'picked', id: 'x', n: 0, who: ['me'] });
  m.pick('me', 0, 0, 0); // no second try
  m.pick('you', 0, 2, 5000);
  const shown = last();
  assert.ok(shown.k === 'reveal' && shown.answer === 1);
  assert.deepEqual(shown.scores.map((s) => [s.name, s.score, s.right]), [['Ada', 200, 1], ['Bo', 0, 0]]);
  pass(REVEAL_MS);
  assert.ok(last().k === 'ask');
  m.pick('you', 0, 3, 0); // an answer to the last question doesn't count for this one
  m.pick('you', 1, 3, SECONDS * 500);
  pass(SECONDS * 1000 + 2000);
  pass(REVEAL_MS);
  const end = last(); // the last question counted double, so Bo came from behind
  assert.ok(end.k === 'end');
  assert.deepEqual(end.scores.map((s) => [s.name, s.score, s.right]), [['Bo', 300, 1], ['Ada', 200, 1]]);
});

test('nobody is waited for once they have left, and the last one standing finishes', () => {
  const { m, last } = battle();
  for (const [id, name] of [['a', 'A'], ['b', 'B'], ['c', 'C']]) m.join(id, name);
  m.start();
  m.pick('a', 0, 1, 10);
  m.pick('b', 0, 1, 10);
  m.leave('c');
  assert.equal(last().k, 'reveal');
  m.leave('b');
  assert.equal(last().k, 'end');
});

test('everyone hears what the others have on', () => {
  const { m, last } = battle();
  const look = { hairStyle: 3, hairColor: 'blonde', shirtColor: 'green', pantsColor: 'blue', shoesColor: 'black', skin: null } as const;
  m.join('me', 'Ada');
  m.join('you', 'Bo', look);
  const sent = parseAppMessage(JSON.stringify({ t: 'battle', ...last() }));
  assert.deepEqual(sent, { t: 'battle', k: 'lobby', id: 'x', players: [{ id: 'me', name: 'Ada' }, { id: 'you', name: 'Bo', look }] });
});

test('quicker is worth more, and never more than double', () => {
  assert.equal(points(0), 200);
  assert.equal(points(SECONDS * 1000), 100);
  assert.equal(points(-5), 200);
  assert.equal(points(1e9), 100);
});

test('battle messages survive the trip, and bad ones are dropped', () => {
  const round = (m: object) => parseAppMessage(JSON.stringify({ t: 'battle', ...m }));
  const ask = { k: 'ask', id: 'x', n: 0, of: 2, seconds: 20, prompt: 'p', options: ['a', 'b'] };
  assert.deepEqual(round(ask), { t: 'battle', ...ask });
  const look = { hairStyle: 2, hairColor: 'black', shirtColor: 'blue', pantsColor: 'red', shoesColor: 'green', skin: null };
  assert.deepEqual(round({ k: 'join', id: 'x', look }), { t: 'battle', k: 'join', id: 'x', look });
  assert.deepEqual(round({ k: 'join', id: 'x', look: { ...look, shirtColor: '../x' } }), { t: 'battle', k: 'join', id: 'x' });
  assert.deepEqual(round({ ...ask, double: true }), { t: 'battle', ...ask, double: true });
  for (const bad of [{ ...ask, options: 'ab' }, { ...ask, options: ['a'] }, { ...ask, seconds: 0 }, { ...ask, id: '' }, { k: 'pick', id: 'x', n: 0, choice: 9, ms: 1 },
    { k: 'pick', id: 'x', n: 0, choice: 1, ms: -1 }, { k: 'end', id: 'x', scores: [{ id: 'a', name: 'A' }] }, { k: 'what', id: 'x' }]) assert.equal(round(bad), null);
});
