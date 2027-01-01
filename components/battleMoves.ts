import type { Sfx } from '@/game/audio/sfx';
import { LANDS, type Move } from '@/lib/multiplayer/fight';

// The moves of a quiz battle's fight, drawn in art pixels on a small canvas (components/battlePaint.ts). Every
// one starts at 0 ms, lands at LANDS, and is gone by LANDS + AFTER.

export const AFTER = 450;

export type Art = string[];
const INK: Record<string, string> = {
  o: '#262b44', w: '#dfe8f5', s: '#9fb0cc', g: '#f7c948', G: '#c8964f', b: '#6d483b', B: '#9a6149', y: '#ffe9a8', r: '#e43b44', R: '#8f2636', k: '#f4e4c1',
  c: '#7fe3ff', C: '#2f9fd6', d: '#3a3f55', p: '#fff7e6', l: '#63c74d', L: '#2f6b3a', m: '#8b93a8',
};
export const SWORD_UP: Art = ['.oo..', 'owso.', 'owso.', 'owso.', 'owso.', 'owso.', 'owso.', 'owso.', 'gggg.', '.bb..', '.bb..', '.gg..'];
const SWORD_TILT: Art = ['.......ooo', '......owwo', '.....owwso', '....owwso.', '...owwso..', 'g.owwso...', '.ggwso....', '..ggo.....', '.bb.g.....', 'gb........'];
const SWORD_OUT: Art = ['...g........', '...goooooo..', 'gbbgwwwwwwo.', 'gbbgsssssswo', '...goooooo..', '...g........'];
const BOW: Art = ['bb....', 'kbb...', 'k.bb..', 'k..bb.', 'k...b.', 'k...bb', 'k...b.', 'k..bb.', 'k.bb..', 'kbb...', 'bb....'];
const BOW_DRAWN: Art = ['..bb..', '.k.bb.', '.k..b.', 'k...bb', 'k....b', 'k....b', 'k....b', 'k...bb', '.k..b.', '.k.bb.', '..bb..'];
const ARROW: Art = ['r.......o..', 'rbbbbbbbswo', 'r.......o..'];
const GREAT_SWORD: Art = ['...oo...', '...bb...', '...bb...', 'GggggggG', '.GgyygG.', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '...gg...'];
const SLING: Art = ['b...b', 'bk.kb', '.bbb.', '..b..', '..b..', '..b..'];
const STONE: Art = ['.mm.', 'mwmd', 'mmmd', '.dd.'];
const BOOMERANG: Art = ['.BBBBb.', 'BBgBBBb', 'BB.....', 'BB.....', 'Bg.....', 'Bb.....', '.b.....'];
const BOOK: Art = ['RRRRRRRR', 'RrrrrrrR', 'RrgggrrR', 'RrrrrrrR', 'RrrrrrrR', 'RppppppR', 'RRRRRRRR'];
const BOMB: Art = ['.....gr', '....k..', '..ooo..', '.odddo.', 'odwddoo', 'odddddo', 'odddddo', '.odddo.', '..ooo..'];
const SPEAR: Art = ['...............oo..', 'BbBbBbBbBbBbBbrwswo', '...............oo..'];
const SHARD: Art = ['...ccc...', 'cwwwwwccC', '...CCC...'];
const HAMMER: Art = ['oooooooo', 'ommmmmdo', 'owmmmmdo', 'ommmmmdo', 'oooooooo', '...bb...', '...bb...', '...bb...', '...bb...', '...bb...'];
const DRAGON: Art = ['..g....g......', '...gg..gg.....', '..LLLLLLL.....', '.LllllllllLL..', 'LlllwollllllL.', 'LllloollllllrL', 'LlllllllllllLL', '.LllwLwLwLwL..', '..Lllll.......', '...LLLLLLLL...'];

// A quarter turn clockwise, exactly.
const turned = (a: Art): Art => [...a[0]].map((_, i) => a.map((row) => row[i]).reverse().join(''));
const spins = (a: Art): Art[] => [a, turned(a), turned(turned(a)), turned(turned(turned(a)))];
const BOOMERANGS = spins(BOOMERANG);
const BOOKS = spins(BOOK);
const BOMBS = spins(BOMB);
const HAMMER_DOWN = turned(HAMMER);

export function stamp(ctx: CanvasRenderingContext2D, art: Art, x: number, y: number, flip = false) {
  const w = art[0].length;
  art.forEach((row, j) => [...row].forEach((c, i) => {
    if (!INK[c]) return;
    ctx.fillStyle = INK[c];
    ctx.fillRect(Math.round(x) + (flip ? w - 1 - i : i), Math.round(y) + j, 1, 1);
  }));
}
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
// How far along from one moment to another.
export const along = (t: number, from: number, to: number) => clamp((t - from) / (to - from));

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, w = 1, h = w) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}
function disc(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  for (let j = -Math.ceil(r); j <= r; j++) {
    const half = Math.sqrt(r * r - j * j);
    if (half >= 0.5) ctx.fillRect(Math.round(x - half), Math.round(y + j), Math.round(half * 2), 1);
  }
}
// Bits thrown out from a point, falling as they go.
function bits(ctx: CanvasRenderingContext2D, x: number, y: number, age: number, colors: string[], n = 10, speed = 30, size = 1) {
  if (age < 0 || age > 420) return;
  const s = age / 1000;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4;
    const v = speed * (0.6 + ((i * 7) % 5) / 6);
    dot(ctx, x + Math.cos(a) * v * s * 1.6, y + Math.sin(a) * v * s - 10 * s + 70 * s * s, colors[i % colors.length], size);
  }
}
function blast(ctx: CanvasRenderingContext2D, x: number, y: number, age: number, size: number) {
  if (age < 0 || age > 400) return;
  const r = size * Math.min(1, 0.35 + age / 130);
  if (age < 250) {
    disc(ctx, x, y, r, '#e8652b');
    disc(ctx, x, y, r * 0.75, '#ffc825');
    disc(ctx, x, y, r * (age < 90 ? 0.6 : 0.3), '#fff7e6');
  } else for (let i = 0; i < 6; i++) disc(ctx, x + Math.cos(i * 1.05) * r * 0.9, y + Math.sin(i * 1.05) * r * 0.7 - (age - 250) / 40, 2.4 * (1 - (age - 250) / 200), '#6b6470');
  bits(ctx, x, y, age, ['#ffc825', '#e8652b', '#3a3f55'], 12, size * 6);
}
// A jagged line down from (x, top), different every few frames.
function bolt(ctx: CanvasRenderingContext2D, x: number, top: number, bottom: number, seed: number) {
  let px = x;
  for (let y = top, i = 0; y < bottom; y += 3, i++) {
    const next = x + (((seed * 31 + i * 17) % 9) - 4) * (y + 3 >= bottom ? 0 : 1);
    for (let k = 0; k < 3; k++) {
      const q = px + ((next - px) * k) / 3;
      dot(ctx, q - 1, y + k, '#ffe066', 4, 1);
      dot(ctx, q, y + k, '#ffffff', 2, 1);
    }
    px = next;
  }
}

export type Place = { x: number; y: number };
export type Shot = {
  ctx: CanvasRenderingContext2D;
  t: number; // ms since the move began
  now: number;
  // Where whoever is doing it is drawn right now, and which way they face.
  x: number;
  y: number;
  way: 1 | -1;
  targets: Place[]; // nearest first
  wide: number;
  ground: string;
  // Draws something they hold, from the middle of their feet.
  hold: (art: Art, dx: number, dy: number) => void;
};

// Something sent from the hands to everyone it's aimed at: where it is, for each.
function fly(s: Shot, from: number, to: number, arc: number, draw: (x: number, y: number, p: number) => void) {
  const p = along(s.t, from, to);
  if (p <= 0 || p >= 1) return;
  const x0 = s.x + s.way * 8;
  for (const o of s.targets) draw(x0 + (o.x - x0) * p, s.y - 10 + (o.y - s.y) * p - Math.sin(p * Math.PI) * arc, p);
}
const age = (s: Shot) => s.t - LANDS;
// Out past the last one it's aimed at, to the edge of the stage.
function ray(s: Shot, y: number, from: number, bands: [number, string][]) {
  const x0 = s.x + s.way * from;
  const end = s.way > 0 ? s.wide + 4 : -4;
  const x1 = x0 + (end - x0) * along(s.t, LANDS - 170, LANDS + 40);
  for (const [h, color] of bands) dot(s.ctx, Math.min(x0, x1), y - h / 2, color, Math.round(Math.abs(x1 - x0)), h);
}

export type MoveArt = {
  // How they get there: run up, jump onto them, jump on the spot, fall over their own feet.
  go?: 'charge' | 'leap' | 'jump' | 'trip';
  reach?: number;
  front?: (s: Shot) => void; // what's in their hands
  effect?: (s: Shot) => void; // over everybody
  shake?: 1 | 2 | 3;
  dim?: boolean; // the sky darkens for it
  lift?: boolean; // throws them in the air
  tint?: string; // what colour they flash
  sounds: [number, Sfx][];
};

const ARROW_OFF = 300;
const arrows = (waits: number[], last: number, arc: number) => (s: Shot) => {
  if (s.t < ARROW_OFF) return stamp(s.ctx, ARROW, s.way < 0 ? s.x - 17 : s.x + 6, s.y - 11, s.way < 0);
  for (const wait of waits) fly(s, ARROW_OFF + wait, last + wait, arc + wait / 30, (x, y) => stamp(s.ctx, ARROW, x - 5, y - 1, s.way < 0));
};
const bow = (s: Shot) => s.t < LANDS + 100 && s.hold(s.t < ARROW_OFF ? BOW_DRAWN : BOW, 4, -15);
const glow = (color: string, core: string) => (s: Shot) => {
  const r = s.t < 320 ? 1 + (s.t / 320) * 3 : 0;
  if (r) { disc(s.ctx, s.x + s.way * 9, s.y - 10, r + (Math.floor(s.now / 50) % 2), color); disc(s.ctx, s.x + s.way * 9, s.y - 10, r * 0.5, core); }
};

export const MOVES: Record<Move, MoveArt> = {
  // ---- slow answers ----
  arrow: { front: bow, effect: arrows([0], LANDS, 6), sounds: [[ARROW_OFF, 'bowShot']] },
  slingshot: {
    front: (s) => s.t < LANDS && s.hold(SLING, 5, -13),
    effect: (s) => {
      fly(s, 280, LANDS, 4, (x, y) => stamp(s.ctx, STONE, x - 2, y - 2));
      for (const o of s.targets) bits(s.ctx, o.x, o.y - 11, age(s), ['#8b93a8', '#dfe8f5'], 7, 26);
    },
    sounds: [[280, 'bowShot'], [LANDS, 'bonk']],
  },
  boomerang: {
    front: (s) => s.t < 260 && s.hold(BOOMERANG, 4, -17),
    effect: (s) => {
      const at = (x: number, y: number) => stamp(s.ctx, BOOMERANGS[Math.floor(s.now / 55) % 4], x - 3, y - 3);
      if (s.t < LANDS) return fly(s, 260, LANDS, 9, at);
      const p = along(s.t, LANDS, LANDS + AFTER - 20);
      for (const o of s.targets) if (p < 1) at(o.x + (s.x - o.x) * p, o.y - 10 + Math.sin(p * Math.PI) * 6);
    },
    sounds: [[260, 'whoosh'], [LANDS, 'bonk']],
  },
  book: {
    front: (s) => s.t < 260 && s.hold(BOOK, 4, -15),
    effect: (s) => {
      fly(s, 260, LANDS, 8, (x, y) => stamp(s.ctx, BOOKS[Math.floor(s.now / 70) % 4], x - 4, y - 4));
      for (const o of s.targets) bits(s.ctx, o.x, o.y - 12, age(s), ['#fff7e6', '#ffffff', '#e43b44'], 12, 34, 2);
    },
    sounds: [[260, 'whoosh'], [LANDS, 'open']],
  },
  // ---- quicker ones ----
  volley: { front: bow, effect: arrows([0, 90, 180], LANDS - 180, 6), sounds: [[ARROW_OFF, 'bowShot'], [ARROW_OFF + 90, 'bowShot'], [ARROW_OFF + 180, 'bowShot']] },
  bomb: {
    front: (s) => s.t < 260 && s.hold(BOMB, 4, -17),
    effect: (s) => {
      fly(s, 260, LANDS, 15, (x, y) => stamp(s.ctx, BOMBS[Math.floor(s.now / 90) % 4], x - 3, y - 4));
      for (const o of s.targets) blast(s.ctx, o.x, o.y - 8, age(s), 11);
    },
    shake: 2, lift: true, tint: '#ff8a3c',
    sounds: [[260, 'whoosh'], [LANDS, 'boom']],
  },
  spear: {
    go: 'charge', reach: 21,
    front: (s) => s.hold(SPEAR, s.t > LANDS - 90 && s.t < LANDS + 120 ? 3 : -5, -10),
    effect: (s) => { if (age(s) >= -60 && age(s) < 90) for (let i = 0; i < 4; i++) dot(s.ctx, s.x + s.way * (6 + i * 3), s.y - 14 + i * 3, '#ffffff', 7, 1); },
    shake: 1,
    sounds: [[LANDS - 90, 'slash']],
  },
  fireball: {
    front: glow('#e8652b', '#ffe066'),
    effect: (s) => {
      fly(s, 320, LANDS, 3, (x, y) => {
        for (let i = 4; i > 0; i--) disc(s.ctx, x - s.way * i * 3, y + Math.sin(s.now / 40 + i) * 1.5, 4 - i * 0.7, i > 2 ? '#a22633' : '#e8652b');
        disc(s.ctx, x, y, 4.5, '#e8652b');
        disc(s.ctx, x, y, 2.8, '#ffc825');
        disc(s.ctx, x, y, 1.3, '#fff7e6');
      });
      for (const o of s.targets) blast(s.ctx, o.x, o.y - 9, age(s), 8);
    },
    shake: 1, tint: '#ff8a3c',
    sounds: [[0, 'charge'], [320, 'whoosh'], [LANDS, 'boom']],
  },
  ice: {
    front: glow('#7fe3ff', '#ffffff'),
    effect: (s) => {
      for (const [wait, up] of [[0, 0], [70, -5], [140, 4]]) fly(s, 320 + wait, LANDS - 140 + wait, 2, (x, y) => stamp(s.ctx, SHARD, x - 4, y - 1 + up, s.way < 0));
      // Frozen solid, until it cracks.
      for (const o of s.targets) {
        if (age(s) >= 0 && age(s) < 330) {
          dot(s.ctx, o.x - 9, o.y - 20, 'rgba(127, 227, 255, 0.55)', 18, 21);
          dot(s.ctx, o.x - 9, o.y - 20, '#dff8ff', 18, 1);
          dot(s.ctx, o.x - 9, o.y - 20, '#dff8ff', 1, 21);
          dot(s.ctx, o.x + 8, o.y - 20, '#2f9fd6', 1, 21);
          for (let i = 0; i < 5; i++) dot(s.ctx, o.x - 6 + i, o.y - 12 - i, '#ffffff', 2, 1);
        }
        bits(s.ctx, o.x, o.y - 10, age(s) - 330, ['#dff8ff', '#7fe3ff'], 12, 50, 2);
      }
    },
    tint: '#9fe8ff',
    sounds: [[320, 'whoosh'], [LANDS, 'freeze']],
  },
  hammer: {
    go: 'leap', reach: 13,
    front: (s) => (s.t < LANDS - 70 ? s.hold(HAMMER, -2, -28) : s.hold(HAMMER_DOWN, 4, -9)),
    effect: (s) => {
      const a = age(s);
      if (a < 0 || a > 260) return;
      for (const k of [-1, 1]) for (let i = 0; i < 4; i++) dot(s.ctx, s.x + s.way * 13 + k * (4 + a / 14 + i * 2), s.y - (i % 2) * 2 - a / 90, '#fff7e6', 2, 1);
      bits(s.ctx, s.x + s.way * 13, s.y - 6, a, ['#ffe066', '#ffffff'], 9, 46, 2);
    },
    shake: 2, lift: true,
    sounds: [[150, 'whoosh'], [LANDS, 'bonk'], [LANDS, 'rumble']],
  },
  // ---- lightning quick ----
  sword: {
    go: 'charge', reach: 15,
    front: (s) => (s.t < LANDS - 90 ? s.hold(SWORD_TILT, 4, -17) : s.hold(SWORD_OUT, 4, -11)),
    effect: (s) => {
      if (age(s) < -90 || age(s) > 90) return;
      for (let a = -1.25; a < 1; a += 0.07) for (const r of [13, 14, 16]) dot(s.ctx, s.x + s.way * (3 + Math.cos(a) * r), s.y - 9 + Math.sin(a) * r, r === 14 ? '#ffffff' : '#bfe6ff');
    },
    shake: 1,
    sounds: [[LANDS - 90, 'slash']],
  },
  laser: {
    effect: (s) => {
      const y = s.y - 11;
      const eyes = s.way > 0 ? [1, 4] : [-2, -5];
      const on = s.t > LANDS - 170 && s.t < LANDS + 330;
      if (on) {
        const fat = Math.floor(s.now / 45) % 2;
        ray(s, y, 2, [[5 + fat, 'rgba(228, 59, 68, 0.5)'], [3, '#ff3b4a'], [1, '#ffffff']]);
        for (const o of s.targets) if (age(s) > -40) {
          disc(s.ctx, o.x, y, 3 + fat * 2, '#ffb0a0');
          bits(s.ctx, o.x, y, (s.now * 1.3) % 300, ['#ffe066', '#ff3b4a', '#ffffff'], 8, 44);
        }
      }
      // Eyes lighting up first.
      if (s.t < LANDS + 330) for (const e of eyes) {
        dot(s.ctx, s.x + e, y, s.t % 120 < 60 ? '#ffffff' : '#ff3b4a', 2, 2);
        const r = on ? 0 : Math.round(along(s.t, 100, LANDS - 200) * 6);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 1; i <= r; i++) dot(s.ctx, s.x + e + dx * i, y + dy * i, i > 3 ? '#ff9aa2' : '#ff3b4a');
      }
    },
    shake: 1, dim: true, tint: '#ff5b5b',
    sounds: [[0, 'charge'], [LANDS - 170, 'zap']],
  },
  quake: {
    go: 'jump',
    effect: (s) => {
      const from = LANDS - 260;
      if (s.t < from) return;
      const x0 = s.x + s.way * 6;
      const far = s.targets.length ? s.targets[s.targets.length - 1].x + s.way * 12 : x0 + s.way * 90;
      const head = x0 + (far - x0) * along(s.t, from, LANDS + 110);
      // Blocks of earth thrown up in a wave running along the ground.
      for (let i = 0; i < 9; i++) {
        const x = Math.round((head - s.way * i * 5) / 5) * 5;
        if ((x - x0) * s.way < 0 || s.t > LANDS + 330) continue;
        const up = Math.round(Math.sin(((i + 1) / 10) * Math.PI) * 9 * (1 - along(s.t, LANDS + 110, LANDS + 330)));
        if (up < 1) continue;
        dot(s.ctx, x - 2, s.y - up, '#3f2832', 5, up + 3);
        dot(s.ctx, x - 2, s.y - up, s.ground, 5, 2);
        dot(s.ctx, x - 1, s.y - up + 3, '#6d483b', 2, Math.max(0, up - 2));
        if (i < 4) dot(s.ctx, x + ((i * 3) % 4) - 2, s.y - up - 4 - i * 2, '#9a6149', 2);
      }
      // The punch itself.
      const a = s.t - from;
      if (a < 220) {
        for (const k of [-1, 1]) for (let i = 0; i < 5; i++) dot(s.ctx, x0 + k * (2 + a / 9 + i * 2), s.y - 1 - (i % 3), '#fff7e6', 2, 1);
        disc(s.ctx, x0, s.y - 2, 4 - a / 60, '#ffffff');
      }
    },
    shake: 3, lift: true,
    sounds: [[60, 'whoosh'], [LANDS - 260, 'rumble'], [LANDS - 260, 'bonk']],
  },
  lightning: {
    front: (s) => { if (s.t < LANDS) for (let i = 0; i < 4; i++) dot(s.ctx, s.x + ((Math.floor(s.now / 40) * 7 + i * 5) % 13) - 6, s.y - 24 + ((Math.floor(s.now / 40) * 3 + i * 4) % 8), i % 2 ? '#ffe066' : '#ffffff'); },
    effect: (s) => {
      const a = age(s);
      for (const o of s.targets) {
        const cy = -8 + 13 * along(s.t, 80, LANDS - 250);
        for (const [dx, dy, r] of [[-8, 1, 4], [-2, -1, 6], [5, 0, 5], [10, 2, 3]]) disc(s.ctx, o.x + dx, cy + dy, r, '#3a3f55');
        for (const [dx, dy, r] of [[-4, -3, 3], [4, -2, 3]]) disc(s.ctx, o.x + dx, cy + dy, r, '#59607a');
        if (a >= 0 && a < 260 && a % 110 < 75) bolt(s.ctx, o.x, cy + 4, o.y, Math.floor(a / 55) + Math.round(o.x));
        bits(s.ctx, o.x, o.y - 2, a, ['#ffe066', '#ffffff'], 8, 46);
      }
      if (a >= 0 && a < 55) dot(s.ctx, -4, 0, 'rgba(255, 255, 255, 0.55)', s.wide + 8, 60);
    },
    shake: 2, dim: true, tint: '#ffe066',
    sounds: [[0, 'charge'], [LANDS, 'thunder']],
  },
  tornado: {
    effect: (s) => {
      const p = along(s.t, 150, LANDS);
      const gone = along(s.t, LANDS + 260, LANDS + AFTER);
      if (s.t < 150 || gone >= 1) return;
      const x0 = s.x + s.way * 12;
      for (const o of s.targets) {
        const x = x0 + (o.x - x0) * p;
        const tall = Math.round(22 * Math.min(1, 0.4 + p) * (1 - gone));
        for (let j = 0; j < tall; j++) {
          const half = 2 + j * 0.42;
          const sway = Math.sin(s.now / 70 + j / 3) * (1 + j / 9);
          dot(s.ctx, x - half + sway, o.y - j, j % 3 === 0 ? '#ffffff' : 'rgba(200, 216, 232, 0.75)', Math.round(half * 2), 1);
          const around = Math.cos(s.now / 45 + j);
          if (j % 4 === 1) dot(s.ctx, x + sway + around * (half + 1), o.y - j, '#6d483b', 2, 1);
        }
      }
    },
    lift: true, tint: '#dfe8f5',
    sounds: [[100, 'whoosh'], [450, 'whoosh']],
  },
  vines: {
    effect: (s) => {
      const x0 = s.x + s.way * 14;
      const sink = along(s.t, LANDS + 250, LANDS + AFTER);
      const thorn = (x: number, tall: number, lean: number) => {
        for (let j = 0; j < tall; j++) {
          const w = Math.max(1, Math.round(4 * (1 - j / tall)));
          const q = x + Math.sin(j / 4) * 2 + lean * j * 0.25;
          dot(s.ctx, q - w / 2 - 1, s.y - j, '#2f6b3a', w + 2, 1);
          dot(s.ctx, q - w / 2, s.y - j, '#63c74d', w, 1);
          if (j % 4 === 2) dot(s.ctx, q + (j % 8 === 2 ? w / 2 + 1 : -w / 2 - 2), s.y - j, '#c6e87a');
        }
      };
      for (const o of s.targets.slice(-1)) {
        const n = Math.max(1, Math.floor(Math.abs(o.x - x0) / 9));
        for (let i = 0; i < n; i++) {
          const up = along(s.t, 200 + ((LANDS - 250) * i) / n, 330 + ((LANDS - 250) * i) / n) * (1 - sink);
          if (up > 0) thorn(x0 + ((o.x - x0) * i) / n, Math.round(up * (5 + (i % 3) * 2)), 0);
        }
      }
      for (const o of s.targets) for (const k of [-1, 0, 1]) {
        const up = along(s.t, LANDS - 90, LANDS + 40) * (1 - sink);
        if (up > 0) thorn(o.x + k * 6, Math.round(up * (k ? 17 : 22)), -k);
      }
    },
    shake: 1, lift: true, tint: '#7bd35f',
    sounds: [[150, 'rumble'], [LANDS - 60, 'slash']],
  },
  // ---- the double question ----
  smite: {
    front: (s) => s.hold(SWORD_UP, 4, -20),
    effect: (s) => {
      if (s.t < 250 || s.t > LANDS + 390) return;
      const fall = along(s.t, 250, LANDS);
      for (const o of s.targets) {
        stamp(s.ctx, GREAT_SWORD, o.x - 4, -18 + (o.y + 4) * fall * fall);
        const r = age(s) / 12;
        if (r >= 0) for (let d = 3; d < 7; d++) for (const k of [-1, 1]) dot(s.ctx, o.x + k * (r + d), o.y - (d % 3), '#ffe9a8', 2, 1);
      }
    },
    shake: 3, dim: true, tint: '#ffe066',
    sounds: [[0, 'charge'], [LANDS, 'smite']],
  },
  meteor: {
    front: (s) => { if (s.t < LANDS) disc(s.ctx, s.x + s.way * 5, s.y - 22, 1.5 + (Math.floor(s.now / 60) % 2), '#e8652b'); },
    effect: (s) => {
      const p = along(s.t, 180, LANDS);
      for (const o of s.targets) {
        if (p > 0 && p < 1) {
          const q = p * p;
          const x = o.x - s.way * 70 * (1 - q);
          const y = -16 + (o.y + 8) * q;
          for (let i = 7; i > 0; i--) disc(s.ctx, x - s.way * i * 4, y - i * 2.6 + Math.sin(s.now / 35 + i), 7 - i * 0.7, i > 4 ? '#a22633' : i > 2 ? '#e8652b' : '#ffc825');
          disc(s.ctx, x, y, 7, '#3f2832');
          disc(s.ctx, x - 1, y - 1, 5, '#6d483b');
          dot(s.ctx, x - 3, y - 2, '#3f2832', 2);
          dot(s.ctx, x + 1, y + 1, '#3f2832', 3, 2);
        }
        blast(s.ctx, o.x, o.y - 8, age(s), 17);
      }
    },
    shake: 3, dim: true, lift: true, tint: '#ff8a3c',
    sounds: [[0, 'charge'], [250, 'whoosh'], [LANDS, 'boom'], [LANDS, 'smite']],
  },
  beam: {
    front: (s) => {
      const on = s.t > LANDS - 170;
      const r = on ? 5 : along(s.t, 0, LANDS - 200) * 5;
      const x = s.x + s.way * 10;
      const y = s.y - 10;
      if (s.t > LANDS + 360) return;
      // Sparks drawn in as it grows.
      if (!on) for (let i = 0; i < 8; i++) {
        const q = 1 - ((s.now / 320 + i / 8) % 1);
        dot(s.ctx, x + Math.cos(i * 0.8) * (4 + q * 14), y + Math.sin(i * 0.8) * (4 + q * 10), '#bff3ff');
      }
      disc(s.ctx, x, y, r + 1 + (Math.floor(s.now / 50) % 2), '#2f9fd6');
      disc(s.ctx, x, y, r, '#7fe3ff');
      disc(s.ctx, x, y, r * 0.6, '#ffffff');
    },
    effect: (s) => {
      if (s.t < LANDS - 170 || s.t > LANDS + 360) return;
      const thin = 1 - along(s.t, LANDS + 200, LANDS + 360);
      const fat = Math.floor(s.now / 40) % 2;
      const h = (n: number) => Math.max(1, Math.round((n + fat) * thin));
      ray(s, s.y - 10, 12, [[h(15), 'rgba(47, 159, 214, 0.55)'], [h(11), '#7fe3ff'], [h(6), '#ffffff']]);
      for (const o of s.targets) bits(s.ctx, o.x, o.y - 10, (s.now * 1.2) % 320, ['#ffffff', '#7fe3ff'], 10, 60, 2);
    },
    shake: 2, dim: true, tint: '#7fe3ff',
    sounds: [[0, 'charge'], [LANDS - 170, 'zap'], [LANDS, 'smite']],
  },
  dragon: {
    front: glow('#63c74d', '#ffffff'),
    effect: (s) => {
      if (s.t < 250) return;
      const end = s.way > 0 ? s.wide + 90 : -90;
      const x0 = s.x + s.way * 8;
      // It reaches the first of them just as the blow lands.
      const reach = s.targets.length ? s.targets[0].x : x0 + s.way * 90;
      const head = s.t < LANDS ? x0 + (reach - x0) * along(s.t, 250, LANDS) : reach + (end - reach) * along(s.t, LANDS, LANDS + AFTER);
      const wave = (x: number) => s.y - 13 + Math.sin(x / 11) * 5;
      for (let i = 20; i > 0; i--) {
        const x = head - s.way * (4 + i * 3.4);
        if ((x - x0) * s.way < 0) continue;
        const r = i > 15 ? (21 - i) * 0.7 : 4.2;
        disc(s.ctx, x, wave(x), r + 1, '#2f6b3a');
        disc(s.ctx, x, wave(x) + 0.5, r, i % 3 ? '#63c74d' : '#c6e87a');
        if (i % 3 === 0) dot(s.ctx, x - 1, wave(x) - r - 2, '#f7c948', 2);
      }
      stamp(s.ctx, DRAGON, head - 7, wave(head) - 5, s.way < 0);
      for (const o of s.targets) bits(s.ctx, o.x, o.y - 10, age(s), ['#f7c948', '#c6e87a', '#ffffff'], 14, 60, 2);
    },
    shake: 3, dim: true, lift: true, tint: '#c6e87a',
    sounds: [[0, 'charge'], [250, 'rumble'], [LANDS, 'smite']],
  },
  // ---- wrong answers ----
  flop: {
    front: bow,
    effect: (s) => {
      if (s.t < ARROW_OFF) return stamp(s.ctx, ARROW, s.way < 0 ? s.x - 17 : s.x + 6, s.y - 11, s.way < 0);
      const p = along(s.t, ARROW_OFF, LANDS - 100);
      stamp(s.ctx, ARROW, s.x + s.way * (8 + 34 * p) - 5, s.y - 11 + 10 * p * p, s.way < 0);
    },
    sounds: [[ARROW_OFF, 'bowShot']],
  },
  fizzle: {
    effect: (s) => {
      if (s.t < 420) for (const e of s.way > 0 ? [1, 4] : [-2, -5]) dot(s.ctx, s.x + e, s.y - 11, s.t % 120 < 60 ? '#ff9aa2' : '#ff3b4a', 2);
      else for (let i = 0; i < 5; i++) {
        const a = s.t - 420 - i * 70;
        if (a > 0 && a < 520) disc(s.ctx, s.x + s.way * 5 + Math.sin(a / 90 + i) * 3, s.y - 14 - a / 45, 1.5 + a / 220, i % 2 ? '#8b93a8' : '#c9cedb');
      }
    },
    sounds: [[0, 'charge'], [420, 'pageClose']],
  },
  trip: {
    go: 'trip',
    effect: (s) => { const a = s.t - 380; if (a > 0 && a < 260) for (const k of [-1, 1]) for (let i = 0; i < 3; i++) dot(s.ctx, s.x + s.way * 6 + k * (4 + a / 20 + i * 2), s.y - 1 - i, '#e8dcc0', 2, 1); },
    sounds: [[380, 'bonk']],
  },
};
