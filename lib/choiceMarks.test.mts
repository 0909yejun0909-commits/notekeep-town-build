import test from 'node:test';
import assert from 'node:assert/strict';
import { answerLetter, choicesIn, ringPath } from './choiceMarks.ts';

const at = (text: string) => choicesIn(text).map((c) => text.slice(c.from, c.to));

test('finds the choices of a question, each to the end of its line', () => {
  assert.deepEqual(at('3. Crossing over makes\na) Extra chromosomes\nb) A mix of alleles\nc) Copies \nd) New genes'), ['a) Extra chromosomes', 'b) A mix of alleles', 'c) Copies', 'd) New genes']);
  assert.deepEqual(at('Which opening?\nA. "All my life"\nB. "Radios in the bathtub."\nC. "Webster"'), ['A. "All my life"', 'B. "Radios in the bathtub."', 'C. "Webster"']);
});

test('takes the question nearest the answer, and nothing that only looks like one', () => {
  assert.deepEqual(at('1. One\na) x\nb) y\n2. Two\na) p\nb) q\nc) r'), ['a) p', 'b) q', 'c) r']);
  assert.deepEqual(at('(a) Find the mass. (b) Find the force.\nA body at rest\nb) alone'), []);
});

test('reads which choice an answer names', () => {
  assert.equal(answerLetter('b) A mix of alleles. Homologs swap pieces.'), 'b');
  assert.equal(answerLetter('B. You have two questions already.', 'B.'), 'b');
  assert.equal(answerLetter('b). Both halves could stand alone.', 'b).'), 'b');
  assert.equal(answerLetter('B, and it proves the opposite.', 'B'), 'b');
});

test('an answer that is not one choice marks nothing', () => {
  assert.equal(answerLetter('A is a likely: above most students.', 'A is a likely'), null);
  assert.equal(answerLetter('A ladder. B side door.', 'A'), null);
  assert.equal(answerLetter('(a) Heart level is a variable [1]', '(a)'), null);
  assert.equal(answerLetter('a) "What year?"\nb) "Yes, 2 million."'), null);
  assert.equal(answerLetter('3x = 18, so 6x = 36.', '36'), null);
});

test('the ring closes around its box', () => {
  assert.match(ringPath(20, 20), /^M13\.6 1\.4 C/);
});
