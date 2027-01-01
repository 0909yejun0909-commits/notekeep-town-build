import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractCards, type Card } from './flashcards.ts';
import type { NpcPage } from './npcHelp.ts';
import { QUIZ_ME, courseConversation, termQuestions } from './npcQuiz.ts';
import { PRESETS, notesOf } from './presets/worlds.ts';
import { LEVELS, RIVALS, rivalAnswer, type LevelId } from './rivals.ts';

const card = (i: number, extra: Partial<Card> = {}): Card => ({ id: `${i}`, noteId: `T/H${i % 2}/n`, noteTitle: 'Notes', roomId: 'r', kind: 'pair', front: `Term ${i}!`, back: `meaning number ${i}`, ...extra });
const cards = Array.from({ length: 12 }, (_, i) => card(i));

test('a question gives the meaning, and as many different terms as the skill asks for', () => {
  for (const l of LEVELS) {
    const qs = termQuestions(cards, l.choices);
    assert.equal(qs.length, QUIZ_ME);
    for (const q of qs) {
      assert.equal(new Set(q.choices).size, l.choices);
      assert.equal(`What is this? ${cards.find((c) => c.front === q.choices[q.answer])!.back}`, q.line);
    }
  }
  // A meaning that names its own term, one too long to read out, and a heading's sentence aren't asked.
  assert.equal(termQuestions([card(1, { back: 'a TERM 1! is this' }), card(2, { back: 'x'.repeat(400) }), card(3, { loose: true })], 2).length, 0);
});

const run = (over: Partial<Parameters<typeof courseConversation>[0]> = {}) => {
  const state = { page: null as NpcPage | null, ended: false, level: 'medium' as LevelId, battles: 0, paid: 0 };
  const say = (p: NpcPage) => (state.page = p);
  say(courseConversation({ greeting: 'hi', cards: async () => cards, level: () => state.level, setLevel: (l) => (state.level = l), battle: () => state.battles++, passed: () => (state.paid++, 15), ...over }, say, () => (state.ended = true)));
  const pick = (label: RegExp) => state.page!.options!.find((o) => label.test(o.label))!.pick();
  return { state, pick };
};
const settle = () => new Promise((r) => setTimeout(r, 0));

test('changing the skill changes the choices, and passing pays', async () => {
  const { state, pick } = run();
  pick(/^Change skill \(now Medium\)/);
  assert.equal(state.page!.options!.length, LEVELS.length);
  pick(/^Hard/);
  assert.ok(state.page!.options!.some((o) => /now Hard/.test(o.label)));
  pick(/^Quiz me/);
  assert.equal(state.page!.wait, true);
  await settle();
  for (let i = 0; i < QUIZ_ME; i++) {
    assert.equal(state.page!.options!.length, 4);
    const right = cards.find((c) => state.page!.line.endsWith(c.back))!.front;
    state.page!.options!.find((o) => (i === 0 ? o.label !== right : o.label === right))!.pick();
    assert.match(state.page!.line, i === 0 ? /^Not quite, it's Term/ : /^Right!/);
    state.page!.next!();
  }
  assert.match(state.page!.line, /^4 out of 5\. Nicely done!.*\+15 coins/);
  assert.equal(state.paid, 1);
});

test('no notes to read, walking off while they think, and a battle', async () => {
  const none = run({ cards: async () => [] });
  none.pick(/^Quiz me/);
  await settle();
  assert.match(none.state.page!.line, /can't find enough/);
  const off = run();
  off.pick(/^Quiz me/);
  const thinking = off.state.page!;
  thinking.left!();
  await settle();
  assert.equal(off.state.page, thinking, 'nothing more is said');
  const fight = run();
  fight.pick(/^Quiz battle/);
  assert.deepEqual([fight.state.ended, fight.state.battles], [true, 1]);
});

test('each skill is better and quicker than the last', () => {
  const q = { options: ['a', 'b', 'c', 'd'], answer: 2 };
  const stats = LEVELS.map((l) => {
    const all = Array.from({ length: 4000 }, () => rivalAnswer('farmer_bob', l.id, q));
    assert.ok(all.every((a) => a.choice >= 0 && a.choice < 4 && a.ms > 0 && a.ms < 20_000));
    return { right: all.filter((a) => a.choice === 2).length / 4000, ms: all.reduce((n, a) => n + a.ms, 0) / 4000 };
  });
  for (let i = 1; i < stats.length; i++) assert.ok(stats[i].right > stats[i - 1].right + 0.05 && stats[i].ms < stats[i - 1].ms);
  assert.ok(stats[0].right < 0.55 && stats[3].right < 1);
  assert.deepEqual(Object.keys(RIVALS), ['farmer_bob', 'bartender_katy']);
});

test('every AP world has plenty to be asked about', () => {
  for (const p of PRESETS.filter((x) => x.group === 'course')) {
    const files = notesOf(p, readFileSync(`public/worlds/${p.id}/world.md`, 'utf8'));
    const all = Object.entries(files).flatMap(([path, md]) => extractCards({ id: path, title: path.split('/').pop()!, roomId: 'r' }, md));
    // Four houses' worth out of about nine.
    assert.ok(termQuestions(all, 5, 400).length >= 25, `${p.code}: ${termQuestions(all, 5, 400).length}`);
  }
});
