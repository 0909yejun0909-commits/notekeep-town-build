import type { BattleLook, BattleMessage, BattlePlayer, BattleScore } from './protocol.ts';

// The one who started a quiz battle runs it: asks each question, waits for everyone (or the clock), and keeps
// score. It never sees the network or the screen, only `tell` and `after`, so a whole battle can be tested.

export type BattleQuestion = { prompt: string; options: string[]; answer: number };
export const SECONDS = 30;
const GRACE_MS = 1500; // an answer picked in time can still be on its way
export const REVEAL_MS = 4000;
const RIGHT = 100;
const FASTEST = 100; // more for answering at once, down to nothing at the last second

export type Hooks = {
  // `to`: one player, or everyone in the battle.
  tell: (to: string | 'all', m: BattleMessage) => void;
  // Runs `fn` later; the function it returns calls it off.
  after: (ms: number, fn: () => void) => () => void;
};

export function points(ms: number, seconds = SECONDS): number {
  return RIGHT + Math.round(FASTEST * (1 - Math.min(Math.max(ms, 0), seconds * 1000) / (seconds * 1000)));
}

export class Quizmaster {
  readonly id: string;
  private questions: BattleQuestion[];
  private hooks: Hooks;
  private scores = new Map<string, BattleScore>();
  private looks = new Map<string, BattleLook>();
  private picks = new Map<string, { choice: number; ms: number }>();
  private n = -1;
  private open = false;
  private over = false;
  private callOff: () => void = () => undefined;

  constructor(id: string, questions: BattleQuestion[], hooks: Hooks) {
    this.id = id;
    this.questions = questions;
    this.hooks = hooks;
  }

  get started() {
    return this.n >= 0;
  }
  get players(): BattlePlayer[] {
    return [...this.scores.values()].map(({ id, name }) => ({ id, name, ...(this.looks.has(id) ? { look: this.looks.get(id) } : {}) }));
  }

  // Joining is only before the first question.
  join(id: string, name: string, look?: BattleLook): boolean {
    if (this.started || this.over || this.scores.size >= 16) return false;
    this.scores.set(id, { id, name, score: 0, right: 0, gain: 0 });
    if (look) this.looks.set(id, look);
    this.hooks.tell('all', { k: 'lobby', id: this.id, players: this.players });
    return true;
  }

  leave(id: string) {
    if (!this.scores.delete(id) || this.over) return;
    if (!this.started) this.hooks.tell('all', { k: 'lobby', id: this.id, players: this.players });
    // Nobody left to play against.
    else if (this.scores.size < 2) this.finish();
    else if (this.open && this.everyonePicked()) this.reveal();
  }

  start(): boolean {
    if (this.started || this.over || this.scores.size < 2 || this.questions.length === 0) return false;
    this.ask(0);
    return true;
  }

  pick(who: string, n: number, choice: number, ms: number) {
    const q = this.questions[this.n];
    if (!this.open || n !== this.n || !this.scores.has(who) || this.picks.has(who) || !q || choice >= q.options.length) return;
    this.picks.set(who, { choice, ms });
    if (this.everyonePicked()) this.reveal();
    else this.hooks.tell('all', { k: 'picked', id: this.id, n, who: [...this.picks.keys()] });
  }

  // The quizmaster called it off, or left.
  cancel() {
    if (this.over) return;
    this.over = true;
    this.callOff();
    this.hooks.tell('all', { k: 'cancel', id: this.id });
  }

  private everyonePicked() {
    return [...this.scores.keys()].every((id) => this.picks.has(id));
  }

  private board(): BattleScore[] {
    return [...this.scores.values()].sort((a, b) => b.score - a.score || b.right - a.right || a.name.localeCompare(b.name));
  }

  // The last question is worth twice as much, so nobody is out of it until the end.
  private double(n: number) {
    return n === this.questions.length - 1;
  }

  private ask(n: number) {
    const q = this.questions[n];
    this.n = n;
    this.open = true;
    this.picks.clear();
    this.hooks.tell('all', { k: 'ask', id: this.id, n, of: this.questions.length, seconds: SECONDS, prompt: q.prompt, options: q.options, ...(this.double(n) ? { double: true } : {}) });
    this.callOff = this.hooks.after(SECONDS * 1000 + GRACE_MS, () => this.reveal());
  }

  private reveal() {
    if (!this.open || this.over) return;
    this.open = false;
    this.callOff();
    const { answer } = this.questions[this.n];
    for (const s of this.scores.values()) {
      const p = this.picks.get(s.id);
      const right = p?.choice === answer;
      s.gain = right ? points(p!.ms) * (this.double(this.n) ? 2 : 1) : 0;
      s.score += s.gain;
      if (right) s.right++;
    }
    this.hooks.tell('all', { k: 'reveal', id: this.id, n: this.n, answer, scores: this.board() });
    this.callOff = this.hooks.after(REVEAL_MS, () => (this.n + 1 < this.questions.length ? this.ask(this.n + 1) : this.finish()));
  }

  private finish() {
    if (this.over) return;
    this.over = true;
    this.callOff();
    this.hooks.tell('all', { k: 'end', id: this.id, scores: this.board() });
  }
}
