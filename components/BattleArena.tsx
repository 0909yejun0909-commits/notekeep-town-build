'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { sfx } from '@/game/audio/sfx';
import { BIOME_GROUND, loadTownBiome } from '@/lib/biome';
import { DEFAULT_APPEARANCE } from '@/lib/characterCatalog';
import { wornLayerKeys } from '@/lib/outfitLayers';
import { RIVALS } from '@/lib/rivals';
import type { Battle } from '@/lib/multiplayer/battle';
import { LANDS, champion, healthAfter, healthBefore, maxHealth, strikes, wounds, type Strike } from '@/lib/multiplayer/fight';
import styles from './BattleArena.module.css';

// The fight over a quiz battle: you on the left, everyone else on the right, trading blows each time an answer
// is shown. What happens comes from the scores (lib/multiplayer/fight.ts); this only draws it. The picture is
// a small canvas in art pixels scaled up whole; bars and numbers are page text laid over it.

const TALL = 42; // the stage's height in art pixels
const GROUND = 37; // where feet stand
const SHOWN = 5; // foes with room on the stage
const FPS = 10;
const KO = 250; // after the last answer: the winner sets off
const SHOT = 250; // into a blow, the arrow's let go

type Art = string[];
const INK: Record<string, string> = { o: '#262b44', w: '#dfe8f5', s: '#9fb0cc', g: '#f7c948', G: '#c8964f', b: '#6d483b', y: '#ffe9a8', r: '#e43b44', k: '#f4e4c1' };
const SWORD_UP: Art = ['.oo..', 'owso.', 'owso.', 'owso.', 'owso.', 'owso.', 'owso.', 'owso.', 'gggg.', '.bb..', '.bb..', '.gg..'];
const SWORD_TILT: Art = ['.......ooo', '......owwo', '.....owwso', '....owwso.', '...owwso..', 'g.owwso...', '.ggwso....', '..ggo.....', '.bb.g.....', 'gb........'];
const SWORD_OUT: Art = ['...g........', '...goooooo..', 'gbbgwwwwwwo.', 'gbbgsssssswo', '...goooooo..', '...g........'];
const BOW: Art = ['bb....', 'kbb...', 'k.bb..', 'k..bb.', 'k...b.', 'k...bb', 'k...b.', 'k..bb.', 'k.bb..', 'kbb...', 'bb....'];
const BOW_DRAWN: Art = ['..bb..', '.k.bb.', '.k..b.', 'k...bb', 'k....b', 'k....b', 'k....b', 'k...bb', '.k..b.', '.k.bb.', '..bb..'];
const ARROW: Art = ['r.......o..', 'rbbbbbbbswo', 'r.......o..'];
const GREAT_SWORD: Art = ['...oo...', '...bb...', '...bb...', 'GggggggG', '.GgyygG.', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '..gyyg..', '...gg...'];
const STAR: Art = ['.y.', 'yyy', '.y.'];

function stamp(ctx: CanvasRenderingContext2D, art: Art, x: number, y: number, flip = false) {
  const w = art[0].length;
  art.forEach((row, j) => [...row].forEach((c, i) => {
    if (!INK[c]) return;
    ctx.fillStyle = INK[c];
    ctx.fillRect(Math.round(x) + (flip ? w - 1 - i : i), Math.round(y) + j, 1, 1);
  }));
}

// The sheets the town has loaded already, bottom layer first.
function sheets(battle: Battle, id: string): CanvasImageSource[] {
  const textures = (window as any).__game?.textures;
  const loaded = (key: string) => !!textures?.exists(key);
  if (battle.solo && id in RIVALS) return loaded(id) ? [textures.get(id).getSourceImage()] : [];
  const look = battle.players.find((p) => p.id === id)?.look;
  return ['player', ...wornLayerKeys(loaded, look ?? DEFAULT_APPEARANCE, look?.skin ?? null)].filter(loaded).map((key) => textures.get(key).getSourceImage());
}

type Spot = { id: string; x: number; y: number; flip: boolean };
function stand(me: string | null, foes: string[], wide: number): Spot[] {
  const gap = Math.min(34, (wide * 0.5) / Math.max(1, foes.length));
  const mid = wide * (foes.length > 2 ? 0.72 : 0.79);
  return [
    ...(me ? [{ id: me, x: Math.round(wide * 0.21), y: GROUND, flip: false }] : []),
    ...foes.map((id, i) => ({ id, x: Math.round(mid + (i - (foes.length - 1) / 2) * gap), y: GROUND - (i % 2) * 3, flip: true })),
  ];
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function BattleArena({ battle, me }: { battle: Battle; me: string | null }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ wide: 200, scale: 4 });
  useLayoutEffect(() => {
    const fit = () => {
      const scale = window.innerHeight >= 760 ? 4 : 3;
      if (box.current) setSize({ wide: Math.ceil(box.current.clientWidth / scale), scale });
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(box.current!);
    window.addEventListener('resize', fit);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  const n = battle.question?.n ?? 0;
  const { phase, count } = battle;
  const double = !!battle.question?.double;
  const ids = battle.players.map((p) => p.id);
  const still = battle.scores.length ? new Set(battle.scores.map((s) => s.id)) : new Set(ids);
  const mine = me && still.has(me) ? me : null;
  const foes = ids.filter((id) => id !== me && still.has(id));
  const spots = useMemo(() => stand(mine, foes.slice(0, SHOWN), size.wide), [mine, foes.join(), size.wide]);

  const plan = useMemo(() => (phase === 'reveal' ? strikes(battle.scores, me ?? '', double) : []), [phase, n, battle.scores]);
  const hurts = useMemo(() => wounds(battle.scores, plan, count), [plan]);
  const winner = phase === 'end' && !battle.why ? champion(battle.scores) : null;
  const fallen = winner ? battle.scores.filter((s) => s.id !== winner).map((s) => s.id) : [];

  // Who's been hurt so far in this showing, for the bars and the numbers; the sounds go with them.
  const beat = `${phase}-${n}`;
  const [landed, setLanded] = useState<{ beat: string; ids: string[] }>({ beat: '', ids: [] });
  const started = useRef({ beat: '', at: 0 });
  if (started.current.beat !== beat) started.current = { beat, at: performance.now() };
  const felled = winner && landed.beat === beat;
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const land = (id: string) => setLanded((l) => ({ beat, ids: l.beat === beat ? [...l.ids, id] : [id] }));
    for (const s of plan) {
      if (s.blow === 'sword') at(s.lands - 90, () => sfx('slash'));
      else if (s.blow === 'smite') at(s.lands, () => sfx('smite'));
      else at(s.at + SHOT, () => sfx('bowShot'));
      if (s.blow === 'miss') at(s.lands, () => land(`miss ${s.from}`));
    }
    for (const w of hurts) at(w.at, () => { land(w.id); sfx('hit'); });
    if (winner) {
      at(KO + LANDS - 90, () => sfx('slash'));
      at(KO + LANDS, () => { sfx('hit'); fallen.forEach(land); });
      at(KO + LANDS + 350, () => sfx('fanfare'));
    }
    return () => timers.forEach(clearTimeout);
  }, [beat, plan]);

  const health = (id: string) => {
    if (battle.scores.length === 0) return maxHealth(count, still.size);
    if (felled && fallen.includes(id)) return 0;
    const before = phase === 'reveal' && !(landed.beat === beat && landed.ids.includes(id));
    return (before ? healthBefore : healthAfter)(battle.scores, id, count);
  };

  // The drawing loop reads what it needs from here, so it never has to restart mid-blow.
  const scene = { spots, plan, hurts, winner, fallen, phase, double, me, ready: [...battle.picked, ...(battle.choice !== null && me ? [me] : [])], shake: 0 };
  const live = useRef(scene);
  live.current = scene;
  const art = useMemo(() => new Map(ids.map((id) => [id, sheets(battle, id)])), [battle.id, ids.join()]);
  useEffect(() => {
    const ctx = canvas.current!.getContext('2d')!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ground = BIOME_GROUND[loadTownBiome()];
    const body = document.createElement('canvas');
    body.width = body.height = 64;
    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      paint(ctx, body, size.wide, ground, live.current, art, performance.now() - started.current.at, calm);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [size.wide, art]);

  const top = maxHealth(count, still.size);
  const nameOf = (id: string) => battle.players.find((p) => p.id === id)?.name ?? '';
  const at = (id: string): CSSProperties => {
    const s = spots.find((o) => o.id === id);
    return s ? { left: s.x * size.scale, top: (s.y - 22) * size.scale } : { display: 'none' };
  };
  // Numbers pop up over the head, clear of the bar above it.
  const over = (id: string): CSSProperties => {
    const s = spots.find((o) => o.id === id);
    return s ? { left: s.x * size.scale, top: (s.y - (foes.length > 1 ? 16 : 19)) * size.scale } : { display: 'none' };
  };
  const bar = (id: string) => {
    const part = health(id) / top;
    return (
      <span className={`${styles.health} ${part <= 0.25 ? styles.low : ''}`}>
        <i style={{ width: `${part * 100}%` }} />
        <em style={{ width: `${part * 100}%` }} />
      </span>
    );
  };
  const plate = (id: string, side: string) => (
    <div className={`${styles.plate} ${side}`}>
      <span className={styles.who}>
        <span className={styles.name}>{nameOf(id)}</span>
        <span>{health(id)}</span>
      </span>
      {bar(id)}
    </div>
  );

  return (
    <div ref={box} className={styles.arena} data-battle-arena data-beat={beat} style={{ height: TALL * size.scale }} aria-hidden="true">
      <canvas ref={canvas} width={size.wide} height={TALL} style={{ width: size.wide * size.scale, height: TALL * size.scale }} />
      {mine && plate(mine, styles.left)}
      {foes.length === 1 && plate(foes[0], styles.rightSide)}
      {foes.length > 1 && foes.slice(0, SHOWN).map((id) => (
        <div key={id} className={styles.tag} style={at(id)}>
          <span className={styles.name}>{nameOf(id)}</span>
          {bar(id)}
        </div>
      ))}
      {foes.length > SHOWN && <span className={styles.more}>+{foes.length - SHOWN} more</span>}
      {phase === 'ask' && double && <span key={beat} className={styles.shout}>Double points!</span>}
      {landed.beat === beat && phase === 'reveal' && (
        <>
          {hurts.filter((w) => landed.ids.includes(w.id)).map((w) => (
            <b key={`${beat} ${w.id}`} className={`${styles.hurt} ${double ? styles.gold : ''} ${foes.length > 1 ? styles.small : ''}`} style={over(w.id)} data-hurt={w.id}>-{w.amount}</b>
          ))}
          {plan.filter((s) => landed.ids.includes(`miss ${s.from}`)).map((s) => (
            <b key={`${beat} miss ${s.from}`} className={styles.miss} style={over(s.from)}>miss</b>
          ))}
        </>
      )}
      {felled && <span className={styles.ko}>K.O.!</span>}
    </div>
  );
}

type Scene = { spots: Spot[]; plan: Strike[]; hurts: { id: string; at: number }[]; winner: string | null; fallen: string[]; phase: Battle['phase']; double: boolean; me: string | null; ready: string[] };

function paint(ctx: CanvasRenderingContext2D, body: HTMLCanvasElement, wide: number, ground: string, s: Scene, art: Map<string, CanvasImageSource[]>, t: number, calm: boolean) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = false;
  const now = performance.now();

  // The sky goes gold for the question worth double.
  const gold = s.double && s.phase !== 'end';
  const [sky, low, cloud, hill] = gold ? ['#e8863f', '#f7c24a', '#ffe9a8', '#a4562f'] : ['#63c0ea', '#a9e0f2', '#ffffff', '#4f9a7a'];
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, wide, TALL);
  ctx.fillStyle = low;
  ctx.fillRect(0, 17, wide, TALL);
  for (let x = 0; x < wide; x += 2) ctx.fillRect(x, 16, 1, 1);
  ctx.fillStyle = cloud;
  for (let i = 0; i < 5; i++) {
    const x = ((i * 53 + now / 900) % (wide + 30)) - 20;
    const y = 12 + ((i * 7) % 9);
    ctx.fillRect(Math.round(x), y, 14, 2);
    ctx.fillRect(Math.round(x) + 3, y - 2, 7, 2);
  }
  ctx.fillStyle = hill;
  for (let x = 0; x < wide; x++) {
    const h = Math.round(4 + 2.5 * Math.sin(x / 17) + 1.5 * Math.sin(x / 7 + 2));
    ctx.fillRect(x, 31 - h, 1, h + 1);
  }
  const big = [...s.plan.filter((p) => p.blow === 'smite' || p.blow === 'sword').map((p) => ({ at: p.lands, by: p.blow === 'smite' ? 2 : 1 })), ...(s.winner ? [{ at: KO + LANDS, by: 2 }] : [])]
    .find((b) => t >= b.at && t < b.at + 260);
  if (big && !calm) ctx.translate(Math.floor(now / 40) % 2 ? big.by : -big.by, 0);
  ctx.fillStyle = ground;
  ctx.fillRect(-4, 31, wide + 8, TALL - 31);
  ctx.fillStyle = 'rgba(24, 20, 37, 0.14)';
  for (let x = 2; x < wide; x += 9) ctx.fillRect(x + ((x * 7) % 5), 33 + ((x * 5) % 8), 2, 1);

  const at = (id: string) => s.spots.find((o) => o.id === id);
  // Where somebody strikes at: the nearest of the ones they're fighting who is on the stage.
  const aim = (p: { to: string[]; from: string }, from: Spot) => {
    const on = p.to.map(at).filter((o): o is Spot => !!o).sort((a, b) => Math.abs(a.x - from.x) - Math.abs(b.x - from.x));
    return on.length ? on : null;
  };
  const late: (() => void)[] = [];

  for (const who of [...s.spots].sort((a, b) => a.y - b.y)) {
    const way = who.flip ? -1 : 1;
    const own = s.winner === who.id ? { from: who.id, to: s.fallen, blow: 'sword' as const, at: KO, lands: KO + LANDS } : s.plan.find((p) => p.from === who.id);
    const since = own ? t - own.at : -1;
    const busy = own && since >= 0 && since < LANDS + 450;
    const wound = s.hurts.find((w) => w.id === who.id);
    const sore = wound ? t - wound.at : s.fallen.includes(who.id) ? t - KO - LANDS : -1;
    const down = s.fallen.includes(who.id) && sore >= 0;
    const targets = own ? aim(own, who) : null;
    let { x, y } = who;
    let walking = false;

    if (busy && own.blow === 'sword' && targets) {
      const reach = targets[0].x - way * 15;
      const go = since < LANDS - 120 ? clamp(since / (LANDS - 120)) : 1 - clamp((since - LANDS - 100) / 350);
      x += (reach - x) * go;
      walking = go > 0 && go < 1;
    }
    if (sore >= 0 && sore < 300 && !down) x -= way * Math.round(4 * (1 - sore / 300));
    if (s.winner === who.id && since >= LANDS + 450) y -= Math.round(Math.abs(Math.sin(t / 170)) * 5);

    // Themselves, put together off to the side so they can flash and fall over as one.
    const b = body.getContext('2d')!;
    b.globalCompositeOperation = 'source-over';
    b.clearRect(0, 0, 64, 64);
    b.imageSmoothingEnabled = false;
    const frame = Math.floor(now / (1000 / FPS) + who.x) % 6;
    const layers = art.get(who.id) ?? [];
    for (const img of layers) b.drawImage(img, (down ? 0 : frame) * 64, (walking ? 4 : 1) * 64, 64, 64, 0, 0, 64, 64);
    if (layers.length === 0) {
      for (const [c, fx, fy, fw, fh] of [['#f0c090', 28, 23, 8, 8], [who.flip ? '#4f7fc4' : '#a4402a', 27, 31, 10, 6], ['#4a3428', 28, 37, 8, 3]] as const) {
        b.fillStyle = c;
        b.fillRect(fx, fy, fw, fh);
      }
    }
    if (sore >= 0 && sore < 240 && Math.floor(sore / 60) % 2 === 0) {
      b.globalCompositeOperation = 'source-atop';
      b.fillStyle = '#fff';
      b.fillRect(0, 0, 64, 64);
    }
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (who.flip) ctx.scale(-1, 1);
    if (down) {
      // Over backwards, a quarter turn.
      const over = sore > 160;
      if (over) { ctx.translate(-4, -5); ctx.rotate(-Math.PI / 2); ctx.drawImage(body, -32, -32); }
      else ctx.drawImage(body, -34, -42);
    } else ctx.drawImage(body, -32, -40);
    ctx.restore();

    if (down) {
      if (sore > 160) for (let i = 0; i < 3; i++) {
        const a = now / 260 + (i * Math.PI * 2) / 3;
        late.push(() => stamp(ctx, STAR, x - way * 9 + Math.cos(a) * 6 - 1, y - 14 + Math.sin(a) * 2));
      }
      continue;
    }

    // What's in their hands.
    const hand = (a: Art, dx: number, dy: number) => stamp(ctx, a, x + (who.flip ? -dx - a[0].length : dx), y + dy, who.flip);
    if (busy && own.blow === 'sword') {
      hand(since < LANDS - 90 ? SWORD_TILT : SWORD_OUT, 4, since < LANDS - 90 ? -17 : -11);
      if (since >= LANDS - 90 && since < LANDS + 90) late.push(() => {
        for (let a = -1.25; a < 1; a += 0.07) for (const r of [13, 14, 16]) {
          ctx.fillStyle = r === 14 ? '#ffffff' : '#bfe6ff';
          ctx.fillRect(Math.round(x + way * (3 + Math.cos(a) * r)), Math.round(y - 9 + Math.sin(a) * r), 1, 1);
        }
      });
    } else if (busy && own.blow === 'smite') {
      hand(SWORD_UP, 4, -20);
      const fall = clamp((since - 200) / (LANDS - 200));
      if (targets && since > 200 && since < LANDS + 380) late.push(() => {
        for (const o of targets) {
          const sy = since < LANDS ? -18 + (o.y - 14 + 18) * fall * fall : o.y - 14;
          stamp(ctx, GREAT_SWORD, o.x - 4, sy);
          if (since >= LANDS) {
            const r = (since - LANDS) / 12;
            ctx.fillStyle = '#ffe9a8';
            for (let d = 3; d < 7; d++) for (const k of [-1, 1]) ctx.fillRect(Math.round(o.x + k * (r + d)), o.y - (d % 3), 2, 1);
          }
        }
      });
    } else if (busy && since < LANDS) {
      hand(since < SHOT ? BOW_DRAWN : BOW, 4, -15);
      const sx = x + way * 8;
      const shots = own.blow === 'volley' ? [0, 90, 180] : [0];
      if (since < SHOT) late.push(() => stamp(ctx, ARROW, who.flip ? sx - 9 : sx - 2, y - 11, who.flip));
      else late.push(() => {
        for (const wait of shots) {
          const p = clamp((since - SHOT - wait) / (LANDS - SHOT - 180));
          if (p <= 0 || (p >= 1 && own.blow !== 'miss')) continue;
          for (const o of own.blow === 'miss' ? [{ x: sx + way * 34, y: who.y }] : targets ?? []) {
            const ax = sx + (o.x - sx) * p;
            const ay = own.blow === 'miss' ? y - 11 + 10 * p * p : y - 10 + (o.y - y) * p - Math.sin(p * Math.PI) * (wait ? 5 + wait / 30 : 6);
            stamp(ctx, ARROW, ax - 5, ay, who.flip);
          }
        }
      });
    } else if (own?.blow === 'miss' && since >= LANDS && s.phase === 'reveal') {
      late.push(() => stamp(ctx, ARROW, x + way * 42 - 5, y - 1, who.flip));
    } else if (s.winner === who.id) {
      hand(SWORD_UP, 4, -19);
    } else if (s.phase === 'ask' && s.ready.includes(who.id)) {
      // Answered: sword up and waiting.
      hand(SWORD_UP, 4, -18);
    }
  }
  late.forEach((f) => f());
}
