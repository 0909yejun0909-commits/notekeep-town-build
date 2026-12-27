import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wingsOf } from './artCoverage.ts';

const drawn = (w: number, h: number, solid: (x: number, y: number) => boolean) => {
  const a = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) a[(y * w + x) * 4 + 3] = solid(x, y) ? 255 : 0;
  return a;
};

test('an L-shaped house is a front and a wing; a plain one is a single piece', () => {
  // The front comes down to 110, the wing to 92.
  assert.deepEqual(wingsOf(drawn(144, 128, (x, y) => y < (x < 64 ? 110 : 92)), 144, 128), [{ x: 0, w: 64, bottom: 112 }, { x: 64, w: 80, bottom: 96 }]);
  assert.deepEqual(wingsOf(drawn(96, 128, (_, y) => y < 112), 96, 128), [{ x: 0, w: 96, bottom: 112 }]);
  // A shadow under it, or empty columns at its side, change nothing.
  assert.deepEqual(wingsOf(drawn(96, 128, (x, y) => x > 3 && y < 112), 96, 128), [{ x: 4, w: 92, bottom: 112 }]);
});
