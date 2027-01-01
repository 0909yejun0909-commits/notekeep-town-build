import Phaser from 'phaser';
import { TILE } from '@/game/gridMovement';
import { petSheet, petTextureKey, type PetId } from '@/lib/rewards';

const FOLLOW_DISTANCE = 20;
const TELEPORT_DISTANCE = 6 * TILE;
const SPEED = 70;
const STEP_MS = 160;
const FLAP_MS = 90;
const SPARK_MS = 130;

// A pet just chases its owner at a fixed gap; it ignores collision on purpose (it never blocks
// the player and a 16px animal clipping a corner for a frame is not worth pathfinding). Sheets are
// two 16x16 frames: a walk step is alternating them. One that flies is longer, never stops moving, and leaves
// a few gold sparks behind.
export function spawnPet(
  scene: Phaser.Scene,
  player: Phaser.GameObjects.Sprite,
  pet: PetId | null,
  depthOf: (y: number) => number,
): () => void {
  if (!pet || !scene.textures.exists(petTextureKey(pet))) return () => {};

  const { frames, flies } = petSheet(pet);
  const gap = flies ? FOLLOW_DISTANCE + 10 : FOLLOW_DISTANCE;
  const sprite = scene.add.sprite(player.x - gap, player.y, petTextureKey(pet), 0).setOrigin(0.5, 1);
  let clock = 0;

  const tick = (_time: number, delta: number) => {
    const dx = player.x - sprite.x;
    const dy = player.y - sprite.y;
    const dist = Math.hypot(dx, dy);
    let walking = false;
    if (dist > TELEPORT_DISTANCE) {
      sprite.setPosition(player.x - gap, player.y);
    } else if (dist > gap) {
      const step = Math.min((SPEED * delta) / 1000, dist - gap);
      sprite.x += (dx / dist) * step;
      sprite.y += (dy / dist) * step;
      walking = true;
      if (Math.abs(dx) > 1) sprite.setFlipX(dx < 0);
    }
    clock = walking || flies ? clock + delta : 0;
    sprite.setFrame(Math.floor(clock / (flies ? FLAP_MS : STEP_MS)) % frames);
    if (flies && walking && player.visible && Math.floor(clock / SPARK_MS) !== Math.floor((clock - delta) / SPARK_MS)) {
      const back = sprite.flipX ? 1 : -1;
      const spark = scene.add.rectangle(Math.round(sprite.x + back * (12 + Math.random() * 8)), Math.round(sprite.y - 8 - Math.random() * 12), 1, 1, Math.random() < 0.5 ? 0xffe48a : 0xff9a2e);
      spark.setDepth(depthOf(sprite.y) - 0.01);
      scene.tweens.add({ targets: spark, y: spark.y + 5, alpha: 0, duration: 600, onComplete: () => spark.destroy() });
    }
    sprite.setDepth(depthOf(sprite.y));
    sprite.setVisible(player.visible);
  };

  scene.events.on(Phaser.Scenes.Events.UPDATE, tick);
  const off = () => scene.events.off(Phaser.Scenes.Events.UPDATE, tick);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, off);
  return () => {
    off();
    sprite.destroy();
  };
}
