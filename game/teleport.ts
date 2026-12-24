import type Phaser from 'phaser';

// The beam a player travels between worlds in: a shaft of light comes down over them, they
// stretch thin inside it and are gone; arriving is the same the other way round. Drawn in whole
// pixels, like everything else in town, over the night tint so it shines after dark.

const DEPTH = 200_000;
const LIGHTS = [0x7fd8ff, 0xb9ecff, 0xffffff];
const SPARKS = [0xffffff, 0xb9ecff, 0xffe066, 0xd9b8ff];
const OUT_MS = 850;
const IN_MS = 900;

// The clothes drawn over a sprite follow its place but not its shape, so while it's stretched a
// plain light-coloured silhouette stands in for the lot.
function silhouette(scene: Phaser.Scene, sprite: Phaser.GameObjects.Sprite) {
  return scene.add
    .sprite(sprite.x, sprite.y, sprite.texture.key, sprite.frame.name)
    .setOrigin(sprite.originX, sprite.originY)
    .setFlipX(sprite.flipX)
    .setTintFill(0xeaf9ff)
    .setDepth(DEPTH + 1);
}

function shaft(scene: Phaser.Scene, x: number, y: number) {
  const g = scene.add.graphics().setDepth(DEPTH);
  const top = scene.cameras.main.worldView.y - 8;
  // `w` 0..1: how open the shaft is.
  const draw = (w: number) => {
    g.clear();
    [22, 14, 6].forEach((full, i) => {
      const half = Math.round((full * w) / 2);
      if (half < 1) return;
      g.fillStyle(LIGHTS[i], [0.35, 0.55, 0.9][i]).fillRect(Math.round(x) - half, top, half * 2, y - top);
    });
    // A pool of light on the ground.
    const r = Math.round(16 * w);
    if (r > 1) {
      g.fillStyle(LIGHTS[1], 0.45).fillRect(Math.round(x) - r, y - 2, r * 2, 4);
      g.fillRect(Math.round(x) - Math.round(r * 0.7), y - 4, Math.round(r * 1.4), 8);
    }
  };
  return { g, draw };
}

function ring(scene: Phaser.Scene, x: number, y: number, delay: number) {
  const g = scene.add.graphics().setDepth(DEPTH);
  const v = { t: 0 };
  scene.tweens.add({
    targets: v,
    t: 1,
    delay,
    duration: 480,
    ease: 'Quad.easeOut',
    onUpdate: () => {
      const rx = 6 + v.t * 26;
      g.clear().lineStyle(2, LIGHTS[1], 1 - v.t).strokeEllipse(x, y, rx * 2, rx, 20);
    },
    onComplete: () => g.destroy(),
  });
}

function sparks(scene: Phaser.Scene, x: number, y: number, up: boolean, count: number) {
  for (let i = 0; i < count; i++) {
    const s = scene.add.rectangle(x + (Math.random() - 0.5) * 24, y - Math.random() * 20, i % 3 ? 1 : 2, i % 3 ? 1 : 2, SPARKS[i % SPARKS.length]).setDepth(DEPTH + 2);
    const rise = 30 + Math.random() * 50;
    if (!up) s.y -= rise;
    scene.tweens.add({
      targets: s,
      y: up ? s.y - rise : s.y + rise,
      alpha: { from: 1, to: 0 },
      delay: Math.random() * 450,
      duration: 350 + Math.random() * 350,
      ease: up ? 'Quad.easeIn' : 'Quad.easeOut',
      onComplete: () => s.destroy(),
    });
  }
}

// Away. The sprite is hidden once the light has it; `done` when the light has closed.
export function beamOut(scene: Phaser.Scene, sprite: Phaser.GameObjects.Sprite, done?: () => void) {
  const { x, y } = sprite;
  const ghost = silhouette(scene, sprite).setAlpha(0);
  const { g, draw } = shaft(scene, x, y);
  const open = { w: 0 };
  ring(scene, x, y, 0);
  sparks(scene, x, y, true, 26);
  scene.tweens.add({ targets: open, w: 1, duration: 220, ease: 'Back.easeOut', onUpdate: () => draw(open.w) });
  scene.tweens.add({ targets: ghost, alpha: 1, duration: 200, onComplete: () => sprite.active && sprite.setVisible(false) });
  scene.tweens.add({ targets: ghost, scaleX: 0.08, scaleY: 2.4, y: y - 60, delay: 260, duration: 340, ease: 'Cubic.easeIn', onComplete: () => ghost.destroy() });
  scene.tweens.add({
    targets: open,
    w: 0,
    delay: 560,
    duration: OUT_MS - 560,
    ease: 'Quad.easeIn',
    onUpdate: () => draw(open.w),
    onComplete: () => {
      g.destroy();
      done?.();
    },
  });
}

// Here. The sprite is hidden until the light sets it down.
export function beamIn(scene: Phaser.Scene, sprite: Phaser.GameObjects.Sprite, done?: () => void) {
  const { x, y } = sprite;
  sprite.setVisible(false);
  const ghost = silhouette(scene, sprite).setScale(0.08, 2.4).setY(y - 60).setAlpha(0);
  const { g, draw } = shaft(scene, x, y);
  const open = { w: 0 };
  sparks(scene, x, y, false, 26);
  scene.tweens.add({ targets: open, w: 1, duration: 240, ease: 'Quad.easeOut', onUpdate: () => draw(open.w) });
  scene.tweens.add({
    targets: ghost,
    alpha: 1,
    scaleX: 1,
    scaleY: 1,
    y,
    delay: 180,
    duration: 320,
    ease: 'Cubic.easeOut',
    onComplete: () => {
      ring(scene, x, y, 0);
      if (sprite.active) sprite.setVisible(true);
      // Walking off at once shouldn't leave the light behind on the spot.
      scene.tweens.add({ targets: ghost, alpha: 0, duration: 260, onUpdate: () => sprite.active && ghost.setPosition(sprite.x, sprite.y), onComplete: () => ghost.destroy() });
    },
  });
  scene.tweens.add({
    targets: open,
    w: 0,
    delay: 540,
    duration: IN_MS - 540,
    ease: 'Quad.easeIn',
    onUpdate: () => draw(open.w),
    onComplete: () => {
      g.destroy();
      done?.();
    },
  });
}
