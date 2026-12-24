'use client';

import { useEffect, useRef } from 'react';
import { useTravel } from '@/lib/multiplayer/travel';
import styles from './TeleportOverlay.module.css';

// The tunnel of stars between two worlds (lib/multiplayer/travel.ts). Drawn small and scaled up
// by whole pixels, so it matches the town. A round window in it closes when leaving and opens
// on the world arrived in.
const PX = 5;
const COLORS = ['#ffffff', '#b9ecff', '#7fd8ff', '#d9b8ff', '#ffe066'];
const TURN_MS = 550;

export default function TeleportOverlay() {
  const { phase, label, sealed } = useTravel();
  const canvas = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(phase);
  const since = useRef(0);
  if (phaseRef.current !== phase) {
    phaseRef.current = phase;
    since.current = sealed ? -TURN_MS : performance.now();
  }
  const shown = phase === 'tunnel' || phase === 'in';

  useEffect(() => {
    if (!shown) return;
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stars = Array.from({ length: 150 }, (_, i) => ({ a: Math.random() * Math.PI * 2, z: Math.random(), v: 0.35 + Math.random() * 0.5, c: COLORS[i % COLORS.length] }));
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = Math.ceil(window.innerWidth / PX);
      const h = Math.ceil(window.innerHeight / PX);
      if (el.width !== w || el.height !== h) [el.width, el.height] = [w, h];
      const [cx, cy] = [w / 2, h / 2];
      const far = Math.hypot(cx, cy);
      const t = Math.min(1, (now - since.current) / TURN_MS);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#171329';
      ctx.fillRect(0, 0, w, h);
      // Rings of deeper colour toward the middle, drifting outward.
      for (let i = 0; i < 6; i++) {
        const r = (((i + (calm ? 0 : (now / 900) % 1)) / 6) ** 1.8) * far;
        ctx.strokeStyle = i % 2 ? '#2a2350' : '#231d44';
        ctx.lineWidth = Math.max(1, r * 0.12);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (const s of stars) {
        if (!calm) s.z += s.v * dt * (0.4 + s.z * 1.6);
        if (s.z > 1) Object.assign(s, { z: 0.02, a: Math.random() * Math.PI * 2 });
        const d = s.z ** 2 * far;
        const len = 1 + s.z * s.z * 16;
        const [ux, uy] = [Math.cos(s.a), Math.sin(s.a)];
        ctx.fillStyle = s.c;
        for (let k = 0; k < len; k++) ctx.fillRect(Math.round(cx + ux * (d + k)), Math.round(cy + uy * (d + k)), 1, 1);
      }
      // The window: closing on the way out, opening on arrival.
      const open = phaseRef.current === 'in' ? t * t : 1 - (1 - (1 - t)) ** 0.6;
      const hole = phaseRef.current === 'in' ? open * (far + 4) : Math.max(0, open) * (far + 4);
      if (hole > 0.5) {
        ctx.fillStyle = '#b9ecff';
        ctx.beginPath();
        ctx.arc(cx, cy, hole + 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(cx, cy, hole, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [shown]);

  if (phase === 'idle') return null;
  return (
    <div className={styles.cover} data-travel={phase} role="status">
      {shown && <canvas ref={canvas} className={styles.canvas} />}
      {phase === 'tunnel' && label && <p className={styles.label}>{label}</p>}
    </div>
  );
}
