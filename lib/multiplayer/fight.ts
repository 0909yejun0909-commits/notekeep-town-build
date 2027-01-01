import type { BattleScore } from './protocol.ts';
import { points } from './quizmaster.ts';

// The fight drawn over a quiz battle, worked out from the scores alone, so every player sees the same one. A
// point scored is a point of damage to everyone else: whoever has most health left has most points.

// Enough to take every blow there could be. The last question counts twice.
export const maxHealth = (questions: number, players: number) => Math.max(1, players - 1) * (questions + 1) * points(0);

const left = (scores: BattleScore[], id: string, questions: number, of: (s: BattleScore) => number) =>
  scores.reduce((h, s) => (s.id === id ? h : h - of(s)), maxHealth(questions, scores.length));
export const healthAfter = (scores: BattleScore[], id: string, questions: number) => Math.max(0, left(scores, id, questions, (s) => s.score));
export const healthBefore = (scores: BattleScore[], id: string, questions: number) => Math.max(0, left(scores, id, questions, (s) => s.score - s.gain));

// Quicker answers hit harder, and look it.
export type Blow = 'miss' | 'arrow' | 'volley' | 'sword' | 'smite';
export function blowFor(gain: number, double: boolean): Blow {
  if (gain <= 0) return 'miss';
  if (double) return 'smite';
  return gain < 130 ? 'arrow' : gain < 165 ? 'volley' : 'sword';
}

export type Strike = { from: string; to: string[]; blow: Blow; at: number; lands: number };
export const LANDS = 650; // from starting a blow to it landing
const FIRST = 300;
const SECOND = 1550;
const STAGGER = 110;

// Who strikes whom once the answer is out: you (on the left) and the rest take turns, whoever scored most first.
export function strikes(scores: BattleScore[], me: string, double: boolean): Strike[] {
  const mine = scores.find((s) => s.id === me);
  const foes = scores.filter((s) => s.id !== me);
  const best = Math.max(0, ...foes.map((s) => s.gain));
  const meFirst = !mine || mine.gain >= best;
  const strike = (s: BattleScore, at: number, to: string[]): Strike => ({ from: s.id, to, blow: blowFor(s.gain, double), at, lands: at + LANDS });
  return [
    ...(mine ? [strike(mine, meFirst ? FIRST : SECOND, foes.map((s) => s.id))] : []),
    ...foes.map((s, i) => strike(s, (meFirst && mine ? SECOND : FIRST) + i * STAGGER, mine ? [me] : [])),
  ];
}

// When each player is hurt, and by how much: all of it at once, as the last blow against them lands.
export function wounds(scores: BattleScore[], plan: Strike[], questions: number): { id: string; at: number; amount: number }[] {
  return scores.flatMap((s) => {
    const amount = healthBefore(scores, s.id, questions) - healthAfter(scores, s.id, questions);
    const at = Math.max(0, ...plan.filter((p) => p.from !== s.id && p.blow !== 'miss').map((p) => p.lands));
    return amount > 0 ? [{ id: s.id, at, amount }] : [];
  });
}

// The one left standing, or nobody when the top scores are equal.
export function champion(scores: BattleScore[]): string | null {
  const [first, second] = [...scores].sort((a, b) => b.score - a.score);
  return first && second && first.score > second.score ? first.id : null;
}
