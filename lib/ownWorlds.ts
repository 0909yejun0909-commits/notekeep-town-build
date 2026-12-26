// The worlds a player has made for themselves, besides "Your town", which everyone has. Each is a
// town of its own, kept in the browser like that one, with its own notes, coins and looks
// (lib/vault/open.ts openOwnWorld). One is free; more cost coins, a little more each time.
//
// `first` is the name it was made with. Its streets are laid out from that, so renaming it changes
// what it's called and nothing else.

export type OwnWorld = { id: string; name: string; first: string; made: number };

// "Your town" among them, by this id.
export const HOME = 'home';
export const TOWN_NAME = 'Your town';
const HOME_NAME_KEY = 'notekeep:home-name';

// What a world's coins, looks and achievements are kept under.
export const townKey = (id: string) => (id === HOME ? 'notekeep:your-town' : `notekeep:my-world-${id}`);
// Every one of them, for paying with the coins in all of the player's worlds.
export const townKeys = () => [HOME, ...ownWorlds().map((w) => w.id)].map(townKey);

const KEY = 'notekeep:own-worlds';
export const MAX_WORLD_NAME = 24;
export const MAX_OWN_WORLDS = 20;
const FREE = 1;
const PRICE = 200;
const PRICE_STEP = 100;
const PRICE_CAP = 500;

const plain = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
const ID = /^[a-z0-9]{5}$/;

// What the next world costs a player who has made this many.
export function worldPrice(made: number): number {
  return made < FREE ? 0 : Math.min(PRICE_CAP, PRICE + (made - FREE) * PRICE_STEP);
}

export function ownWorlds(): OwnWorld[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((w) => ID.test(String(w?.id)) && typeof w?.name === 'string').map((w) => ({ id: w.id, name: w.name, first: typeof w.first === 'string' ? w.first : w.name, made: Number(w.made) || 0 })) : [];
  } catch {
    return [];
  }
}

export const cleanWorldName = (name: string) => name.replace(/\s+/g, ' ').trim().slice(0, MAX_WORLD_NAME);

// Why a world can't have this name, or null when it can.
export function worldNameProblem(name: string, taken: string[]): string | null {
  const clean = cleanWorldName(name);
  if (!clean) return 'Give your world a name first.';
  if (taken.some((t) => t.toLowerCase() === clean.toLowerCase())) return 'You already have a world called that.';
  return null;
}

// Puts a new world on the list; its town is made the first time it's opened. Null when it couldn't
// be written down, so nobody pays for a world that would be gone after a reload.
export function addOwnWorld(name: string, now = Date.now()): OwnWorld | null {
  const list = ownWorlds();
  if (list.length >= MAX_OWN_WORLDS) return null;
  let id = '';
  while (!id || list.some((w) => w.id === id)) id = [...crypto.getRandomValues(new Uint8Array(5))].map((b) => (b % 36).toString(36)).join('');
  const world = { id, name: cleanWorldName(name), first: cleanWorldName(name), made: now };
  try {
    localStorage.setItem(KEY, JSON.stringify([...list, world]));
    return world;
  } catch {
    return null;
  }
}

export function removeOwnWorld(id: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ownWorlds().filter((w) => w.id !== id)));
  } catch {
    // Storage unavailable: there was no list.
  }
}

// What the player calls "Your town".
export function homeName(): string {
  try {
    return cleanWorldName(localStorage.getItem(HOME_NAME_KEY) ?? '') || TOWN_NAME;
  } catch {
    return TOWN_NAME;
  }
}

export function renameOwnWorld(id: string, name: string) {
  const clean = cleanWorldName(name);
  if (!clean) return;
  try {
    if (id === HOME) localStorage.setItem(HOME_NAME_KEY, clean);
    else localStorage.setItem(KEY, JSON.stringify(ownWorlds().map((w) => (w.id === id ? { ...w, name: clean } : w))));
  } catch {
    // Storage unavailable: it keeps the name it had.
  }
}

// The world of the player's own that's open now: HOME, another one's id, or null anywhere else.
let open: string | null = null;
export const openedOwnWorld = () => open;
export function setOpenedOwnWorld(id: string | null) {
  open = id;
}

// What to call the town that's open: the player's name for it, or `name` when it isn't theirs.
export function openedName(name: string): string {
  if (open === null) return name;
  return open === HOME ? homeName() : (ownWorlds().find((w) => w.id === open)?.name ?? name);
}

// The code that leads to a world of one's own from the travel menu. It means nothing to anyone else:
// friends visit with the world's own code (lib/multiplayer/worldCode.ts).
export const ownWorldCode = (w: OwnWorld) => `MY-${w.id.toUpperCase()}`;
export const ownWorldByCode = (code: string): OwnWorld | undefined => ownWorlds().find((w) => plain(ownWorldCode(w)) === plain(code));
