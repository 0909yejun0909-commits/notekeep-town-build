import type Phaser from 'phaser';
import { TILE } from '@/game/worldGrid';

// Collision read off the art itself. A sprite's frame is a rectangle, but the drawing inside
// it often isn't: a roof's top corners, a pot nudged up onto a wall, a pebble in the middle of
// a 16x16 cell. Blocking the whole rectangle leaves walls you can't see, so a tile only
// blocks when enough of it is actually painted.

// Below this share of opaque pixels a tile reads as open ground.
export const SOLID_SHARE = 0.25;

const alphas = new Map<string, { w: number; h: number; a: Uint8ClampedArray } | null>();

function alphaOf(scene: Phaser.Scene, key: string) {
  if (alphas.has(key)) return alphas.get(key)!;
  let out: { w: number; h: number; a: Uint8ClampedArray } | null = null;
  try {
    const img = scene.textures.get(key).getSourceImage() as CanvasImageSource & { width: number; height: number };
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0);
    out = { w: img.width, h: img.height, a: ctx.getImageData(0, 0, img.width, img.height).data };
  } catch {
    out = null;
  }
  alphas.set(key, out);
  return out;
}

// The share of tile (tx, ty) that a frame drawn with its top-left at world (left, top) paints.
// Art that can't be read counts as fully solid, so a missing sheet never opens a wall.
export function tileCoverage(
  scene: Phaser.Scene, key: string, frame: string | number | undefined, left: number, top: number, tx: number, ty: number,
): number {
  if (!scene.textures.exists(key)) return 1;
  const f = scene.textures.getFrame(key, frame);
  const src = alphaOf(scene, key);
  if (!f || !src) return 1;
  let painted = 0;
  for (let py = 0; py < TILE; py++) {
    const ly = ty * TILE + py - top;
    if (ly < 0 || ly >= f.cutHeight) continue;
    for (let px = 0; px < TILE; px++) {
      const lx = tx * TILE + px - left;
      if (lx < 0 || lx >= f.cutWidth) continue;
      if (src.a[((f.cutY + ly) * src.w + f.cutX + lx) * 4 + 3] >= 128) painted++;
    }
  }
  return painted / (TILE * TILE);
}

export const paintsTile = (...args: Parameters<typeof tileCoverage>) => tileCoverage(...args) >= SOLID_SHARE;

export type Wing = { x: number; w: number; bottom: number };

// A building's drawing cut into upright strips by how far down each one comes, to the next tile edge: an
// L-shaped house has a front part and a wing set back from it. One strip for a plain one.
export function wingsOf(alpha: Uint8ClampedArray, w: number, h: number): Wing[] {
  const out: Wing[] = [];
  for (let x = 0; x < w; x++) {
    let y = h - 1;
    while (y >= 0 && alpha[(y * w + x) * 4 + 3] < 128) y--;
    if (y < 0) continue; // nothing drawn in this column
    const bottom = Math.ceil((y + 1) / TILE) * TILE;
    const last = out[out.length - 1];
    if (last && last.bottom === bottom) last.w = x + 1 - last.x;
    else out.push({ x, w: 1, bottom });
  }
  return out;
}

// How far back a house goes, in tiles from the foot of its front wall. Above that the drawing is its roof, up in
// the air: the ground behind it is open to walk on.
export const HOUSE_DEPTH = 3;

// Whether tile (tx, ty) of a house's drawing is the house itself, not roof over the ground behind. A wing set
// back goes as deep from its own front; a strip thinner than a tile is only the eaves.
export function isHouseBase(parts: Wing[], tx: number, ty: number): boolean {
  if (parts.length === 0) return true;
  const over = (p: Wing) => Math.min(p.x + p.w, (tx + 1) * TILE) - Math.max(p.x, tx * TILE);
  const at = parts.filter((p) => p.w >= TILE && over(p) > 0).sort((a, b) => over(b) - over(a))[0];
  const bottom = (at?.bottom ?? Math.max(...parts.map((p) => p.bottom))) / TILE;
  return ty >= bottom - HOUSE_DEPTH;
}

const wings = new Map<string, Wing[]>();
export function artWings(scene: Phaser.Scene, key: string): Wing[] {
  let out = wings.get(key);
  if (!out) {
    const src = scene.textures.exists(key) ? alphaOf(scene, key) : null;
    out = src ? wingsOf(src.a, src.w, src.h) : [];
    wings.set(key, out);
  }
  return out;
}
