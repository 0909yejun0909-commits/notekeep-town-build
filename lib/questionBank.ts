import type { Card } from './flashcards';
import { PRESETS, WORLDS_VERSION, worldFile, type Preset } from './presets/worlds';
import type { House, WorldModel } from './types';

// The ready-made worlds' own questions (public/worlds/<id>/quiz.txt), written about the subject rather than
// pulled out of the notes. A line "# Unit" starts each house's, and each question is a line:
//   question | right answer | wrong | wrong | wrong

export type Bank = Map<string, Card[]>;

export function parseBank(text: string): Bank {
  const bank: Bank = new Map();
  let unit: Card[] = [];
  let name = '';
  for (const line of text.split('\n')) {
    if (line.startsWith('# ')) {
      name = line.slice(2).trim();
      bank.set(name, (unit = []));
      continue;
    }
    const [front, back, ...wrong] = line.split(' | ').map((s) => s.trim());
    if (!front || !back || wrong.length === 0) continue;
    unit.push({ id: `${name}#${unit.length}`, noteId: '', noteTitle: name, roomId: '', kind: 'pair', front, back, term: true, wrong });
  }
  return bank;
}

const number = (name: string) => name.match(/^Unit (\d+)\b/)?.[1];

// The ready-made world this is, if it's one: its name, and its units still standing. Someone's own folder that
// only shares the name isn't.
function presetOf(world: WorldModel): Preset | undefined {
  const region = world.regions[0];
  return PRESETS.find((p) => p.name === region?.name && region.houses.some((h) => h.name === 'References' || h.name === 'The Exam'));
}

const loaded = new Map<string, Promise<Bank | null>>();
export function bankOf(world: WorldModel): Promise<Bank | null> {
  const preset = presetOf(world);
  if (!preset) return Promise.resolve(null);
  let bank = loaded.get(preset.id);
  if (!bank) {
    bank = fetch(`${worldFile(preset, 'quiz.txt')}?v=${WORLDS_VERSION}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then(parseBank)
      .catch(() => {
        // Offline, say: asked for again next time.
        loaded.delete(preset.id);
        return null;
      });
    loaded.set(preset.id, bank);
  }
  return bank;
}

// A house's questions: its own unit's, or for the exam house every unit's. Null for a house that isn't one of
// the world's units, such as one the player built.
export function questionsIn(bank: Bank, house: House): Card[] | null {
  if (house.name === 'The Exam') return [...bank.values()].flat();
  const n = number(house.name);
  return bank.get(house.name) ?? (n ? [...bank].find(([unit]) => number(unit) === n)?.[1] : undefined) ?? null;
}

// The ones asked least so far come first, so a second quiz isn't the first again.
const asked = new Map<string, number>();
export const freshFirst = <T,>(items: T[], text: (item: T) => string): T[] => [...items].sort((a, b) => (asked.get(text(a)) ?? 0) - (asked.get(text(b)) ?? 0));
export const nowAsked = (texts: string[]) => texts.forEach((t) => asked.set(t, (asked.get(t) ?? 0) + 1));
