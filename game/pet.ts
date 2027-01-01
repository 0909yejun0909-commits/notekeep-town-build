import Phaser from 'phaser';
import { TILE } from '@/game/gridMovement';
import { PET_ROWS, petSheet, petTextureKey, type PetId } from '@/lib/rewards';

const FOLLOW_DISTANCE = 20;
const TELEPORT_DISTANCE = 6 * TILE;
const SPEED = 70;
const STEP_MS = 160;
const FLAP_MS = 90;
const SPARK_MS = 130;

// A pet just chases its owner at a fixed gap; it ignores collision on purpose (it never blocks
// the player and a 16px animal clipping a corner for a frame is not worth pathfinding). A walk
// step is alternating two frames. One that flies is longer, never stops moving, and leaves
// a few gold sparks behind.
export function spawnPet(
  scene: Phaser.Scene,
  player: Phaser.GameObjects.Sprite,
  pet: PetId | null,
  depthOf: (y: number) => number,
): () => void {
  if (!pet || !scene.textures.exists(petTextureKey(pet))) return () => {};

  const { frames, flies } = petSheet(pet);
  // A long one hangs back further going up, where its head is at the top of a tall picture.
  const far = flies ? FOLLOW_DISTANCE + 10 : FOLLOW_DISTANCE;
  let gap = far;
  const sprite = scene.add.sprite(player.x - gap, player.y, petTextureKey(pet), 0).setOrigin(0.5, 1);
  let clock = 0;
  let row = PET_ROWS.side;

  const tick = (_time: number, delta: number) => {
    gap = flies && row === PET_ROWS.up ? far + 12 : far;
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
      // It looks where it's going, and on a slant keeps the way it was facing rather than flickering.
      const [ax, ay] = [Math.abs(dx), Math.abs(dy)];
      if (row === PET_ROWS.side ? ay > ax * 1.3 : ay * 1.3 > ax) row = dy > 0 ? PET_ROWS.down : PET_ROWS.up;
      else {
        row = PET_ROWS.side;
        sprite.setFlipX(dx < 0);
      }
    }
    clock = walking || flies ? clock + delta : 0;
    if (row !== PET_ROWS.side) sprite.setFlipX(false);
    sprite.setFrame(row * frames + Math.floor(clock / (flies ? FLAP_MS : STEP_MS)) % frames);
    if (flies && walking && player.visible && Math.floor(clock / SPARK_MS) !== Math.floor((clock - delta) / SPARK_MS)) {
      // From its tail, wherever that is.
      const [bx, by] = row === PET_ROWS.down ? [0, -34] : row === PET_ROWS.up ? [0, -4] : [sprite.flipX ? 16 : -16, -14];
      const spark = scene.add.rectangle(Math.round(sprite.x + bx + (Math.random() - 0.5) * 10), Math.round(sprite.y + by + (Math.random() - 0.5) * 10), 1, 1, Math.random() < 0.5 ? 0xffe48a : 0xff9a2e);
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
