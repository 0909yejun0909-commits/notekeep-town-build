import type { Pixels } from './png.mts';

// Pointed wizard hats from Kenmi's Farmer hat, whose sheet already sits on the player's head in every frame:
// the straw recoloured (its three yellows become light, mid and dark), with a cone drawn up from each frame's
// brim in the sheet's own outline colour.

const CELL = 64;
type Rgb = [number, number, number];
const OUTLINE: Rgb = [14, 7, 27];
const STRAW: Rgb[] = [[254, 231, 97], [255, 200, 37], [255, 162, 20]];
export const HATS: Record<string, Rgb[]> = {
  purple: [[176, 140, 230], [130, 92, 196], [92, 58, 150]],
  blue: [[130, 190, 240], [70, 130, 210], [40, 86, 160]],
  black: [[110, 110, 134], [66, 66, 88], [40, 40, 58]],
  red: [[240, 134, 122], [205, 72, 72], [150, 40, 52]],
};
// Half the cone's width, from its base to its tip. The base is as wide as the hat's crown, so it grows straight
// out of the brim; the tip leans over.
const HALF_WIDTHS = [3, 3, 3, 2, 2, 2, 1, 1];
const lean = (k: number) => (k < 4 ? 0 : k < 6 ? 1 : 2);

export function wizardHat(src: Pixels, colors: Rgb[]): Pixels {
  const out: Pixels = { ...src, data: src.data.slice() };
  const at = (x: number, y: number) => (y * src.width + x) * 4;
  const set = (x: number, y: number, c: Rgb) => out.data.set([...c, 255], at(x, y));
  for (let oy = 0; oy + CELL <= src.height; oy += CELL) for (let ox = 0; ox + CELL <= src.width; ox += CELL) {
    const solid = (x: number, y: number) => out.data[at(ox + x, oy + y) + 3] > 0;
    let brow = -1;
    for (let y = 0; y < CELL; y++) for (let x = 0; x < CELL; x++) {
      if (!solid(x, y)) continue;
      if (brow < 0) brow = y;
      const i = at(ox + x, oy + y);
      const shade = out.data[i + 3] === 255 ? STRAW.findIndex((s) => s.every((v, k) => v === out.data[i + k])) : -1;
      if (shade >= 0) set(ox + x, oy + y, colors[shade]);
    }
    if (brow < 0) continue;
    const top = Array.from({ length: CELL }, (_, x) => x).filter((x) => solid(x, brow));
    const [from, to] = [top[0], top[top.length - 1]];
    const middle = (from + to) >> 1;
    // The straw crown is its top outline row and the row under it: the cone takes the place of both.
    for (const y of [brow, brow + 1]) for (let x = Math.max(0, from - 1); x <= Math.min(CELL - 1, to + 1); x++) out.data.set([0, 0, 0, 0], at(ox + x, oy + y));
    const rows = HALF_WIDTHS.map((half, k) => ({ y: brow + 1 - k, lo: middle - half + lean(k), hi: middle + half + lean(k) })).filter((r) => r.y >= 1);
    const inCone = (x: number, y: number) => rows.some((r) => r.y === y && x >= r.lo && x <= r.hi);
    for (const { y, lo, hi } of rows) for (let x = lo; x <= hi; x++) {
      const third = (hi - lo + 1) / 3;
      if (x >= 0 && x < CELL) set(ox + x, oy + y, colors[x < lo + third ? 0 : x > hi - third ? 2 : 1]);
    }
    for (const { y, lo, hi } of rows) for (let x = lo; x <= hi; x++) {
      for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1]]) {
        if (!inCone(nx, ny) && nx >= 0 && nx < CELL && ny >= 0 && !solid(nx, ny)) set(ox + nx, oy + ny, OUTLINE);
      }
    }
  }
  return out;
}
