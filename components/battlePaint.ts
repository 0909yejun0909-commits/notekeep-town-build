import { LANDS, type Move, type Strike, type Wound } from '@/lib/multiplayer/fight';
import { AFTER, MOVES, SWORD_UP, along, clamp, stamp, type Art, type Shot } from './battleMoves';

// Paints the fight over a quiz battle (components/BattleArena.tsx), a frame at a time.

export const TALL = 42; // the stage's height in art pixels
export const GROUND = 37; // where feet stand
export const KO = 250; // after the last answer: the winner sets off
const FPS = 10;
const STAR: Art = ['.y.', 'yyy', '.y.'];

export type Spot = { id: string; x: number; y: number; flip: boolean };
export type Scene = { spots: Spot[]; plan: Strike[]; hurts: Wound[]; winner: string | null; finish: Move; fallen: string[]; asking: boolean; gold: boolean; ready: string[] };

export function paint(ctx: CanvasRenderingContext2D, body: HTMLCanvasElement, wide: number, ground: string, s: Scene, art: Map<string, CanvasImageSource[]>, t: number, now: number, calm: boolean) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = false;
  const plan: Strike[] = s.winner ? [{ from: s.winner, to: s.fallen, move: s.finish, at: KO, lands: KO + LANDS }] : s.plan;

  // The sky goes gold for the question worth double.
  const [sky, low, cloud, hill] = s.gold ? ['#e8863f', '#f7c24a', '#ffe9a8', '#a4562f'] : ['#63c0ea', '#a9e0f2', '#ffffff', '#4f9a7a'];
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, wide, TALL);
  ctx.fillStyle = low;
  ctx.fillRect(0, 17, wide, TALL);
  for (let x = 0; x < wide; x += 2) ctx.fillRect(x, 16, 1, 1);
  ctx.fillStyle = cloud;
  for (let i = 0; i < 5; i++) {
    const x = Math.round(((i * 53 + now / 900) % (wide + 30)) - 20);
    const y = 12 + ((i * 7) % 9);
    ctx.fillRect(x, y, 14, 2);
    ctx.fillRect(x + 3, y - 2, 7, 2);
  }
  ctx.fillStyle = hill;
  for (let x = 0; x < wide; x++) {
    const h = Math.round(4 + 2.5 * Math.sin(x / 17) + 1.5 * Math.sin(x / 7 + 2));
    ctx.fillRect(x, 31 - h, 1, h + 1);
  }
  const jolt = Math.max(0, ...plan.filter((p) => t >= p.lands && t < p.lands + 280).map((p) => MOVES[p.move].shake ?? 0));
  if (jolt && !calm) ctx.translate(Math.floor(now / 40) % 2 ? jolt : -jolt, jolt > 1 && Math.floor(now / 55) % 2 ? 1 : 0);
  ctx.fillStyle = ground;
  ctx.fillRect(-4, 31, wide + 8, TALL - 28);
  ctx.fillStyle = 'rgba(24, 20, 37, 0.14)';
  for (let x = 2; x < wide; x += 9) ctx.fillRect(x + ((x * 7) % 5), 33 + ((x * 5) % 8), 2, 1);
  const dark = Math.max(0, ...plan.filter((p) => MOVES[p.move].dim).map((p) => along(t, p.at, p.at + 200) * (1 - along(t, p.lands + 250, p.lands + AFTER))));
  if (dark > 0) {
    ctx.fillStyle = `rgba(24, 20, 50, ${dark * 0.55})`;
    ctx.fillRect(-4, -2, wide + 8, TALL + 4);
  }

  const late: (() => void)[] = [];
  for (const who of [...s.spots].sort((a, b) => a.y - b.y)) {
    const way = who.flip ? -1 : 1;
    const own = plan.find((p) => p.from === who.id);
    const move = own && MOVES[own.move];
    const since = own ? t - own.at : -1;
    const busy = since >= 0 && since < LANDS + AFTER;
    const wound = s.hurts.find((w) => w.id === who.id);
    const sore = wound ? t - wound.at : s.fallen.includes(who.id) ? t - KO - LANDS : -1;
    const by = MOVES[wound?.by ?? s.finish];
    const down = s.fallen.includes(who.id) && sore >= 0;
    const targets = own
      ? own.to.map((id) => s.spots.find((o) => o.id === id)).filter((o): o is Spot => !!o).sort((a, b) => Math.abs(a.x - who.x) - Math.abs(b.x - who.x))
      : [];
    let { x, y } = who;
    let walking = false;
    let prone = 0; // 1: on their face, -1: on their back

    if (busy && move?.go) {
      if (move.go === 'jump') y -= Math.round(15 * Math.sin(Math.PI * along(since, 60, LANDS - 260)));
      else if (move.go === 'trip') {
        walking = since < 360;
        x += way * 16 * along(since, 0, 400) * (1 - along(since, LANDS + 150, LANDS + AFTER));
        if (since >= 360 && since < LANDS + 150) prone = 1;
      } else if (targets.length) {
        const go = since < LANDS - 120 ? clamp(since / (LANDS - 120)) : 1 - along(since, LANDS + 100, LANDS + AFTER);
        x += (targets[0].x - way * (move.reach ?? 15) - x) * go;
        walking = go > 0 && go < 1;
        if (move.go === 'leap' && since < LANDS) { y -= Math.round(15 * Math.sin(Math.PI * along(since, 120, LANDS - 20))); walking = false; }
      }
    }
    if (sore >= 0 && sore < 300 && !down) x -= way * Math.round(4 * (1 - sore / 300));
    if (sore >= 0 && by.lift) y -= Math.round((down ? 12 : 9) * Math.sin(Math.PI * clamp(sore / 420)));
    if (s.winner === who.id && since >= LANDS + AFTER) y -= Math.round(Math.abs(Math.sin(t / 170)) * 5);
    if (down && sore > 160) prone = -1;

    // Themselves, put together off to the side so they can flash and fall over as one.
    const b = body.getContext('2d')!;
    b.globalCompositeOperation = 'source-over';
    b.clearRect(0, 0, 64, 64);
    b.imageSmoothingEnabled = false;
    const frame = down || prone ? 0 : Math.floor(now / (1000 / FPS) + who.x) % 6;
    const layers = art.get(who.id) ?? [];
    for (const img of layers) b.drawImage(img, frame * 64, (walking ? 4 : 1) * 64, 64, 64, 0, 0, 64, 64);
    if (layers.length === 0) {
      for (const [c, fx, fy, fw, fh] of [['#f0c090', 28, 23, 8, 8], [who.flip ? '#4f7fc4' : '#a4402a', 27, 31, 10, 6], ['#4a3428', 28, 37, 8, 3]] as const) {
        b.fillStyle = c;
        b.fillRect(fx, fy, fw, fh);
      }
    }
    if (sore >= 0 && sore < 360 && Math.floor(sore / 60) % 2 === 0) {
      b.globalCompositeOperation = 'source-atop';
      b.fillStyle = (by.tint && Math.floor(sore / 120) % 2 === 1 ? by.tint : '#ffffff');
      b.fillRect(0, 0, 64, 64);
    }
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (who.flip) ctx.scale(-1, 1);
    if (prone) {
      // A quarter turn, lying on the grass.
      ctx.translate(prone * 4, -5);
      ctx.rotate((prone * Math.PI) / 2);
      ctx.drawImage(body, -32, -32);
    } else ctx.drawImage(body, -32, -40);
    ctx.restore();

    if (down) {
      if (sore > 160) for (let i = 0; i < 3; i++) {
        const a = now / 260 + (i * Math.PI * 2) / 3;
        late.push(() => stamp(ctx, STAR, x - way * 9 + Math.cos(a) * 6 - 1, y - 14 + Math.sin(a) * 2));
      }
      continue;
    }

    const hold = (a: Art, dx: number, dy: number) => stamp(ctx, a, x + (who.flip ? -dx - a[0].length : dx), y + dy, who.flip);
    if (move && since >= 0 && (busy || (own.move === 'flop' && !s.winner))) {
      const shot: Shot = { ctx, t: since, now, x, y, way, targets, wide, ground, hold };
      if (busy) move.front?.(shot);
      if (move.effect) late.push(() => move.effect!(shot));
    } else if (s.winner === who.id) hold(SWORD_UP, 4, -19);
    // Answered: sword up and waiting.
    else if (s.asking && s.ready.includes(who.id)) hold(SWORD_UP, 4, -18);
  }
  late.forEach((f) => f());
}
