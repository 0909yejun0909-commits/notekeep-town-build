'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { MINIMAP_LAND, MINIMAP_TILE, getMinimapSource, type MinimapLayout } from '@/game/minimap';
import { useFontStyle } from '@/lib/displayPrefs';
import type { RoofColor, TownBiome } from '@/lib/types';
import styles from './Minimap.module.css';

// Longest side of the little map in CSS px.
const SIZE = 260;
// Labels in CSS px, by text style (lib/displayPrefs.ts): CuteFantasy is drawn on a 9px grid,
// the softer letters need a little more room to read.
const LABEL_FONTS: Record<string, [number, string]> = {
  pixel: [9, 'CuteFantasy, Tiny5, monospace'],
  mixed: [15, 'VT323, CuteFantasy, monospace'],
  smooth: [11, 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif'],
};
const LABEL_MAX = 72;
const STORE_KEY = 'notekeep.minimapOpen';

const GROUND: Record<TownBiome, Record<number, string>> = {
  forest: {
    [MINIMAP_TILE.grass]: '#5a9a3c',
    [MINIMAP_TILE.blocked]: '#2f5f34',
    [MINIMAP_TILE.road]: '#d2ab6e',
    [MINIMAP_TILE.water]: '#4a8fd0',
    [MINIMAP_TILE.plaza]: '#bdb39e',
  },
  snow: {
    [MINIMAP_TILE.grass]: '#e3ecf4',
    [MINIMAP_TILE.blocked]: '#6f8fa8',
    [MINIMAP_TILE.road]: '#b9a48a',
    [MINIMAP_TILE.water]: '#a6d4ef',
    [MINIMAP_TILE.plaza]: '#c6cad3',
  },
  desert: {
    [MINIMAP_TILE.grass]: '#e4c08a',
    [MINIMAP_TILE.blocked]: '#7d8f4a',
    [MINIMAP_TILE.road]: '#bf8650',
    [MINIMAP_TILE.water]: '#4aa3c8',
    [MINIMAP_TILE.plaza]: '#d6c4a0',
  },
};

const ROOF: Record<RoofColor, string> = { black: '#4a4258', blue: '#3e6fb0', red: '#c0463a' };

function loadOpen() {
  try {
    return localStorage.getItem(STORE_KEY) !== '0';
  } catch {
    return true;
  }
}

function saveOpen(open: boolean) {
  try {
    localStorage.setItem(STORE_KEY, open ? '1' : '0');
  } catch {}
}

// The part of the world the little map shows, as a layout of its own.
function cropped(l: MinimapLayout): MinimapLayout {
  const { x: ox, y: oy, w, h } = l.open;
  const cut = (from: Uint8Array) => {
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) out.set(from.subarray((y + oy) * l.w + ox, (y + oy) * l.w + ox + w), y * w);
    return out;
  };
  const move = <T extends { gx: number; gy: number }>(t: T): T => ({ ...t, gx: t.gx - ox, gy: t.gy - oy });
  return {
    ...l, w, h, tiles: cut(l.tiles), land: cut(l.land), open: { x: 0, y: 0, w, h },
    houses: l.houses.map(move), areas: l.areas.map(move), plots: [],
  };
}

// About one tile in six, scattered.
function speckle(x: number, y: number) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) % 6 === 0;
}

// `big`: the enlarged map, where land that isn't the player's is there but shaded out. On the
// little one it's left blank.
function drawLayout(layout: MinimapLayout, k: number, dpr: number, w: number, h: number, big: boolean) {
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d')!;
  const cell = (x: number, y: number, cw: number, ch: number) => {
    // Each cell ends exactly where the next begins, or see-through ones would show their seams.
    const x0 = Math.round(x * k);
    const y0 = Math.round(y * k);
    ctx.fillRect(x0, y0, Math.round((x + cw) * k) - x0, Math.round((y + ch) * k) - y0);
  };

  const palette = GROUND[layout.biome];
  ctx.fillStyle = palette[MINIMAP_TILE.grass];
  ctx.fillRect(0, 0, w, h);
  for (const kind of [MINIMAP_TILE.blocked, MINIMAP_TILE.plaza, MINIMAP_TILE.road, MINIMAP_TILE.water]) {
    ctx.fillStyle = palette[kind];
    for (let i = 0; i < layout.tiles.length; i++) {
      if (layout.tiles[i] === kind) cell(i % layout.w, Math.floor(i / layout.w), 1, 1);
    }
  }

  const landAt = (x: number, y: number) =>
    x < 0 || y < 0 || x >= layout.w || y >= layout.h ? MINIMAP_LAND.locked : layout.land[y * layout.w + x];
  if (big) {
    // Treetops, so the woods read as woods and not one flat colour.
    ctx.fillStyle = palette[MINIMAP_TILE.grass];
    for (let y = 0; y < layout.h; y++) {
      for (let x = 0; x < layout.w; x++) {
        if (landAt(x, y) !== MINIMAP_LAND.open && speckle(x, y)) cell(x, y, 1, 1);
      }
    }
  }
  for (let i = 0; i < layout.land.length; i++) {
    if (layout.land[i] === MINIMAP_LAND.open) continue;
    ctx.fillStyle = big ? (layout.land[i] === MINIMAP_LAND.forSale ? 'rgba(34, 30, 50, 0.62)' : 'rgba(24, 20, 37, 0.84)') : '#2b1c23';
    cell(i % layout.w, Math.floor(i / layout.w), 1, 1);
  }
  ctx.fillStyle = 'rgba(244, 228, 193, 0.28)';
  const thin = Math.max(1, Math.round(dpr));
  for (const p of layout.plots) {
    if (!p.forSale) continue;
    const [x, y, s] = [Math.round(p.gx * k), Math.round(p.gy * k), Math.round(p.size * k)];
    for (const [rx, ry, rw, rh] of [[x, y, s, thin], [x, y + s - thin, s, thin], [x, y, thin, s], [x + s - thin, y, thin, s]]) ctx.fillRect(rx, ry, rw, rh);
  }
  // A bright line where the player's land ends.
  ctx.fillStyle = '#ffe9b0';
  const edge = Math.max(1, Math.round((big ? 2 : 1) * dpr));
  for (let y = 0; y < layout.h; y++) {
    for (let x = 0; x < layout.w; x++) {
      if (landAt(x, y) !== MINIMAP_LAND.open) continue;
      const [l, t, r, b] = [x, y, x + 1, y + 1].map((n) => Math.round(n * k));
      const ends = (nx: number, ny: number) => (big || (nx >= 0 && ny >= 0 && nx < layout.w && ny < layout.h)) && landAt(nx, ny) !== MINIMAP_LAND.open;
      if (ends(x - 1, y)) ctx.fillRect(l, t, edge, b - t);
      if (ends(x + 1, y)) ctx.fillRect(r - edge, t, edge, b - t);
      if (ends(x, y - 1)) ctx.fillRect(l, t, r - l, edge);
      if (ends(x, y + 1)) ctx.fillRect(l, b - edge, r - l, edge);
    }
  }

  for (const house of layout.houses) {
    ctx.fillStyle = '#1f1418';
    cell(house.gx, house.gy, house.w, house.h);
    ctx.fillStyle = ROOF[house.roof];
    const inset = Math.min(0.5, 1 / k);
    cell(house.gx + inset, house.gy + inset, house.w - inset * 2, house.h - inset * 2);
  }

  drawLabels(ctx, layout, k, dpr, w, h, big);
  return out;
}

// Region (top-level folder) names go in the gap above each region, house (subfolder) names
// above or below their roof, nudged sideways if that is taken. A label with no free spot is
// left off; hovering a house still names it.
function drawLabels(ctx: CanvasRenderingContext2D, layout: MinimapLayout, k: number, dpr: number, w: number, h: number, big: boolean) {
  const taken: { x: number; y: number; w: number; h: number }[] = [];
  const free = (x: number, y: number, bw: number, bh: number) =>
    x >= 0 && y >= 0 && x + bw <= w && y + bh <= h &&
    !taken.some((t) => x < t.x + t.w && t.x < x + bw && y < t.y + t.h && t.y < y + bh);

  const fit = (text: string, max: number) => {
    if (ctx.measureText(text).width <= max) return text;
    for (let n = text.length - 1; n > 0; n--) {
      const cut = `${text.slice(0, n).trimEnd()}..`;
      if (ctx.measureText(cut).width <= max) return cut;
    }
    return '';
  };

  const pad = 2 * dpr;
  const [small, family] = LABEL_FONTS[document.documentElement.dataset.font ?? ''] ?? LABEL_FONTS.mixed;
  // The pixel letters only scale by whole numbers.
  const size = big ? (family.startsWith('CuteFantasy') ? small * 2 : Math.round(small * 1.35)) : small;
  const bh = Math.ceil(size * dpr + pad);

  // spots(bw): [left, top] in backing px, tried in order.
  const place = (raw: string, spots: (bw: number) => [number, number][], color: string) => {
    const text = fit(raw, LABEL_MAX * (big ? 2.5 : 1) * dpr);
    if (!text) return;
    const bw = ctx.measureText(text).width + pad * 2;
    for (const [left, top] of spots(bw)) {
      const x = Math.round(Math.min(Math.max(left, 0), w - bw));
      const y = Math.round(top);
      if (!free(x, y, bw, bh)) continue;
      taken.push({ x, y, w: bw, h: bh });
      ctx.strokeText(text, x + pad, y + bh / 2);
      ctx.fillStyle = color;
      ctx.fillText(text, x + pad, y + bh / 2);
      return;
    }
  };

  ctx.font = `${size * dpr}px ${family}`;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3 * dpr;
  ctx.strokeStyle = '#1f1418';

  // Whole backing pixels, so a label can sit flush against a roof without a sub-pixel overlap.
  const box = (house: MinimapLayout['houses'][number]) => {
    const x = Math.floor(house.gx * k);
    const y = Math.floor(house.gy * k);
    return { x, y, w: Math.ceil((house.gx + house.w) * k) - x, h: Math.ceil((house.gy + house.h) * k) - y };
  };
  for (const house of layout.houses) taken.push(box(house));
  for (const house of layout.houses) {
    const b = box(house);
    const left = b.x;
    const right = b.x + b.w;
    const above = b.y - bh;
    const below = b.y + b.h;
    place(house.name, (bw) => {
      const xs = [(left + right - bw) / 2, left, right - bw, left - bw / 2, right - bw / 2];
      return [above, below].flatMap((y) => xs.map((x) => [x, y] as [number, number]));
    }, '#fff7e6');
  }
  if (layout.areas.length > 1) {
    for (const a of layout.areas) {
      const cx = (a.gx + a.w / 2) * k;
      const top = a.gy * k - bh;
      place(a.name.toUpperCase(), (bw) => [0, 1, 2, 3, 4, 5].map((i) => [cx - bw / 2, top - i * pad] as [number, number]), '#f7c948');
    }
  }
}

type MapView = { layout: MinimapLayout; w: number; h: number; big: boolean };

// One map: its picture, redrawn when the town changes, with the player and friends moving on top.
function MapCanvas({ view, onHover }: { view: MapView; onHover: (house: string | null) => void }) {
  const { layout, w, h, big } = view;
  const canvas = useRef<HTMLCanvasElement>(null);
  const backdrop = useRef<HTMLCanvasElement | null>(null);
  const [fontsReady, setFontsReady] = useState(0);
  const fontStyle = useFontStyle();

  useEffect(() => {
    document.fonts?.ready.then(() => setFontsReady((n) => n + 1));
  }, []);

  useLayoutEffect(() => {
    const el = canvas.current!;
    const dpr = window.devicePixelRatio || 1;
    el.width = Math.round(w * dpr);
    el.height = Math.round(h * dpr);
    backdrop.current = drawLayout(layout, el.width / layout.w, dpr, el.width, el.height, big);
  }, [layout, w, h, big, fontsReady, fontStyle]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const source = getMinimapSource();
      const el = canvas.current;
      const bg = backdrop.current;
      if (!source || !el || !bg || bg.width !== el.width) return;
      const { player, view: seen, peers } = source.frame();
      // The little map starts at the corner of the player's land.
      const [ox, oy] = big ? [0, 0] : [source.layout.open.x, source.layout.open.y];
      const ctx = el.getContext('2d')!;
      const k = el.width / layout.w;
      const dpr = window.devicePixelRatio || 1;
      const zoom = big ? 1.6 : 1;
      ctx.drawImage(bg, 0, 0);

      ctx.strokeStyle = 'rgba(255, 247, 230, 0.85)';
      ctx.lineWidth = Math.max(1, Math.round(dpr));
      ctx.strokeRect(
        Math.round((seen.x - ox) * k) + 0.5 * ctx.lineWidth,
        Math.round((seen.y - oy) * k) + 0.5 * ctx.lineWidth,
        Math.round(seen.w * k) - ctx.lineWidth,
        Math.round(seen.h * k) - ctx.lineWidth,
      );

      const dot = (x: number, y: number, r: number, fill: string) => {
        for (const [radius, color] of [[r, '#1f1418'], [r - 1, fill]] as [number, string][]) {
          ctx.beginPath();
          ctx.arc((x - ox) * k, (y - oy) * k, radius * dpr, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      };
      for (const p of peers) dot(p.x, p.y, 3 * zoom, '#7fc8f0');

      const pulse = (performance.now() % 1200) / 1200;
      ctx.beginPath();
      ctx.arc((player.x - ox) * k, (player.y - oy) * k, (3 + pulse * 6) * zoom * dpr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(247, 201, 72, ${1 - pulse})`;
      ctx.lineWidth = 1.5 * dpr;
      ctx.stroke();
      dot(player.x, player.y, 4 * zoom, '#f7c948');
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [layout, big]);

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const gx = ((e.clientX - r.left) / r.width) * layout.w;
    const gy = ((e.clientY - r.top) / r.height) * layout.h;
    const house = layout.houses.find((b) => gx >= b.gx && gy >= b.gy && gx < b.gx + b.w && gy < b.gy + b.h);
    onHover(house?.name ?? null);
  };

  return (
    <canvas ref={canvas} className={styles.map} style={{ width: w, height: h }} onPointerMove={onMove} onPointerLeave={() => onHover(null)} />
  );
}

export default function Minimap() {
  const [layout, setLayout] = useState<MinimapLayout | null>(null);
  const [open, setOpen] = useState(true);
  // Enlarged, in the middle of the screen. The player can still walk about under it.
  const [big, setBig] = useState(false);
  const [place, setPlace] = useState('');
  const [hovered, setHovered] = useState<string | null>(null);
  const [screen, setScreen] = useState({ w: 1280, h: 800 });

  const little = useMemo<MapView | null>(() => {
    if (!layout) return null;
    const crop = cropped(layout);
    const scale = SIZE / Math.max(crop.w, crop.h);
    return { layout: crop, w: Math.round(crop.w * scale), h: Math.round(crop.h * scale), big: false };
  }, [layout]);
  const large = useMemo<MapView | null>(() => {
    if (!layout) return null;
    const scale = Math.min((screen.w * 0.9 - 24) / layout.w, (screen.h * 0.88 - 90) / layout.h);
    return { layout, w: Math.round(layout.w * scale), h: Math.round(layout.h * scale), big: true };
  }, [layout, screen]);

  useEffect(() => {
    setOpen(loadOpen());
    const fit = () => setScreen({ w: window.innerWidth, h: window.innerHeight });
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (big && e.key === 'Escape') {
        // Just the map: not also whatever's open under it.
        e.preventDefault();
        e.stopImmediatePropagation();
        return setBig(false);
      }
      if (e.key !== 'm' && e.key !== 'M') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (!getMinimapSource()) return;
      if (big) return setBig(false);
      setOpen((o) => {
        saveOpen(!o);
        return !o;
      });
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [big]);

  useEffect(() => {
    let raf = 0;
    let shown: MinimapLayout | null = null;
    let where = '';
    let gone = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const source = getMinimapSource();
      const next = source?.layout ?? null;
      if (next !== shown) {
        shown = next;
        gone = performance.now();
        setLayout(next);
      }
      if (!source) {
        // Gone indoors, not just the town being redrawn: the big map doesn't wait outside.
        if (performance.now() - gone > 600) setBig(false);
        return;
      }
      const { player } = source.frame();
      const area = source.layout.areas.find(
        (a) => player.x >= a.gx && player.y >= a.gy && player.x < a.gx + a.w && player.y < a.gy + a.h,
      );
      const name = area?.name ?? source.layout.townName;
      if (name !== where) {
        where = name;
        setPlace(name);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!layout || !little || !large) return null;

  const toggle = () => {
    saveOpen(!open);
    setOpen(!open);
  };

  return (
    <>
      <div className={styles.corner} style={{ top: 16 }}>
        <div className={styles.plank}>
          <button
            className={styles.header}
            aria-expanded={open}
            title={open ? 'Hide map (M)' : 'Show map (M)'}
            // Blur so Space, the game's talk/interact key, can't re-press a focused button.
            onClick={(e) => {
              e.currentTarget.blur();
              toggle();
            }}
          >
            <span className={styles.place}>{open && hovered && !big ? hovered : place}</span>
            <span className={styles.chevron}>{open ? '-' : '+'}</span>
          </button>
          {open && (
            <button
              className={styles.enlarge}
              title="Click to enlarge"
              aria-label="Enlarge the map"
              data-minimap
              onClick={(e) => {
                e.currentTarget.blur();
                setHovered(null);
                setBig(true);
              }}
            >
              <MapCanvas view={little} onHover={setHovered} />
            </button>
          )}
        </div>
      </div>
      {big && (
        <div className={styles.backdrop} data-bigmap onClick={() => setBig(false)}>
          <div className={styles.bigPlank} role="dialog" aria-label="Map" onClick={(e) => e.stopPropagation()}>
            <div className={styles.bigHead}>
              <span className={styles.place}>{hovered ?? layout.townName}</span>
              <button className={styles.close} aria-label="Close the map" title="Close (Esc)" onClick={() => setBig(false)}>
                X
              </button>
            </div>
            <MapCanvas view={large} onHover={setHovered} />
            <div className={styles.legend}>
              <span><i style={{ background: '#f7c948' }} />You</span>
              <span><i style={{ background: '#7fc8f0' }} />Friends</span>
              <span><i className={styles.sale} />Land for sale</span>
              <span><i style={{ background: '#1b1a2b' }} />Not reached yet</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
