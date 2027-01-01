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

// Quicker answers hit harder, and look it. Each strength has its own moves (drawn by components/battleMoves.ts).
export const MOVES_BY_STRENGTH = {
  miss: ['flop', 'fizzle', 'trip'],
  light: ['arrow', 'slingshot', 'boomerang', 'book'],
  medium: ['volley', 'bomb', 'spear', 'fireball', 'ice', 'hammer'],
  heavy: ['sword', 'laser', 'quake', 'lightning', 'tornado', 'vines'],
  grand: ['smite', 'meteor', 'beam', 'dragon'],
} as const;
export type Strength = keyof typeof MOVES_BY_STRENGTH;
export type Move = (typeof MOVES_BY_STRENGTH)[Strength][number];

export function strengthOf(gain: number, double: boolean): Strength {
  if (gain <= 0) return 'miss';
  if (double) return 'grand';
  return gain < 130 ? 'light' : gain < 165 ? 'medium' : 'heavy';
}

// The same moves on everybody's screen: each player a different one, and a new one every question. `turn` is
// their place among the players, by id.
function moveFor(strength: Strength, turn: number, battle: string, n: number): Move {
  let h = 5381;
  for (const c of battle) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  const moves = MOVES_BY_STRENGTH[strength];
  return moves[(h + turn + n) % moves.length];
}
// What the winner ends it with.
export const finisher = (battle: string): Move => moveFor('heavy', 0, battle, 0);

export type Strike = { from: string; to: string[]; move: Move; at: number; lands: number };
export const LANDS = 800; // from starting a move to it landing
const FIRST = 250;
const SECOND = 1700;
const STAGGER = 110;

// Who strikes whom once the answer is out: you (on the left) and the rest take turns, whoever scored most first.
export function strikes(scores: BattleScore[], me: string, q: { battle: string; n: number; double: boolean }): Strike[] {
  const mine = scores.find((s) => s.id === me);
  // By id, so it's the same on every screen.
  const order = scores.map((s) => s.id).sort();
  const foes = order.filter((id) => id !== me).map((id) => scores.find((s) => s.id === id)!);
  const best = Math.max(0, ...foes.map((s) => s.gain));
  const meFirst = !mine || mine.gain >= best;
  const gap = Math.min(STAGGER, 900 / Math.max(1, foes.length));
  const strike = (s: BattleScore, at: number, to: string[]): Strike => ({ from: s.id, to, move: moveFor(strengthOf(s.gain, q.double), order.indexOf(s.id), q.battle, q.n), at, lands: at + LANDS });
  return [
    ...(mine ? [strike(mine, meFirst ? FIRST : SECOND, foes.map((s) => s.id))] : []),
    ...foes.map((s, i) => strike(s, (meFirst && mine ? SECOND : FIRST) + i * gap, mine ? [me] : [])),
  ];
}

// When each player is hurt, by how much and by what: all of it at once, as the last blow against them lands.
export type Wound = { id: string; at: number; amount: number; by: Move };
export function wounds(scores: BattleScore[], plan: Strike[], questions: number): Wound[] {
  const scored = new Set(scores.filter((s) => s.gain > 0).map((s) => s.id));
  return scores.flatMap((s) => {
    const amount = healthBefore(scores, s.id, questions) - healthAfter(scores, s.id, questions);
    const last = plan.filter((p) => p.from !== s.id && scored.has(p.from)).sort((a, b) => b.lands - a.lands)[0];
    return amount > 0 && last ? [{ id: s.id, at: last.lands, amount, by: last.move }] : [];
  });
}

// The one left standing, or nobody when the top scores are equal.
export function champion(scores: BattleScore[]): string | null {
  const [first, second] = [...scores].sort((a, b) => b.score - a.score);
  return first && second && first.score > second.score ? first.id : null;
}
