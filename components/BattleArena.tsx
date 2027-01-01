'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { sfx } from '@/game/audio/sfx';
import { BIOME_GROUND, loadTownBiome } from '@/lib/biome';
import { DEFAULT_APPEARANCE } from '@/lib/characterCatalog';
import { wornLayerKeys } from '@/lib/outfitLayers';
import { RIVALS } from '@/lib/rivals';
import type { Battle } from '@/lib/multiplayer/battle';
import { LANDS, champion, finisher, healthAfter, healthBefore, maxHealth, strikes, wounds } from '@/lib/multiplayer/fight';
import { MOVES } from './battleMoves';
import { GROUND, KO, TALL, paint, type Spot } from './battlePaint';
import styles from './BattleArena.module.css';

// The fight over a quiz battle: you on the left, everyone else on the right, trading blows each time an answer
// is shown. What happens comes from the scores (lib/multiplayer/fight.ts); this only shows it. The picture
// (battlePaint.ts, battleMoves.ts) is a small canvas in art pixels scaled up whole; bars and numbers are page text laid over it.

const SHOWN = 5; // foes with room on the stage

// The sheets the town has loaded already, bottom layer first.
function sheets(battle: Battle, id: string): CanvasImageSource[] {
  const textures = (window as any).__game?.textures;
  const loaded = (key: string) => !!textures?.exists(key);
  if (battle.solo && id in RIVALS) return loaded(id) ? [textures.get(id).getSourceImage()] : [];
  const look = battle.players.find((p) => p.id === id)?.look;
  return ['player', ...wornLayerKeys(loaded, look ?? DEFAULT_APPEARANCE, look?.skin ?? null)].filter(loaded).map((key) => textures.get(key).getSourceImage());
}

function stand(me: string | null, foes: string[], wide: number): Spot[] {
  const gap = Math.min(34, (wide * 0.5) / Math.max(1, foes.length));
  const mid = wide * (foes.length > 2 ? 0.72 : 0.79);
  return [
    ...(me ? [{ id: me, x: Math.round(wide * 0.21), y: GROUND, flip: false }] : []),
    ...foes.map((id, i) => ({ id, x: Math.round(mid + (i - (foes.length - 1) / 2) * gap), y: GROUND - (i % 2) * 3, flip: true })),
  ];
}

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

  const plan = useMemo(() => (phase === 'reveal' ? strikes(battle.scores, me ?? '', { battle: battle.id, n, double }) : []), [phase, n, battle.scores]);
  const hurts = useMemo(() => wounds(battle.scores, plan, count), [plan]);
  const missed = new Set(battle.scores.filter((s) => s.gain === 0).map((s) => s.id));
  const winner = phase === 'end' && !battle.why ? champion(battle.scores) : null;
  const finish = finisher(battle.id);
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
      for (const [ms, name] of MOVES[s.move].sounds) at(s.at + ms, () => sfx(name));
      if (missed.has(s.from)) at(s.lands, () => land(`miss ${s.from}`));
    }
    for (const w of hurts) at(w.at, () => { land(w.id); sfx('hit'); });
    if (winner) {
      for (const [ms, name] of MOVES[finish].sounds) at(KO + ms, () => sfx(name));
      at(KO + LANDS, () => { sfx('hit'); fallen.forEach(land); });
      at(KO + LANDS + 400, () => sfx('fanfare'));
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
  const scene = { spots, plan, hurts, winner, finish, fallen, asking: phase === 'ask', gold: double && phase !== 'end', ready: [...battle.picked, ...(battle.choice !== null && me ? [me] : [])] };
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
      const now = performance.now();
      paint(ctx, body, size.wide, ground, live.current, art, now - started.current.at, now, calm);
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
