import Phaser from 'phaser';
import { boardLines, type ApExam } from '@/lib/apExams';
import type { TownBiome } from '@/lib/types';
import { TILE } from '@/game/gridMovement';

// The billboard in an AP town's square, counting down to its exam. Painted pixel by pixel, so it's as
// sharp as the art around it at any zoom.

// 5x7 letters, a row a number, the leftmost pixel the highest bit.
const GLYPHS: Record<string, number[]> = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 23, 17, 17, 14], H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 2, 18, 12], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 21, 19, 17, 17, 17], O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
  0: [14, 17, 19, 21, 25, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 6, 8, 16, 31], 3: [30, 1, 1, 14, 1, 1, 30],
  4: [18, 18, 18, 31, 2, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14], 6: [14, 16, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8],
  8: [14, 17, 17, 14, 17, 17, 14], 9: [14, 17, 17, 15, 1, 1, 14],
  '&': [12, 18, 20, 8, 21, 18, 13], ':': [0, 4, 4, 0, 4, 4, 0], '!': [4, 4, 4, 4, 4, 0, 4],
};
const widthOf = (text: string, scale = 1) => (text.length * 6 - 1) * scale;

function write(c: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, scale = 1) {
  c.fillStyle = color;
  [...text].forEach((ch, i) => {
    GLYPHS[ch]?.forEach((row, dy) => {
      for (let dx = 0; dx < 5; dx++) if (row & (16 >> dx)) c.fillRect(x + (i * 6 + dx) * scale, y + dy * scale, scale, scale);
    });
  });
}

const W = 92;
const H = 58;
const PANEL = 46; // the board; the rest is its legs
const LEGS = [12, W - 16]; // over the square's two posts
const KEY = 'exam-board';

function paint(c: CanvasRenderingContext2D, exam: ApExam, biome: TownBiome) {
  c.clearRect(0, 0, W, H);
  const box = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  for (const x of LEGS) {
    box(x, PANEL - 1, 4, H - PANEL + 1, '#3f2832');
    box(x + 1, PANEL - 1, 2, H - PANEL, '#91533b');
  }
  // Outline, wooden frame with a lit top edge, paper.
  box(1, 0, W - 2, PANEL, '#3f2832');
  box(0, 1, W, PANEL - 2, '#3f2832');
  box(1, 1, W - 2, PANEL - 2, '#91533b');
  box(1, 1, W - 2, 1, '#b86f50');
  box(3, 3, W - 6, PANEL - 6, '#3f2832');
  box(4, 4, W - 8, PANEL - 8, '#f4e4c1');
  box(4, PANEL - 5, W - 8, 1, '#e4c99a');

  const { title, big, unit, foot } = boardLines(exam, new Date());
  const mid = (w: number) => Math.round((W - w) / 2);
  box(4, 4, W - 8, 11, '#6d483b');
  write(c, title, mid(widthOf(title)), 6, '#f4e4c1');
  const row = widthOf(big, 2) + (unit ? 4 + widthOf(unit) : 0);
  write(c, big, mid(row), 17, '#b8434f', 2);
  if (unit) write(c, unit, mid(row) + widthOf(big, 2) + 5, 24, '#3f2832');
  write(c, foot, mid(widthOf(foot)), 34, '#6d483b');

  if (biome === 'snow') {
    box(1, 0, W - 2, 2, '#ffffff');
    for (const [x, w] of [[3, 7], [22, 4], [40, 10], [66, 5], [80, 8]]) box(x, 2, w, 1, '#dff6f5');
  }
}

export type ExamBoard = { exam: ApExam; image: Phaser.GameObjects.Image; x: number; y: number; inFront: (gx: number, gy: number) => boolean };

// `plaza` is the square's top-left tile; the board stands on its top row, on tiles 2 to 5.
export function standExamBoard(scene: Phaser.Scene, plaza: { x: number; y: number }, exam: ApExam, biome: TownBiome, open: () => void): ExamBoard {
  if (scene.textures.exists(KEY)) scene.textures.remove(KEY);
  const texture = scene.textures.createCanvas(KEY, W, H)!;
  paint(texture.context, exam, biome);
  texture.refresh();
  const x = (plaza.x + 4) * TILE;
  const y = (plaza.y + 1) * TILE;
  const image = scene.add
    .image(x, y, KEY)
    .setOrigin(0.5, 1)
    .setDepth(y - 1)
    .setInteractive({ useHandCursor: true })
    .on('pointerdown', open);

  // Left open past midnight, it moves on to the next day.
  let shown = JSON.stringify(boardLines(exam, new Date()));
  scene.time.addEvent({
    delay: 20_000,
    loop: true,
    callback: () => {
      const now = JSON.stringify(boardLines(exam, new Date()));
      if (now === shown) return;
      shown = now;
      paint(texture.context, exam, biome);
      texture.refresh();
    },
  });
  return { exam, image, x, y: y - H, inFront: (gx, gy) => gx >= plaza.x + 1 && gx <= plaza.x + 6 && gy >= plaza.y + 1 && gy <= plaza.y + 2 };
}
