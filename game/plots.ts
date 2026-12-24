import type Phaser from 'phaser';
import { key, TILE, type WorldGrid } from '@/game/worldGrid';
import { PLOT, PLOT_RINGS } from '@/lib/townEdits';

// The land for sale around the town: a band PLOT_RINGS square plots deep between the town
// and the forest. A plot is named by where it sits counted in plots from the town's top-left
// corner, so its name survives the town growing.
export type Plot = { id: string; i: number; j: number; x: number; y: number };

// `cols` x `rows` is the town's size in plots; (ox, oy) its top-left tile.
export function plotsAround(ox: number, oy: number, cols: number, rows: number): Plot[] {
  const out: Plot[] = [];
  for (let j = -PLOT_RINGS; j < rows + PLOT_RINGS; j++) {
    for (let i = -PLOT_RINGS; i < cols + PLOT_RINGS; i++) {
      if (i >= 0 && j >= 0 && i < cols && j < rows) continue;
      out.push({ id: `${i},${j}`, i, j, x: ox + i * PLOT, y: oy + j * PLOT });
    }
  }
  return out;
}

export const plotCells = (p: Plot) => {
  const out: string[] = [];
  for (let dy = 0; dy < PLOT; dy++) for (let dx = 0; dx < PLOT; dx++) out.push(key(p.x + dx, p.y + dy));
  return out;
};

export function plotAt(plots: Plot[], tx: number, ty: number): Plot | null {
  return plots.find((p) => tx >= p.x && ty >= p.y && tx < p.x + PLOT && ty < p.y + PLOT) ?? null;
}

// A plot can be bought once it touches the town or land already owned.
export function plotReachable(p: Plot, cols: number, rows: number, owned: Set<string>): boolean {
  return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([di, dj]) => {
    const i = p.i + di, j = p.j + dj;
    return (i >= 0 && j >= 0 && i < cols && j < rows) || owned.has(`${i},${j}`);
  });
}

// Owned land: walkable, buildable, and clear of the hedge that edged the town. `keep` stays
// blocked: a house the player built on the land.
export function openPlot(g: WorldGrid, p: Plot, keep: Set<string> = new Set()) {
  for (const k of plotCells(p)) {
    if (!keep.has(k)) g.blocked.delete(k);
    g.open.add(k);
    g.edgeBushes.get(k)?.destroy();
    g.edgeBushes.delete(k);
  }
}

// ---- Clouds over the land for sale ----

// Under the town's day and night tint (game/daylight.ts), over everything in town.
export const CLOUD_DEPTH = 99000;
// Sunlit white down to the periwinkle of a cloud's shaded underside.
const TONES = [0xffffff, 0xf2f7ff, 0xdce8fb, 0xc0d2f3, 0xa3b8e6];
const DEEP = 0x8fa5db;
// 4 x 4 ordered dither, used only in the narrow band where one tone gives way to the next.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
// A seeded 0..1 sequence, so a plot's clouds sit the same way every time the town is drawn.
function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0;
    return s / 0x100000000;
  };
}

function putPixel(data: Uint8ClampedArray, w: number, x: number, y: number, rgb: number) {
  const i = (y * w + x) * 4;
  data[i] = (rgb >> 16) & 255;
  data[i + 1] = (rgb >> 8) & 255;
  data[i + 2] = rgb & 255;
  data[i + 3] = 255;
}

// A tone for a lighting level: flat bands, like cel shading, with a fine pixel checker just
// where one band meets the next so the step is soft.
function tone(level: number, x: number, y: number): number {
  const t = Math.max(0, Math.min(TONES.length - 1.001, level));
  const lo = Math.floor(t);
  const f = t - lo;
  return TONES[f > 0.7 && (f - 0.7) / 0.3 > BAYER[(y % 4) * 4 + (x % 4)] ? lo + 1 : lo];
}

// Cloud shapes in three sizes: big cumulus heaps, middling ones and small puffs to fill in.
const CLOUD_SIZES = [
  { name: 'big', count: 5, base: [4, 6], r: [12, 16], tiers: 3 },
  { name: 'mid', count: 5, base: [3, 4], r: [9, 12], tiers: 2 },
  { name: 'small', count: 4, base: [2, 3], r: [6, 8], tiers: 1 },
] as const;
type CloudSize = (typeof CLOUD_SIZES)[number]['name'];

// The cloud sprites, drawn a pixel at a time, in the manner of a storybook cumulus. Each is a
// heap of round billows: a row along the bottom and smaller rows resting on it. A billow is
// white with a sunlit crest where it meets the sky, and shades to periwinkle along its foot,
// deepest on the cloud's own underside, so the shading follows every bump of the outline.
// No outline. All sprites share one sheet.
function ensureCloudTextures(scene: Phaser.Scene) {
  if (scene.textures.exists('plot-clouds')) return;
  const drawn: { key: string; w: number; h: number; img: ImageData }[] = [];
  const scratch = document.createElement('canvas').getContext('2d')!;
  let seed = 1;
  for (const size of CLOUD_SIZES) {
    for (let k = 0; k < size.count; k++) {
      const rnd = seeded(9157 * seed++);
      const between = ([lo, hi]: readonly [number, number]) => lo + Math.floor(rnd() * (hi - lo + 1));
      // [x, y, radius, tier]: each tier is a billow resting on the row below it.
      const balls: [number, number, number, number][] = [];
      let n = between(size.base);
      let x = 0;
      let rowY = 0;
      let rowLeft = 0;
      let rowRight = 0;
      for (let tier = 0; tier < size.tiers && n > 0; tier++) {
        const row: [number, number, number, number][] = [];
        x = tier === 0 ? 0 : rowLeft + (rowRight - rowLeft) * (0.12 + rnd() * 0.12);
        for (let i = 0; i < n; i++) {
          const r = between(size.r) - tier;
          x += i === 0 ? r : r * (1.05 + rnd() * 0.25);
          row.push([Math.round(x), Math.round(rowY + (rnd() - 0.5) * 3), r, tier]);
        }
        balls.push(...row);
        rowLeft = row[0][0] - row[0][2];
        rowRight = row[row.length - 1][0] + row[row.length - 1][2];
        rowY -= between(size.r) * (0.75 + rnd() * 0.2);
        n -= 1 + Math.floor(rnd() * 2);
      }
      const left = Math.floor(Math.min(...balls.map(([bx, , r]) => bx - r))) - 1;
      const top = Math.floor(Math.min(...balls.map(([, by, r]) => by - r))) - 1;
      const w = Math.ceil(Math.max(...balls.map(([bx, , r]) => bx + r))) - left + 1;
      const h = Math.ceil(Math.max(...balls.map(([, by, r]) => by + r))) - top + 1;
      // Which billow (tier) shows at a point: the highest one there, or -1 for open sky.
      const tierAt = (X: number, Y: number): number => {
        let t = -1;
        for (const [bx, by, r, tier] of balls) if (tier > t && (X - bx) ** 2 + (Y - by) ** 2 <= r * r) t = tier;
        return t;
      };
      // How far, going down and a touch right, until `test` no longer holds (capped).
      const fall = (X: number, Y: number, test: (t: number) => boolean, cap: number) => {
        for (let d = 0.5; d <= cap; d += 0.5) if (!test(tierAt(X + d * 0.25, Y + d))) return d;
        return cap;
      };
      const img = scratch.createImageData(w, h);
      for (let py = 0; py < h; py++) {
        for (let px = 0; px < w; px++) {
          const X = px + left + 0.5;
          const Y = py + top + 0.5;
          const tier = tierAt(X, Y);
          if (tier < 0) continue;
          // To the cloud's own underside, and to the foot of this billow where it rests on
          // the one below.
          const toFoot = fall(X, Y, (t) => t >= 0, 9);
          const toFold = fall(X, Y, (t) => t >= tier, 6);
          if (toFoot <= 1) {
            putPixel(img.data, w, px, py, DEEP);
            continue;
          }
          let level = 1;
          level = Math.max(level, 1 + 3 * ((9 - toFoot) / 9) ** 1.4);
          level = Math.max(level, 1 + 1.7 * ((6 - toFold) / 6));
          // The crest: sunlit where open sky is just above and to the left.
          if (level < 1.6 && (tierAt(X - 1.2, Y - 2.4) < 0 || tierAt(X - 2.4, Y - 0.6) < 0)) level = 0;
          putPixel(img.data, w, px, py, tone(level, px, py));
        }
      }
      drawn.push({ key: `${size.name}-${k}`, w, h, img });
    }
  }
  const sheet = scene.textures.createCanvas('plot-clouds', drawn.reduce((n, d) => n + d.w + 1, 0), Math.max(...drawn.map((d) => d.h)))!;
  let at = 0;
  for (const { key, w, h, img } of drawn) {
    sheet.getContext().putImageData(img, at, 0);
    sheet.add(key, 0, at, 0, w, h);
    at += w + 1;
  }
  sheet.refresh();
  // The cloud floor under them all: soft swells of the shaded tones, so wherever the clouds
  // part a little there's still cloud beneath.
  const size = 64;
  const floor = scene.textures.createCanvas('plot-cloud-floor', size, size)!;
  const fctx = floor.getContext();
  const fimg = fctx.createImageData(size, size);
  const turn = (v: number) => (v / size) * Math.PI * 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const swell = Math.sin(turn(x) + Math.sin(turn(y)) * 1.3) * 0.5 + Math.sin(turn(y) * 2 + Math.cos(turn(x)) * 1.1) * 0.4;
      putPixel(fimg.data, size, x, y, tone(3.1 + swell * 0.75, x, y));
    }
  }
  fctx.putImageData(fimg, 0, 0);
  floor.refresh();
}

// `box` holds the clouds, so the whole bank can drift a little; `shadows` lie on the land by
// the bank's open edges.
export type PlotCloud = {
  base: Phaser.GameObjects.TileSprite;
  box: Phaser.GameObjects.Container;
  puffs: Phaser.GameObjects.Image[];
  shadows: Phaser.GameObjects.Image[];
  drift: Phaser.Tweens.Tween;
  cx: number;
  cy: number;
};

// The tiles a plot's cloud covers: the plot, and on the outer ring the forest behind it too,
// out to the edge of the world.
export function cloudArea(p: Plot, cols: number, rows: number, w: number, h: number) {
  const outer = PLOT_RINGS;
  return {
    x0: p.i === -outer ? 0 : p.x,
    y0: p.j === -outer ? 0 : p.y,
    x1: p.i === cols + outer - 1 ? w : p.x + PLOT,
    y1: p.j === rows + outer - 1 ? h : p.y + PLOT,
  };
}

// A bank of cloud over one plot: a shaded floor so nothing shows between the clouds, big clouds
// laid loosely across it, middling ones between them and small puffs filling in, each lower one
// over the ones above it. The edge ones puff out over the land next to it and lay a soft shadow
// there. The bank drifts a pixel or two, slowly, each plot in its own time.
// `clear` says which sides face land that isn't under cloud: there the floor stops short, so the
// bank's edge is clouds, not a straight line.
export type ClearSides = { left: boolean; right: boolean; top: boolean; bottom: boolean };
const EDGE_INSET = 6;
const SHADOW = 0x16243f;

export function drawPlotCloud(scene: Phaser.Scene, p: Plot, area: ReturnType<typeof cloudArea>, clear: ClearSides): PlotCloud {
  ensureCloudTextures(scene);
  const [x0, y0, x1, y1] = [area.x0 * TILE, area.y0 * TILE, area.x1 * TILE, area.y1 * TILE];
  const fx0 = x0 + (clear.left ? EDGE_INSET : 0);
  const fy0 = y0 + (clear.top ? EDGE_INSET : 0);
  const fx1 = x1 - (clear.right ? EDGE_INSET : 0);
  const fy1 = y1 - (clear.bottom ? EDGE_INSET : 0);
  const base = scene.add.tileSprite(fx0, fy0, fx1 - fx0, fy1 - fy0, 'plot-cloud-floor').setOrigin(0, 0).setDepth(CLOUD_DEPTH);
  base.setTilePosition(fx0, fy0);
  const rnd = seeded(((p.i + 97) * 7919) ^ ((p.j + 97) * 104729));
  const spots: { x: number; y: number; frame: string }[] = [];
  const scatter = (size: CloudSize, count: number, stepX: number, stepY: number, jitter: number, phase: number) => {
    for (let y = y0 + phase * stepY, row = 0; y < y1 + 6; y += stepY, row++) {
      for (let x = x0 + (row % 2 ? stepX / 2 : 0) + phase * stepX * 0.3; x < x1 + 6; x += stepX) {
        spots.push({
          x: Math.round(x + (rnd() - 0.5) * jitter),
          y: Math.round(y + (rnd() - 0.5) * jitter * 0.6),
          frame: `${size}-${Math.floor(rnd() * count)}`,
        });
      }
    }
  };
  scatter('big', 5, 62, 38, 22, 0.25);
  scatter('mid', 5, 50, 30, 20, 0.7);
  scatter('small', 4, 44, 34, 26, 0.45);
  spots.sort((a, b) => a.y - b.y);
  // Lower plots' banks over the ones above them, like the clouds inside a bank.
  const box = scene.add.container(0, 0).setDepth(CLOUD_DEPTH + 2 + (p.j + 8) * 0.01 + (p.i + 8) * 0.0001);
  const puffs = spots.map((s) => scene.add.image(s.x, s.y, 'plot-clouds', s.frame));
  box.add(puffs);
  // Shadows on the land, under the clouds that hang over an open edge.
  const reach = 20;
  const shadows = spots
    .filter(
      (s) =>
        (clear.left && s.x < x0 + reach) || (clear.right && s.x > x1 - reach) || (clear.top && s.y < y0 + reach) || (clear.bottom && s.y > y1 - reach),
    )
    .map((s) =>
      scene.add
        .image(s.x + 5, s.y + 8, 'plot-clouds', s.frame)
        .setTintFill(SHADOW)
        .setAlpha(0.2)
        .setDepth(CLOUD_DEPTH - 1),
    );
  const drift = scene.tweens.add({
    targets: box,
    y: { from: -1, to: 1 },
    x: { from: rnd() < 0.5 ? -1 : 1, to: rnd() < 0.5 ? -1 : 1 },
    duration: 3800 + Math.floor(rnd() * 2600),
    delay: Math.floor(rnd() * 2000),
    ease: 'Sine.easeInOut',
    yoyo: true,
    repeat: -1,
  });
  return { base, box, puffs, shadows, drift, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

// Bought: the plot's clouds drift apart from its middle and thin away, gently at first and
// each a moment after the last, then `done`.
export function partClouds(scene: Phaser.Scene, cloud: PlotCloud, done: () => void) {
  cloud.drift.stop();
  cloud.box.setPosition(0, 0).setDepth(CLOUD_DEPTH + 4);
  scene.tweens.add({ targets: [cloud.base, ...cloud.shadows], alpha: 0, duration: 700, ease: 'Sine.easeInOut' });
  cloud.puffs.forEach((img, i) => {
    let dx = img.x - cloud.cx;
    let dy = img.y - cloud.cy;
    if (Math.hypot(dx, dy) < 4) [dx, dy] = [Math.cos(i), Math.sin(i)];
    const len = Math.hypot(dx, dy);
    const push = 90 + (i % 5) * 12;
    scene.tweens.add({
      targets: img,
      x: img.x + (dx / len) * push,
      y: img.y + (dy / len) * push,
      alpha: 0,
      scale: 1.12,
      duration: 1500,
      delay: (i % 6) * 45,
      ease: 'Sine.easeInOut',
    });
  });
  scene.time.delayedCall(1800, () => {
    cloud.base.destroy();
    cloud.box.destroy(true);
    cloud.shadows.forEach((img) => img.destroy());
    done();
  });
}
