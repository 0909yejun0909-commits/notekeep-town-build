// The player's own changes to the town outside: decorations they placed, ground they painted
// and land they bought. The town itself is generated from the vault every time it loads
// (game/scenes/OverworldScene.ts); these are laid over it, keyed by world tile, and saved per
// vault like the house exteriors (lib/exteriorStore.ts).

export type TownPropId = 'fountain' | 'bench' | 'lamp' | 'well' | 'barrel' | 'pot' | 'bush' | 'rock' | 'flowers';
export type GroundPaint = 'path' | 'tall' | 'water' | 'grass';

export type TownProp = { item: TownPropId; gx: number; gy: number };

// What a click does in build mode.
export type TownTool =
  | { kind: 'prop'; item: TownPropId }
  | { kind: 'ground'; paint: GroundPaint }
  | { kind: 'cut' } // the axe: trees
  | { kind: 'remove' } // picking up decorations
  | { kind: 'clear' }; // anything at all

export type StoredHouse = { id: string; name: string; notes: number };

export type TownEdits = {
  // Anchor tiles ("x,y") of trees cut down with the axe.
  cut: string[];
  // Plots of land bought, by plot ("i,j": PLOT-tile squares counted from the town's corner).
  plots: string[];
  // Where houses stand, by house id: the world tile of each one's top-left corner. Set for
  // every house once the player places one, so a new house never shuffles the others.
  houses: Record<string, [number, number]>;
  // Painted tiles; 'grass' undoes a path (generated or painted), tall grass or water.
  ground: Record<string, GroundPaint>;
  props: TownProp[];
  // Decorations picked back up: placed again for free.
  bag: Partial<Record<TownPropId, number>>;
  // The town's own scenery taken away (lamps, barrels, benches, the fountain...), by its first tile.
  cleared: string[];
  // Tiles of the square's stone taken up.
  unpaved: string[];
  // The square's top-left tile, once anything there or any house is taken away: it's otherwise laid out in the
  // middle of the houses, and would move.
  square?: [number, number];
  // Houses put away: out of the town and everywhere else, their notes untouched (lib/storedHouses.ts).
  stored: StoredHouse[];
  // The town's size in plots when a house last changed shape: it never gets smaller than this, or a house
  // near its edge would end up out under the clouds.
  size?: [number, number];
  // Tile positions count the band of plots around the town (older saves get moved on load).
  v: 2;
};

export type TownPropSpec = {
  id: TownPropId;
  name: string;
  price: number;
  w: number; // footprint in tiles
  h: number;
  blocks: boolean; // whether you can walk through it
  art: { key: string; frame: number }; // the texture the town draws it with, for thumbnails
};

export const TOWN_PROPS: TownPropSpec[] = [
  { id: 'flowers', name: 'Flowers', price: 5, w: 1, h: 1, blocks: false, art: { key: 'flower-anim-1', frame: 0 } },
  { id: 'rock', name: 'Rock', price: 5, w: 1, h: 1, blocks: true, art: { key: 'decor', frame: 45 } },
  { id: 'bush', name: 'Bush', price: 8, w: 1, h: 1, blocks: true, art: { key: 'decor', frame: 50 } },
  { id: 'pot', name: 'Flower pot', price: 10, w: 1, h: 1, blocks: true, art: { key: 'flowers', frame: 5 } },
  { id: 'barrel', name: 'Barrel', price: 10, w: 1, h: 1, blocks: true, art: { key: 'barrels', frame: 7 } },
  { id: 'lamp', name: 'Lamppost', price: 25, w: 1, h: 1, blocks: true, art: { key: 'lamp-posts', frame: 0 } },
  { id: 'bench', name: 'Bench', price: 30, w: 2, h: 1, blocks: true, art: { key: 'benches', frame: 1 } },
  { id: 'well', name: 'Well', price: 80, w: 2, h: 2, blocks: true, art: { key: 'well', frame: 0 } },
  { id: 'fountain', name: 'Fountain', price: 150, w: 2, h: 2, blocks: true, art: { key: 'fountain', frame: 0 } },
];
export const TOWN_PROP_BY_ID = Object.fromEntries(TOWN_PROPS.map((p) => [p.id, p])) as Record<TownPropId, TownPropSpec>;

export type GroundSpec = { id: GroundPaint; name: string; price: number };

// Per tile changed. Painting grass back costs nothing.
export const GROUND_KINDS: GroundSpec[] = [
  { id: 'path', name: 'Path', price: 1 },
  { id: 'tall', name: 'Tall grass', price: 1 },
  { id: 'water', name: 'Water', price: 2 },
  { id: 'grass', name: 'Grass', price: 0 },
];
export const GROUND_PRICE = Object.fromEntries(GROUND_KINDS.map((k) => [k.id, k.price])) as Record<GroundPaint, number>;

// Around the town is a band of locked land, PLOT_RINGS square plots deep, each PLOT tiles a
// side; buying one opens it to walk and build on.
export const PLOT = 8;
export const PLOT_RINGS = 2;
export const PLOT_MARGIN = PLOT * PLOT_RINGS;
export const PLOT_PRICE = 15;

// Ground is painted 2x2 tiles at a time: paths are drawn with the same edge tiles as the
// town's roads, which need at least two tiles across to look right.
export const BRUSH = 2;

export const emptyTownEdits = (): TownEdits => ({ cut: [], plots: [], houses: {}, ground: {}, props: [], bag: {}, cleared: [], unpaved: [], stored: [], v: 2 });

const PAINTS = new Set<string>(GROUND_KINDS.map((k) => k.id));
const TILE_KEY = /^-?\d+,-?\d+$/;

// Anything malformed is dropped piece by piece, so one bad entry never loses the rest.
export function parseTownEdits(raw: unknown): TownEdits {
  const out = emptyTownEdits();
  if (typeof raw !== 'object' || raw === null) return out;
  const r = raw as Record<string, unknown>;
  if (Array.isArray(r.cut)) out.cut = r.cut.filter((k): k is string => typeof k === 'string' && TILE_KEY.test(k));
  if (Array.isArray(r.plots)) out.plots = r.plots.filter((k): k is string => typeof k === 'string' && TILE_KEY.test(k));
  const tiles = (v: unknown) => (Array.isArray(v) ? v.filter((k): k is string => typeof k === 'string' && TILE_KEY.test(k)) : []);
  out.cleared = tiles(r.cleared);
  out.unpaved = tiles(r.unpaved);
  if (Array.isArray(r.square) && r.square.length === 2 && r.square.every((n) => Number.isInteger(n))) out.square = [r.square[0], r.square[1]];
  if (Array.isArray(r.stored)) {
    out.stored = r.stored
      .filter((h): h is StoredHouse => typeof h?.id === 'string' && typeof h.name === 'string' && Number.isInteger(h.notes))
      .map(({ id, name, notes }) => ({ id, name, notes }));
  }
  if (typeof r.houses === 'object' && r.houses !== null) {
    for (const [id, at] of Object.entries(r.houses)) {
      if (Array.isArray(at) && at.length === 2 && at.every((n) => Number.isInteger(n))) out.houses[id] = [at[0], at[1]];
    }
  }
  if (typeof r.ground === 'object' && r.ground !== null) {
    for (const [k, v] of Object.entries(r.ground)) if (TILE_KEY.test(k) && typeof v === 'string' && PAINTS.has(v)) out.ground[k] = v as GroundPaint;
  }
  if (Array.isArray(r.props)) {
    out.props = r.props.filter(
      (p): p is TownProp =>
        typeof p === 'object' && p !== null && (p as TownProp).item in TOWN_PROP_BY_ID &&
        Number.isInteger((p as TownProp).gx) && Number.isInteger((p as TownProp).gy),
    ).map(({ item, gx, gy }) => ({ item, gx, gy }));
  }
  if (typeof r.bag === 'object' && r.bag !== null) {
    for (const [k, v] of Object.entries(r.bag)) {
      if (k in TOWN_PROP_BY_ID && Number.isInteger(v) && (v as number) > 0) out.bag[k as TownPropId] = v as number;
    }
  }
  if (Array.isArray(r.size) && r.size.length === 2 && r.size.every((n) => Number.isInteger(n) && (n as number) > 0 && (n as number) < 200)) out.size = [r.size[0], r.size[1]];
  // Saved before the band of plots pushed the whole town PLOT_MARGIN tiles in: move it too.
  return r.v === 2 ? out : shifted(out, PLOT_MARGIN);
}

function shifted(e: TownEdits, d: number): TownEdits {
  const move = (k: string) => {
    const [x, y] = k.split(',').map(Number);
    return `${x + d},${y + d}`;
  };
  return {
    ...e,
    cut: e.cut.map(move),
    ground: Object.fromEntries(Object.entries(e.ground).map(([k, v]) => [move(k), v])),
    props: e.props.map((p) => ({ ...p, gx: p.gx + d, gy: p.gy + d })),
  };
}

const storageKey = (fingerprint: string) => `town:${fingerprint}`;

export function loadTownEdits(fingerprint: string): TownEdits {
  try {
    const raw = localStorage.getItem(storageKey(fingerprint));
    return raw ? parseTownEdits(JSON.parse(raw)) : emptyTownEdits();
  } catch {
    return emptyTownEdits();
  }
}

export function forgetTownEdits(fingerprint: string): void {
  try {
    localStorage.removeItem(storageKey(fingerprint));
  } catch {
    // Storage unavailable: nothing was kept.
  }
}

// A ready-made world whose town still has to be laid out and decorated, which takes the drawn
// town (game/decorate.ts): done the first time it's shown.
const undecoratedKey = (fingerprint: string) => `undecorated:${fingerprint}`;

export function markUndecorated(fingerprint: string): void {
  try {
    localStorage.setItem(undecoratedKey(fingerprint), '1');
  } catch {
    // Storage unavailable: the town is a plain one.
  }
}

export function takeUndecorated(fingerprint: string): boolean {
  try {
    const marked = localStorage.getItem(undecoratedKey(fingerprint)) === '1';
    if (marked) localStorage.removeItem(undecoratedKey(fingerprint));
    return marked;
  } catch {
    return false;
  }
}

export function saveTownEdits(fingerprint: string, edits: TownEdits): void {
  try {
    localStorage.setItem(storageKey(fingerprint), JSON.stringify(edits));
  } catch {
    // Storage full or unavailable: the edits last until the town reloads.
  }
}
