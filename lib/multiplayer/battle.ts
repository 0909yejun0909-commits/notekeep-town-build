'use client';

import { useSyncExternalStore } from 'react';
import { sfx } from '@/game/audio/sfx';
import { dayKey } from '@/lib/chill';
import { MIX, loadCards } from '@/lib/houseCards';
import { freshFirst, nowAsked } from '@/lib/questionBank';
import { RIVALS, rivalAnswer, type LevelId } from '@/lib/rivals';
import { saveOpenWork } from '@/lib/displayPrefs';
import { buildQuiz, passed } from '@/lib/quiz';
import { reward, studyPassed } from '@/lib/walletStore';
import type { VaultHandle } from '@/lib/types';
import { loadAppearance } from '@/lib/appearance';
import { getEquipped } from '@/lib/achievementStore';
import type { BattleLook, BattleMessage, BattlePlayer, BattleScore } from './protocol.ts';
import { Quizmaster, type BattleQuestion } from './quizmaster.ts';
import { getSession, onBattle, playerName, sendBattle, subscribeSession } from './session.ts';

// Quiz battles between the people in a shared world, seen from one player's side. Whoever starts one also
// runs it (quizmaster.ts); their own copy is told everything just as the others are.

export type Battle = {
  id: string;
  title: string;
  count: number;
  master: string; // the quizmaster's id
  masterName: string;
  phase: 'invited' | 'lobby' | 'ask' | 'reveal' | 'end';
  players: BattlePlayer[];
  question: { n: number; of: number; seconds: number; prompt: string; options: string[]; double: boolean; at: number } | null;
  picked: string[];
  choice: number | null;
  answer: number | null;
  scores: BattleScore[];
  // At the end: coins won, and why it stopped if it was cut short.
  coins: number;
  why: string | null;
  // Against townspeople, on this computer alone: who, and how good they are.
  solo: { rivals: string[]; level: LevelId } | null;
};

let battle: Battle | null = null;
let quizmaster: Quizmaster | null = null;
const listeners = new Set<() => void>();

function set(next: Battle | null) {
  battle = next;
  listeners.forEach((l) => l());
}
const patch = (p: Partial<Battle>) => battle && set({ ...battle, ...p });

export function useBattle(): Battle | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => void listeners.delete(cb);
    },
    () => battle,
    () => null,
  );
}

// Your id in a battle with townspeople: they need no connection.
const YOU = 'you';
const me = () => (battle?.solo ? YOU : getSession().selfId ?? '');
const nameOf = (id: string) => (id === me() ? getSession().name : getSession().peers.find((p) => p.id === id)?.name ?? 'Someone');
const myLook = (): BattleLook => ({ ...loadAppearance(), skin: getEquipped().skin });
export const inBattle = () => !!battle && ['lobby', 'ask', 'reveal'].includes(battle.phase);

// ---- Starting one ----

export const BATTLE_LENGTHS = [5, 10, 15];
export { MIX };

// Questions with four choices from a house's notes, or from a few houses picked at random.
export async function battleQuestions(vault: VaultHandle, houseId: string, count: number): Promise<BattleQuestion[]> {
  const cards = await loadCards(vault, houseId);
  const all = buildQuiz(cards.filter((c) => c.kind === 'pair'), Math.random, 400)
    .flatMap((q) => (q.kind === 'choice' && q.prompt.length <= 1000 && q.options.every((o) => o.length <= 1000) ? [{ prompt: q.prompt, options: q.options, answer: q.answer }] : []));
  const picked = freshFirst(all, (q) => q.prompt).slice(0, count);
  nowAsked(picked.map((q) => q.prompt));
  return picked;
}

export async function startBattle(title: string, questions: BattleQuestion[]) {
  if (inBattle() || getSession().status !== 'live') return;
  const id = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');
  quizmaster = new Quizmaster(id, questions, {
    tell: (to, m) => {
      const everyone = to === 'all' ? quizmaster?.players.map((p) => p.id) ?? [] : [to];
      for (const p of everyone) if (p !== me()) sendBattle(p, m);
      if (to === 'all' || to === me()) heard(me(), m);
    },
    after: (ms, fn) => {
      const t = setTimeout(fn, ms);
      return () => clearTimeout(t);
    },
  });
  set(fresh(id, title, questions.length, me(), 'lobby'));
  quizmaster.join(me(), getSession().name, myLook());
  sendBattle('all', { k: 'invite', id, title, count: questions.length });
}

const fresh = (id: string, title: string, count: number, master: string, phase: Battle['phase']): Battle => ({
  id, title, count, master, masterName: nameOf(master), phase, players: [], question: null, picked: [], choice: null, answer: null, scores: [], coins: 0, why: null, solo: null,
});

// Against townspeople. They're told each question as anyone would be, and answer when they've thought about it.
export function startSoloBattle(title: string, questions: BattleQuestion[], rivals: string[], level: LevelId) {
  if (inBattle() || rivals.length === 0) return;
  const id = `solo-${Date.now()}`;
  // Who's still thinking, and when they'd be done.
  const thinking = new Map<string, { timer: ReturnType<typeof setTimeout>; due: number; answer: () => void }>();
  const think = (r: string, ms: number, answer: () => void) => {
    clearTimeout(thinking.get(r)?.timer);
    thinking.set(r, { timer: setTimeout(() => { thinking.delete(r); answer(); }, ms), due: performance.now() + ms, answer });
  };
  let hurried = -1;
  const master = new Quizmaster(id, questions, {
    tell: (_, m) => {
      // The battle this belongs to was left: nothing more is thought about or shown.
      if (quizmaster !== master) return;
      if (m.k === 'ask') {
        for (const r of rivals) {
          const { choice, ms } = rivalAnswer(r, level, questions[m.n]);
          think(r, ms, () => {
            if (quizmaster === master) master.pick(r, m.n, choice, ms);
          });
        }
      } else if (m.k === 'picked' && m.who.includes(YOU) && hurried !== m.n) {
        // You've answered: nobody makes you wait. They still score as if they'd taken the time they needed.
        hurried = m.n;
        for (const [r, { due, answer }] of [...thinking]) think(r, Math.min(Math.max(0, due - performance.now()), 400 + Math.random() * 600), answer);
      } else if (m.k === 'reveal' || m.k === 'end') {
        thinking.forEach((t) => clearTimeout(t.timer));
        thinking.clear();
      }
      heard(YOU, m);
    },
    after: (ms, fn) => {
      const t = setTimeout(fn, ms);
      return () => clearTimeout(t);
    },
  });
  quizmaster = master;
  set({ ...fresh(id, title, questions.length, YOU, 'lobby'), solo: { rivals, level } });
  master.join(YOU, playerName(), myLook());
  for (const r of rivals) master.join(r, RIVALS[r]?.name ?? r);
  master.start();
}

// Everyone who has joined plays; the ones who haven't by now don't.
export function beginBattle() {
  if (!battle || !quizmaster?.start()) return;
  const playing = new Set(quizmaster.players.map((p) => p.id));
  for (const p of getSession().peers) if (!playing.has(p.id)) sendBattle(p.id, { k: 'cancel', id: battle.id });
}

// ---- Playing ----

export async function joinBattle() {
  const b = battle;
  if (b?.phase !== 'invited') return;
  // A note being written is saved and closed first: the battle covers the screen.
  if (!(await saveOpenWork()) || battle !== b) return;
  patch({ phase: 'lobby' });
  sendBattle(b.master, { k: 'join', id: b.id, look: myLook() });
}

export function pickChoice(choice: number) {
  const b = battle;
  if (b?.phase !== 'ask' || !b.question || b.choice !== null) return;
  const ms = Math.round(performance.now() - b.question.at);
  if (ms > b.question.seconds * 1000 || choice >= b.question.options.length) return;
  patch({ choice });
  sfx('select');
  if (b.master === me()) quizmaster?.pick(me(), b.question.n, choice, ms);
  else sendBattle(b.master, { k: 'pick', id: b.id, n: b.question.n, choice, ms });
}

// Closing it, whatever it's at: an invitation refused, a battle left, the final scores put away.
export function leaveBattle() {
  const b = battle;
  if (!b) return;
  if (b.master === me()) {
    // Set aside first: calling it off is heard here too.
    const q = quizmaster;
    quizmaster = null;
    set(null);
    if (b.solo) return q?.cancel();
    if (inPlay(b)) for (const p of q?.players ?? []) if (p.id !== me()) sendBattle(p.id, { k: 'cancel', id: b.id });
    if (b.phase === 'lobby') sendBattle('all', { k: 'cancel', id: b.id });
    q?.cancel();
    return;
  }
  set(null);
  if (inPlay(b)) sendBattle(b.master, { k: 'leave', id: b.id });
}
const inPlay = (b: Battle) => b.phase === 'lobby' || b.phase === 'ask' || b.phase === 'reveal';

// ---- What it's told ----

function heard(from: string, m: BattleMessage) {
  if (m.k === 'invite') {
    // One at a time; somebody else's invitation doesn't interrupt a battle.
    if (from === me() || inBattle() || battle?.phase === 'end') return;
    set(fresh(m.id, m.title, m.count, from, 'invited'));
    sfx('pageOpen');
    return;
  }
  if (!battle || battle.id !== m.id) return;
  if (battle.master === me()) {
    if (m.k === 'join') {
      if (!quizmaster?.join(from, nameOf(from), m.look)) sendBattle(from, { k: 'cancel', id: m.id });
    }
    else if (m.k === 'leave') quizmaster?.leave(from);
    else if (m.k === 'pick') quizmaster?.pick(from, m.n, m.choice, m.ms);
  }
  if (from !== battle.master) return;
  switch (m.k) {
    case 'lobby':
      if (battle.phase === 'lobby') patch({ players: m.players });
      break;
    case 'ask':
      if (battle.phase === 'invited') return set(null);
      patch({ phase: 'ask', question: { n: m.n, of: m.of, seconds: m.seconds, prompt: m.prompt, options: m.options, double: !!m.double, at: performance.now() }, picked: [], choice: null, answer: null });
      sfx('open');
      break;
    case 'picked':
      if (battle.phase === 'ask' && battle.question?.n === m.n) patch({ picked: m.who });
      break;
    case 'reveal':
      if (battle.phase !== 'ask') break;
      patch({ phase: 'reveal', answer: m.answer, scores: m.scores });
      sfx(battle.choice === m.answer ? 'coin' : 'error');
      break;
    case 'end':
      finish(m.scores, null);
      break;
    case 'cancel':
      if (battle.phase === 'invited') set(null);
      else if (inBattle()) finish(battle.scores, battle.players.some((p) => p.id === me()) ? `${battle.masterName} ended the battle.` : 'That battle had already started.');
      break;
  }
}

function finish(scores: BattleScore[], why: string | null) {
  if (!battle || !inBattle()) return;
  quizmaster = null;
  const mine = scores.find((s) => s.id === me());
  let coins = 0;
  if (mine && !why) {
    // Seven in ten right is studying, the same as at a desk: once a day, and it keeps the streak.
    if (passed(mine.right, battle.count)) coins += studyPassed();
    const won = scores.length > 1 && mine.score > 0 && scores.every((s) => s === mine || s.score < mine.score);
    if (won) coins += payWin();
  }
  patch({ phase: 'end', scores, coins, why });
}

// Coins for winning, a few times a day at most.
export const WIN_COINS = 20;
export const PAID_WINS = 3;
const WINS_KEY = 'notekeep-town:battle-wins';
function payWin(): number {
  const today = dayKey(new Date());
  let used = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(WINS_KEY) ?? 'null');
    if (saved?.day === today && Number.isInteger(saved.n)) used = saved.n;
    if (used >= PAID_WINS) return 0;
    localStorage.setItem(WINS_KEY, JSON.stringify({ day: today, n: used + 1 }));
  } catch {
    // Storage unavailable: today's limit just won't be remembered.
  }
  reward(WIN_COINS, 'You won a quiz battle!');
  return WIN_COINS;
}

// ---- People coming and going ----

if (typeof window !== 'undefined') {
  onBattle(heard);
  subscribeSession(() => {
    if (!battle || battle.solo) return;
    const s = getSession();
    const here = (id: string) => id === s.selfId || s.peers.some((p) => p.id === id);
    if (s.status !== 'live') {
      quizmaster?.cancel();
      quizmaster = null;
      return set(null);
    }
    if (battle.master !== s.selfId && !here(battle.master)) {
      if (battle.phase === 'invited') set(null);
      else if (inBattle()) finish(battle.scores, `${battle.masterName} left, so the battle is over.`);
      return;
    }
    for (const p of quizmaster?.players ?? []) if (!here(p.id)) quizmaster?.leave(p.id);
  });
}
