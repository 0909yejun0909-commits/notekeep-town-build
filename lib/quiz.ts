import { plainMath } from './noteMath';
import type { Card } from './flashcards';

export type Question =
  | { card: Card; kind: 'choice'; prompt: string; options: string[]; answer: number }
  | { card: Card; kind: 'type'; prompt: string; answer: string };

export const QUIZ_LENGTH = 10;
export const PASS_RATIO = 0.7;
// Fewer cards than this and the desk asks for more instead of quizzing.
export const MIN_CARDS = 4;

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function normalizeAnswer(s: string): string {
  return s.toLowerCase().replace(/[\p{P}\p{S}]/gu, ' ').replace(/\s+/g, ' ').trim();
}

// Wrong options are other cards' definitions, from the same room first.
function distractors(card: Card, pool: Card[], rng: () => number): string[] {
  if (card.wrong) return card.wrong;
  const taken = new Set([card.back.toLowerCase()]);
  const out: string[] = [];
  const others = shuffle(pool.filter((c) => c.kind === 'pair' && c !== card && !c.wrong), rng);
  others.sort((a, b) => Number(!!a.loose) - Number(!!b.loose) || Number(b.roomId === card.roomId) - Number(a.roomId === card.roomId));
  for (const c of others) {
    const key = c.back.toLowerCase();
    if (taken.has(key)) continue;
    taken.add(key);
    out.push(c.back);
    if (out.length === 3) break;
  }
  return out;
}

// With this many proper terms, the loose cards sit the quiz out: they give themselves away as choices.
const ENOUGH_TERMS = 8;

export function buildQuiz(all: Card[], rng: () => number = Math.random, n = QUIZ_LENGTH): Question[] {
  const named = all.filter((c) => c.term || c.kind === 'cloze');
  const terms = named.length >= ENOUGH_TERMS ? named : all.filter((c) => !c.loose);
  const cards = terms.length >= ENOUGH_TERMS ? terms : all;
  // With fewer, the terms are asked about first.
  const asked = shuffle(cards, rng).sort((a, b) => Number(!!a.loose) - Number(!!b.loose)).slice(0, n);
  return shuffle(asked, rng).map((card): Question => {
    if (card.kind === 'cloze') return { card, kind: 'type', prompt: card.front, answer: plainMath(card.back) };
    const wrong = distractors(card, cards, rng);
    if (wrong.length < 3) return { card, kind: 'type', prompt: card.back, answer: plainMath(card.front) };
    const options = shuffle([card.back, ...wrong], rng);
    return { card, kind: 'choice', prompt: card.front, options, answer: options.indexOf(card.back) };
  });
}

export function isRight(q: Question, given: number | string): boolean {
  if (q.kind === 'choice') return given === q.answer;
  if (typeof given !== 'string') return false;
  // An answer that's all symbols ("+") is nothing once those are ignored, and so is any other.
  const want = normalizeAnswer(q.answer);
  return want ? normalizeAnswer(given) === want : given.trim() === q.answer.trim();
}

export function passed(correct: number, total: number): boolean {
  return total > 0 && correct / total >= PASS_RATIO;
}
