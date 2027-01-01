import type { Card } from './flashcards';
import type { NpcPage } from './npcHelp';
import { freshFirst, nowAsked } from './questionBank';
import { shuffle } from './quiz';
import { LEVELS, levelOf, type LevelId } from './rivals';

// The townspeople of an AP town quiz you: a question from the world's bank, or, made from notes, a meaning read
// out for you to say what it is.

export const QUIZ_ME = 5;
const PASS = 4;
// With this many proper terms in the notes, only those are asked about.
const ENOUGH = 12;
const LONGEST = 220; // of a meaning, read in a text box

// `from`: the note it came out of, when it came out of one.
export type TermQuestion = { line: string; choices: string[]; answer: number; from?: string };

export function termQuestions(cards: Card[], choices: number, n = QUIZ_ME, rng: () => number = Math.random): TermQuestion[] {
  const bank = cards.filter((c) => c.wrong);
  if (bank.length >= n) {
    const picked = freshFirst(shuffle(bank, rng), (c) => c.front).slice(0, n);
    nowAsked(picked.map((c) => c.front));
    return picked.map((c) => {
      const all = shuffle([c.back, ...shuffle(c.wrong!, rng).slice(0, choices - 1)], rng);
      return { line: c.front, choices: all, answer: all.indexOf(c.back) };
    });
  }
  const named = cards.filter((c) => c.kind === 'pair' && c.term);
  const terms = named.length >= ENOUGH ? named : cards.filter((c) => c.kind === 'pair' && !c.loose);
  const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
  const fair = terms.filter((c) => c.back.length <= LONGEST && !c.back.toLowerCase().includes(c.front.toLowerCase()));
  return shuffle(fair, rng).slice(0, n).flatMap((c) => {
    // Other terms from the same house first: they're the ones worth telling apart.
    const others = shuffle(terms.filter((o) => !same(o.front, c.front) && !same(o.back, c.back)), rng)
      .sort((a, b) => Number(houseOf(b) === houseOf(c)) - Number(houseOf(a) === houseOf(c)))
      .map((o) => o.front);
    const wrong = [...new Set(others)].slice(0, choices - 1);
    if (wrong.length === 0) return [];
    const all = shuffle([c.front, ...wrong], rng);
    return [{ line: `What is this? ${c.back}`, choices: all, answer: all.indexOf(c.front), from: c.noteTitle }];
  });
}
const houseOf = (c: Card) => c.noteId.slice(0, c.noteId.lastIndexOf('/'));

export type CourseTalk = {
  greeting: string;
  // Key terms from the town's notes; empty if there are none to read.
  cards: () => Promise<Card[]>;
  level: () => LevelId;
  setLevel: (id: LevelId) => void;
  battle: () => void;
  // Most of them right: coins for studying, once a day.
  passed: () => number;
};

export function courseConversation(talk: CourseTalk, say: (page: NpcPage) => void, end: () => void): NpcPage {
  let cards: Card[] | null = null;
  let over = false;
  const bye = () => {
    over = true;
    end();
  };
  const menu = (line: string): NpcPage => ({
    line,
    options: [
      { label: 'Quiz me', pick: () => void quiz() },
      { label: 'Quiz battle', pick: () => { bye(); talk.battle(); } },
      { label: `Change skill (now ${levelOf(talk.level()).label})`, pick: skill },
      { label: 'Bye', pick: bye },
    ],
  });
  const skill = () => say({
    line: 'How good should I be? It sets how many choices you get in a quiz, and how well I play in a battle.',
    options: LEVELS.map((l) => ({
      label: `${l.label}: ${l.about}`,
      pick: () => {
        talk.setLevel(l.id);
        say(menu(`${l.label} it is. What'll it be?`));
      },
    })),
  });
  const quiz = async () => {
    if (!cards) {
      let left = false;
      say({ line: 'Let me think of some good ones...', wait: true, left: () => (left = true) });
      cards = await talk.cards().catch(() => []);
      if (left || over) return;
    }
    const questions = termQuestions(cards, levelOf(talk.level()).choices);
    if (questions.length < QUIZ_ME) {
      cards = null;
      return say({ line: "I can't find enough in the notes here to ask you about.", next: () => say(menu('Anything else?')) });
    }
    ask(questions, 0, 0);
  };
  const ask = (questions: TermQuestion[], i: number, right: number) => {
    if (i === questions.length) {
      const coins = right >= PASS ? talk.passed() : 0;
      const verdict = right === questions.length ? 'Perfect!' : right >= PASS ? 'Nicely done!' : right >= 2 ? 'Not bad. One more read and you have it.' : 'Worth another look at those notes.';
      return say({ line: `${right} out of ${questions.length}. ${verdict}${coins > 0 ? ` That's your studying for today: +${coins} coins!` : ''}`, next: () => say(menu('Another round?')) });
    }
    const q = questions[i];
    say({
      line: `${i + 1} of ${questions.length}. ${q.line}`,
      options: q.choices.map((choice, k) => ({
        label: choice,
        pick: () => say({
          line: k === q.answer ? (q.from ? `Right! That's from "${q.from}".` : 'Right!') : (q.from ? `Not quite, it's ${q.choices[q.answer]}. Look in "${q.from}".` : `Not quite. The answer: ${q.choices[q.answer]}`),
          next: () => ask(questions, i + 1, right + (k === q.answer ? 1 : 0)),
        }),
      })),
    });
  };
  return menu(talk.greeting);
}

const GREETINGS: Record<string, string[]> = {
  farmer_bob: ["I plow through these notes every morning. Think you know them better than me?", 'Quiet day on the farm. Fancy a few questions?'],
  bartender_katy: ['I quiz everyone who walks in. Ready?', "Slow night, sharp mind. Let's see what you remember."],
};
export const courseGreeting = (npcId: string, rng: () => number = Math.random) => {
  const all = GREETINGS[npcId] ?? GREETINGS.farmer_bob;
  return all[Math.min(all.length - 1, Math.floor(rng() * all.length))];
};
