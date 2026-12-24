import { HOUSE_FOOTPRINT } from '@/lib/houseCatalog';
import { PLOT, type TownEdits, type TownProp, type TownPropId } from '@/lib/townEdits';
import type { WorldModel } from '@/lib/types';
import { buildable, propCells } from '@/game/townEdits';
import { inBounds, key, nearHouse, type WorldGrid } from '@/game/worldGrid';

// Lays out and decorates a ready-made world (lib/presets) the first time it's shown. What comes
// out are ordinary village edits: houses pinned in place, land owned and decorations put down,
// all of which the player can move, pick up or build on afterwards.

// The first ring of plots round the town, owned from the start.
export function ownedRing(cols: number, rows: number): string[] {
  const out: string[] = [];
  for (let j = -1; j <= rows; j++) for (let i = -1; i <= cols; i++) if (i < 0 || j < 0 || i === cols || j === rows) out.push(`${i},${j}`);
  return out;
}

type Cell = { x: number; y: number; w: number; h: number };
const GAP_X = 4;
const GAP_Y = 5;

// Each region's houses in centred rows, with room for a front garden under every one and the
// widest ones spread between the rows. `cells` is each region's share of the town.
export function arrangeHouses(world: WorldModel, cells: Cell[]): TownEdits['houses'] {
  const out: TownEdits['houses'] = {};
  world.regions.forEach((region, r) => {
    const cell = cells[r];
    const size = (v: number) => HOUSE_FOOTPRINT[v] ?? HOUSE_FOOTPRINT[0];
    const byWidth = [...region.houses].sort((a, b) => size(b.variant)[0] - size(a.variant)[0]);
    let best: (typeof byWidth)[] = [byWidth];
    // About as many rows as houses in a row, so a region fills its land instead of lining a road.
    for (let rows = Math.max(1, Math.round(Math.sqrt(byWidth.length))); rows <= byWidth.length; rows++) {
      // Widest first, each into the row with the most room left.
      const packed = Array.from({ length: rows }, () => [] as typeof byWidth);
      const width = (row: typeof byWidth) => row.reduce((s, h) => s + size(h.variant)[0] + GAP_X, -GAP_X);
      for (const h of byWidth) packed.reduce((a, b) => (width(b) < width(a) ? b : a)).push(h);
      best = packed;
      if (packed.every((row) => width(row) <= cell.w)) break;
    }
    const heights = best.map((row) => Math.max(...row.map((h) => size(h.variant)[1])));
    const need = heights.reduce((a, b) => a + b, 0);
    const gap = best.length > 1 ? Math.max(3, Math.min(GAP_Y + 4, Math.floor((cell.h - need) / best.length))) : GAP_Y;
    let y = cell.y + Math.max(0, Math.floor((cell.h - need - gap * (best.length - 1)) / 2) - 1);
    best.forEach((row, n) => {
      // The widest stands in the middle of its row, not always first.
      const order = row.length > 2 ? [row[1], row[0], ...row.slice(2)] : n % 2 ? [...row].reverse() : row;
      const total = order.reduce((s, h) => s + size(h.variant)[0], 0);
      const space = Math.max(3, Math.min(9, Math.floor((cell.w - total) / (order.length + 1))));
      // Rows lean to either side in turn, so they don't stack up in columns.
      const spare = cell.w - total - space * (order.length - 1);
      let x = cell.x + Math.max(0, Math.floor(best.length === 1 ? spare / 2 : spare * (n % 2 ? 0.7 : 0.3)));
      for (const h of order) {
        const [w, hh] = size(h.variant);
        out[h.id] = [x, y + heights[n] - hh];
        x += w + space;
      }
      y += heights[n] + gap;
    });
  });
  return out;
}

// A seeded 0..1 sequence, so a world is always decorated the same way.
function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0;
    return s / 0x100000000;
  };
}

// Front gardens: what goes on the row under a house, from the door outward, either side.
const GARDENS: TownPropId[][] = [
  ['lamp', 'flowers', 'flowers', 'bush', 'flowers', 'flowers'],
  ['pot', 'flowers', 'pot', 'flowers', 'pot', 'flowers'],
  ['lamp', 'bush', 'bush', 'pot', 'bush', 'bush'],
  ['pot', 'barrel', 'barrel', 'flowers', 'rock', 'flowers'],
  ['lamp', 'flowers', 'rock', 'flowers', 'bush', 'flowers'],
];

// Little parks for open ground, drawn from above. F fountain, W well and B bench by their
// top-left tile, L lamp, P pot, f flowers, b bush, r rock, a barrel.
const PARKS = [
  ['L.ffff.L', '...B....', 'P......P', 'f..F...f', 'f......f', 'P..B...P', 'L.ffff.L'],
  ['bfffffb', 'f.....f', 'f..W..L', 'f.....f', 'bfB.ffb'],
  ['ffffff', 'fPffPf', 'ffffff', 'fPffPf', 'ffffff'],
  ['bbLbb', 'fB..f', 'f...f', 'fB..f', 'rf.fr'],
  ['raar', 'afLa', 'f..f', 'bB.b'],
];
const LETTERS: Record<string, TownPropId> = {
  F: 'fountain', W: 'well', B: 'bench', L: 'lamp', P: 'pot', f: 'flowers', b: 'bush', r: 'rock', a: 'barrel',
};

export function decorateTown(g: WorldGrid, town: TownEdits) {
  const rand = seeded(g.seed);
  const taken = new Set<string>();
  const inTown = (x: number, y: number) => inBounds(g, x, y) && ((x >= g.border && y >= g.border && x < g.w - g.border && y < g.h - g.border) || g.open.has(key(x, y)));
  const free = (x: number, y: number) => {
    const k = key(x, y);
    return inTown(x, y) && buildable(g, k) && !g.road.has(k) && !g.used.has(k) && !taken.has(k);
  };
  const put = (item: TownPropId, gx: number, gy: number): boolean => {
    const prop: TownProp = { item, gx, gy };
    const cells = propCells(prop);
    if (!cells.every((k) => free(...(k.split(',').map(Number) as [number, number])))) return false;
    cells.forEach((k) => taken.add(k));
    town.props.push(prop);
    return true;
  };

  // Front gardens, the same both sides of the door, and a hedge down each side wall.
  g.houses.forEach((h, n) => {
    const garden = GARDENS[(n + g.seed) % GARDENS.length];
    const row = h.gy + h.h;
    for (let d = 2; d <= h.w; d++) {
      for (const x of [h.entryGx - d, h.entryGx + d]) if (x >= h.gx && x < h.gx + h.w) put(garden[(d - 2) % garden.length], x, row);
    }
    for (const x of [h.gx - 1, h.gx + h.w]) {
      for (let y = h.gy + 3; y < h.gy + h.h; y += 1) put((y + n) % 3 === 0 ? 'bush' : 'flowers', x, y);
    }
  });

  // Lamps along the roads, and a bench now and then.
  const lamps: [number, number][] = town.props.filter((p) => p.item === 'lamp').map((p) => [p.gx, p.gy]);
  const benches: [number, number][] = [];
  const far = (list: [number, number][], x: number, y: number, d: number) => list.every(([a, b]) => Math.hypot(a - x, b - y) >= d);
  for (const k of [...g.road].sort()) {
    const [x, y] = k.split(',').map(Number);
    if (g.plaza.has(k)) continue;
    for (const [dx, dy] of [[-1, 0], [0, -1], [1, 0]] as const) {
      const [px, py] = [x + dx, y + dy];
      if (nearHouse(g, px, py, 1, 1, 2)) continue;
      if (dy === -1 && far(benches, px, py, 13) && far(lamps, px, py, 3) && put('bench', px, py)) benches.push([px, py]);
      else if (far(lamps, px, py, 8) && put('lamp', px, py)) lamps.push([px, py]);
    }
  }

  // Parks in the open ground, big ones first, then small ones in what's left.
  const spots: [number, number][] = [];
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) spots.push([x, y]);
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [spots[i], spots[j]] = [spots[j], spots[i]];
  }
  const parks: [number, number][] = [];
  const most = [Math.max(1, Math.ceil(g.areas.length / 2)), g.areas.length, g.areas.length, g.areas.length, g.areas.length];
  PARKS.forEach((plan, n) => {
    let left = most[n];
    const [w, h] = [plan[0].length, plan.length];
    for (const [x, y] of spots) {
      if (left === 0) break;
      if (!parks.every(([a, b]) => Math.hypot(a - x, b - y) >= 11)) continue;
      let clear = true;
      for (let dy = -1; dy <= h && clear; dy++) for (let dx = -1; dx <= w && clear; dx++) clear = free(x + dx, y + dy);
      if (!clear) continue;
      plan.forEach((line, dy) => [...line].forEach((c, dx) => LETTERS[c] && put(LETTERS[c], x + dx, y + dy)));
      parks.push([x, y]);
      left--;
    }
  });

  // Patches of long grass to walk through.
  let patches = g.areas.length * 3;
  for (const [x, y] of spots) {
    if (patches === 0) break;
    const [w, h] = [3 + Math.floor(rand() * 3), 2 + Math.floor(rand() * 2)];
    let clear = true;
    for (let dy = 0; dy < h && clear; dy++) for (let dx = 0; dx < w && clear; dx++) clear = free(x + dx, y + dy);
    if (!clear) continue;
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        // Corners left off, so it isn't a box.
        if ((dx === 0 || dx === w - 1) && (dy === 0 || dy === h - 1) && rand() < 0.6) continue;
        town.ground[key(x + dx, y + dy)] = 'tall';
        taken.add(key(x + dx, y + dy));
      }
    }
    patches--;
  }
}

// The part of the town each region's houses may stand in: its own cell, stretched into the
// owned ring where the cell is at the town's edge.
export function regionCells(count: number, cols: number, cellW: number, cellH: number, inset: number, plotCols: number, plotRows: number): Cell[] {
  const rows = Math.ceil(count / cols);
  const reach = PLOT - 3;
  return Array.from({ length: count }, (_, n) => {
    const [i, j] = [n % cols, Math.floor(n / cols)];
    const x0 = i === 0 ? inset - reach : inset + i * cellW + 2;
    const y0 = j === 0 ? inset - reach : inset + j * cellH + 2;
    const x1 = i === cols - 1 ? inset + plotCols * PLOT + reach : inset + (i + 1) * cellW - 2;
    const y1 = j === rows - 1 ? inset + plotRows * PLOT + reach - 3 : inset + (j + 1) * cellH - 2;
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  });
}
