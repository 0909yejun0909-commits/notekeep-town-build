import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import katex from './katex/katex.mjs';
import { MATH_IN_TEXT, plainMath } from './noteMath.ts';
import { PRESETS, notesOf, unitsOf } from './presets/worlds.ts';
import { parseBank, questionsIn } from './questionBank.ts';
import { buildQuiz } from './quiz.ts';
import { termQuestions } from './npcQuiz.ts';

// Formulas that don't come out, and dollar signs left over that belong to none.
const noteMathErrors = (texts: string[]) => texts.flatMap((t) => {
  const bad: string[] = [];
  const rest = t.replace(MATH_IN_TEXT, (m) => {
    try { katex.renderToString(m.slice(1, -1), { throwOnError: true, strict: false }); } catch (e) { bad.push(`${m}: ${e}`); }
    return '';
  });
  if (/\$(?!\d)|\\[a-z]/i.test(rest)) bad.push(`stray: ${t}`);
  return bad;
});

const read = (id: string, name: string) => readFile(new URL(`../public/worlds/${id}/${name}`, import.meta.url), 'utf8');

for (const preset of PRESETS) {
  test(`${preset.name}: a bank of fair questions for every unit`, async () => {
    const text = await read(preset.id, 'quiz.txt');
    const bank = parseBank(text);
    const units = unitsOf(notesOf(preset, await read(preset.id, 'world.md'))).map((u) => u.split('/')[1]).filter((u) => u !== 'The Exam' && u !== 'References');
    assert.deepEqual([...bank.keys()], units);
    const all = [...bank.values()].flat();
    assert.equal(all.length, text.split('\n').filter((l) => l.trim() && !l.startsWith('# ')).length, 'every line is a question');
    assert.equal(new Set(all.map((c) => c.front)).size, all.length, 'none twice');
    for (const [unit, cards] of bank) assert.ok(cards.length >= 8, `${unit} has ${cards.length}`);
    for (const c of all) {
      const options = [c.back, ...c.wrong!];
      assert.equal(options.length, 4, c.front);
      assert.equal(new Set(options.map((o) => o.toLowerCase())).size, 4, `the same choice twice: ${c.front}`);
      assert.ok(c.front.length <= 180 && options.every((o) => o.length <= 110), `too long to read in time: ${c.front}`);
      // It stands on its own: nothing about the notes, or anything else on a page.
      assert.doesNotMatch([c.front, ...options].join(' '), /\u2014|worked example|the notes|in this unit|these notes|as shown|\babove example/i, c.front);
      assert.deepEqual(noteMathErrors([c.front, ...options]), [], c.front);
    }
    // Picking the longest answer shouldn't be a way to win.
    const seen = (t: string) => plainMath(t).length;
    const longest = all.filter((c) => c.wrong!.every((w) => seen(w) * 1.2 < seen(c.back) && seen(w) + 5 <= seen(c.back))).length / all.length;
    assert.ok(longest < 0.3, `the right answer stands out as the longest ${Math.round(longest * 100)}% of the time`);
  });
}

test('a bank question keeps its own wrong answers, in quizzes and from the townspeople', () => {
  const bank = parseBank('# Unit 1 A\n' + Array.from({ length: 9 }, (_, i) => `Q${i}? | r${i} | x${i} | y${i} | z${i}`).join('\n'));
  const cards = bank.get('Unit 1 A')!;
  for (const q of buildQuiz(cards)) {
    assert.ok(q.kind === 'choice');
    const n = q.prompt[1];
    assert.deepEqual([...q.options].sort(), [`r${n}`, `x${n}`, `y${n}`, `z${n}`]);
    assert.equal(q.options[q.answer], `r${n}`);
  }
  for (const q of termQuestions(cards, 3)) assert.ok(q.choices.length === 3 && q.choices[q.answer] === `r${q.line[1]}`);
  const first = termQuestions(cards, 4).map((q) => q.line);
  assert.ok(first.length === 5);
});

test('a house finds its questions, renamed or not, and one the player built has none', () => {
  const bank = parseBank('# Unit 1 A\nQ? | r | x | y | z\n# Unit 2 B\nP? | r | x | y | z');
  const house = (name: string) => ({ name }) as never;
  assert.equal(questionsIn(bank, house('Unit 2 B'))![0].front, 'P?');
  assert.equal(questionsIn(bank, house('Unit 2 My Title'))![0].front, 'P?');
  assert.equal(questionsIn(bank, house('The Exam'))!.length, 2);
  assert.equal(questionsIn(bank, house('My Essays')), null);
});
