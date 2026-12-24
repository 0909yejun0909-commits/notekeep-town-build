import Phaser from 'phaser';
import { getAnchorSource, setAnchorSource, type AvatarAnchor } from '@/game/anchors';
import { stepMs, tileToWorld, type Direction } from '@/game/gridMovement';
import { dressPlayer } from '@/game/playerSprite';
import { beamIn, beamOut } from '@/game/teleport';
import type { Presence, SceneId } from '@/lib/multiplayer/protocol';
import { currentPresences, getSession, onPresence } from '@/lib/multiplayer/session';

// Everyone seen standing in this world so far, so only someone new arrives in a beam (not
// someone stepping out of a house).
const settled = new Set<string>();

const HEAD = 32; // world px from a sprite's feet to just above its head

type Avatar = { sprite: Phaser.GameObjects.Sprite; undress: () => void; gx: number; gy: number; facing: Direction };

function animate(sprite: Phaser.GameObjects.Sprite, kind: 'idle' | 'walk', facing: Direction) {
  sprite.setFlipX(facing === 'left');
  sprite.play(`${kind}-${facing === 'left' ? 'right' : facing}`, true);
}

export function attachRemotePlayers(scene: Phaser.Scene, sceneId: SceneId, local: Phaser.GameObjects.Sprite) {
  const avatars = new Map<string, Avatar>();
  const depthByY = sceneId === 'overworld';

  const place = (peerId: string, p: Presence | null, live = true) => {
    const avatar = avatars.get(peerId);
    const fresh = live && !settled.has(peerId);
    if (p?.scene) settled.add(peerId);
    if (!p) settled.delete(peerId);
    if (!p || p.scene !== sceneId) {
      if (!avatar) return;
      // Gone from the world, not just through a door.
      if (!p) beamOut(scene, avatar.sprite);
      scene.tweens.killTweensOf(avatar.sprite);
      avatar.undress();
      avatar.sprite.destroy();
      avatars.delete(peerId);
      return;
    }

    const target = tileToWorld(p.gx, p.gy);
    if (!avatar) {
      const sprite = scene.add.sprite(target.x, target.y, 'player').setOrigin(0.5, 0.64);
      sprite.setDepth(depthByY ? sprite.y : 10);
      avatars.set(peerId, { sprite, undress: dressPlayer(scene, sprite), gx: p.gx, gy: p.gy, facing: p.facing });
      animate(sprite, 'idle', p.facing);
      if (fresh) beamIn(scene, sprite);
      return;
    }

    const dx = p.gx - avatar.gx, dy = p.gy - avatar.gy;
    // A diagonal is one step (GridMovement moves diagonally), not two.
    const steps = Math.max(Math.abs(dx), Math.abs(dy));
    avatar.facing = p.facing;
    if (steps === 0) {
      animate(avatar.sprite, 'idle', p.facing);
      return;
    }
    const from = tileToWorld(avatar.gx, avatar.gy);
    avatar.gx = p.gx;
    avatar.gy = p.gy;
    scene.tweens.killTweensOf(avatar.sprite);
    if (steps > 1) {
      avatar.sprite.setPosition(target.x, target.y);
      animate(avatar.sprite, 'idle', p.facing);
      return;
    }
    avatar.sprite.setPosition(from.x, from.y);
    animate(avatar.sprite, 'walk', p.facing);
    scene.tweens.add({
      targets: avatar.sprite,
      x: target.x,
      y: target.y,
      duration: stepMs(dx, dy),
      onComplete: () => animate(avatar.sprite, 'idle', avatar.facing),
    });
  };

  for (const [peerId, p] of currentPresences()) place(peerId, p, false);
  const off = onPresence((peerId, p) => place(peerId, p));

  const sortDepth = () => {
    for (const a of avatars.values()) a.sprite.setDepth(depthByY ? a.sprite.y : 10);
  };
  scene.events.on(Phaser.Scenes.Events.UPDATE, sortDepth);

  const mine = () => {
    const cam = scene.cameras.main;
    const rect = scene.game.canvas.getBoundingClientRect();
    const scale = rect.width / scene.scale.width;
    // cam.zoom: house interiors scale their room up to fill the view.
    const at = (id: string, s: Phaser.GameObjects.Sprite): AvatarAnchor => ({
      id,
      x: rect.left + (s.x - cam.worldView.x) * cam.zoom * scale,
      y: rect.top + (s.y - HEAD - cam.worldView.y) * cam.zoom * scale,
    });
    const out: AvatarAnchor[] = [];
    const selfId = getSession().selfId;
    if (selfId) out.push(at(selfId, local));
    for (const [peerId, a] of avatars) out.push(at(peerId, a.sprite));
    return out;
  };
  setAnchorSource(mine);

  // The scene destroys the sprites and their clothes itself on shutdown.
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    off();
    scene.events.off(Phaser.Scenes.Events.UPDATE, sortDepth);
    avatars.clear();
    if (getAnchorSource() === mine) setAnchorSource(null);
  });
}
