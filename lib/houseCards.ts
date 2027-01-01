import type { House, VaultHandle, WorldModel } from './types';
import { extractCards, type Card } from './flashcards';
import { bankOf, questionsIn } from './questionBank';
import { shuffle } from './quiz';
import { REFERENCES } from './vault/parse';
import { getSession } from './multiplayer/session';

export function findHouse(world: WorldModel, houseId: string): House | undefined {
  for (const region of world.regions) {
    const house = region.houses.find((h) => h.id === houseId);
    if (house) return house;
  }
  return undefined;
}

// In a ready-made world, the questions written for that house, and any cards the player has typed into its notes
// themselves. Anywhere else, cards made from the notes.
// Read fresh every time a desk, computer or console opens, so an edit made a minute ago counts.
export async function loadHouseCards(vault: VaultHandle, houseId: string): Promise<{ house: House; cards: Card[] } | null> {
  const house = findHouse(vault.world, houseId);
  if (!house) return null;
  const bank = await bankOf(vault.world);
  const written = bank && questionsIn(bank, house);
  const notes = house.rooms.flatMap((room) => room.notes.map((note) => ({ note, roomId: room.id })));
  const texts = await Promise.all(notes.map(({ note }) => vault.readNote(note.id).catch(() => '')));
  const seen = new Set<string>();
  const cards: Card[] = [];
  notes.forEach(({ note, roomId }, i) => {
    for (const card of extractCards({ id: note.id, title: note.title, roomId }, texts[i])) {
      if (written && !card.typed) continue;
      const key = card.front.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      cards.push(card);
    }
  });
  return { house, cards: written ? [...written, ...cards] : cards };
}

// Cards from one house, or (MIX) from the whole town. Reading someone else's town, whose owner has to send each
// note, it's a few houses: the exam house, where a course's key terms are, and others at random.
export const MIX = '';
const VISITOR_HOUSES = 4;
const EXAM = /\/The Exam(\/|$)/;
// Pages about the test itself: nothing in them is a term to learn.
const ABOUT_THE_TEST = /^(how |what loses|mistakes|experiments and graphs|the lab question)/i;
export async function loadCards(vault: VaultHandle, houseId: string): Promise<Card[]> {
  const bank = houseId === MIX ? await bankOf(vault.world) : null;
  if (bank) return [...bank.values()].flat();
  const houses = vault.world.regions.flatMap((r) => r.houses);
  const mixed = shuffle(houses.filter((h) => h.name !== REFERENCES)).sort((a, b) => Number(EXAM.test(b.id)) - Number(EXAM.test(a.id))).slice(0, getSession().role === 'guest' ? VISITOR_HOUSES : undefined);
  const from = houseId === MIX ? mixed.map((h) => h.id) : [houseId];
  const cards: Card[] = [];
  // One house at a time: a visitor's notes come from the host, who can only send so many at once.
  for (const id of from) cards.push(...((await loadHouseCards(vault, id))?.cards ?? []));
  return houseId === MIX ? cards.filter((c) => !(EXAM.test(c.noteId) && ABOUT_THE_TEST.test(c.noteTitle))) : cards;
}
