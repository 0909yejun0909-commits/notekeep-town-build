// The townspeople as quiz rivals: how good each one is, and what they'd answer.

export const LEVELS = [
  { id: 'easy', label: 'Easy', about: 'gets about half right, and takes a while', right: 0.45, ms: [9000, 16000], choices: 2, coins: 3 },
  { id: 'medium', label: 'Medium', about: 'knows most of it', right: 0.65, ms: [6000, 12000], choices: 3, coins: 5 },
  { id: 'hard', label: 'Hard', about: 'rarely slips, and answers quickly', right: 0.82, ms: [4000, 8500], choices: 4, coins: 8 },
  { id: 'expert', label: 'Expert', about: 'almost never wrong, and very fast', right: 0.95, ms: [2500, 5500], choices: 5, coins: 10 },
] as const;
export type Level = (typeof LEVELS)[number];
export type LevelId = Level['id'];
export const levelOf = (id: LevelId): Level => LEVELS.find((l) => l.id === id)!;

export const RIVALS: Record<string, { name: string; care: number; pace: number }> = {
  // Bob takes his time and gets more right for it; Katy is quicker and slips more.
  farmer_bob: { name: 'Farmer Bob', care: 0.04, pace: 1.12 },
  bartender_katy: { name: 'Katy', care: -0.04, pace: 0.85 },
};

// What a rival answers, and how long after the question.
export function rivalAnswer(rival: string, level: LevelId, q: { options: string[]; answer: number }, rng: () => number = Math.random): { choice: number; ms: number } {
  const l = levelOf(level);
  const who = RIVALS[rival] ?? { care: 0, pace: 1 };
  const ms = Math.round((l.ms[0] + rng() * (l.ms[1] - l.ms[0])) * who.pace);
  if (rng() < Math.min(0.98, l.right + who.care)) return { choice: q.answer, ms };
  const wrong = q.options.map((_, i) => i).filter((i) => i !== q.answer);
  return { choice: wrong[Math.min(wrong.length - 1, Math.floor(rng() * wrong.length))], ms };
}

const KEY = 'notekeep-town:npc-level';
export function rivalLevel(): LevelId {
  try {
    const saved = localStorage.getItem(KEY);
    return LEVELS.find((l) => l.id === saved)?.id ?? 'medium';
  } catch {
    return 'medium';
  }
}
export function setRivalLevel(id: LevelId) {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // Storage unavailable: it's Medium again next time.
  }
}
