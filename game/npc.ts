import Phaser from 'phaser';
import type { Region, TownBiome } from '@/lib/types';
import { DEFAULT_TOWN_BIOME } from '@/lib/biome';
import { bus } from './bus';
import { tileToWorld } from './gridMovement';
import { npcTexture } from './npcOutfits';
import { getLabelSource, setLabelSource, type SceneLabel } from './sceneLabels';

// Hardcoded dialogue — no AI, no network call.
const DIALOGUE: Record<string, string> = {
  farmer_bob: "Heard you've been buried in your notes again.",
  bartender_katy: 'The usual? Or are we celebrating something today?',
};

const WINTER_DIALOGUE: Record<string, string> = {
  farmer_bob: 'Fields are asleep under the snow. Good season for catching up on your notes.',
  bartender_katy: "Hot cocoa's on the house tonight. Come warm up by the fire!",
};

const DESERT_DIALOGUE: Record<string, string> = {
  farmer_bob: "Hot one today. Keep your notes in the shade or the ink'll run.",
  bartender_katy: 'Cactus lemonade, fresh from the oasis. Best cure for a long day of reading.',
};

const NPC_IDS = ['farmer_bob', 'bartender_katy'] as const;
const TILE = 16;
const TALK_RANGE = TILE * 1.5;
const STEP_MS = 400;
type Dir = 'down' | 'right' | 'up' | 'left';
const DIRS: Dir[] = ['down', 'right', 'up', 'left'];
const DELTA: Record<Dir, [number, number]> = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] };

/** The rectangle of world tiles a region occupies. NPCs spawn inside it and never leave it. */
export type NpcSpawnArea = { originGx: number; originGy: number; width: number; height: number };

// `gx`, `gy`: the tile they're on, or stepping onto.
type LiveNpc = { npcId: string; region: string; sprite: Phaser.GameObjects.Sprite; gx: number; gy: number; facing: Dir };

// Where everyone was when the town was last taken down, so they're still there when it's drawn again (something
// was built, or the player went indoors). `town` says which one: a place in another means nothing here.
type Place = Pick<LiveNpc, 'gx' | 'gy' | 'facing'> & { x: number; y: number };
type Places = { town: string | undefined; at: Record<string, Place> };
const townOf = (scene: Phaser.Scene) => scene.game.registry.get('vaultFingerprint') as string | undefined;
const placeKey = (region: string, npcId: string) => `${region}|${npcId}`;

// One list of live NPCs per scene, so a single Space handler can pick the nearest one.
// Per-NPC listeners each calling JustDown() on the shared Space key meant the first
// listener consumed the press and no other NPC could ever talk.
const liveNpcs = new WeakMap<Phaser.Scene, LiveNpc[]>();

// Keyed by texture, so each biome's outfit has its own set.
function ensureNpcAnimations(scene: Phaser.Scene, tex: string) {
  if (scene.anims.exists(`${tex}-idle-down`)) return;
  const rows: [string, number][] = [
    ['idle-down', 0], ['idle-right', 1], ['idle-up', 2],
    ['walk-down', 3], ['walk-right', 4], ['walk-up', 5],
  ];
  for (const [name, row] of rows) {
    scene.anims.create({
      key: `${tex}-${name}`,
      frames: scene.anims.generateFrameNumbers(tex, { start: row * 6, end: row * 6 + 5 }),
      frameRate: 10,
      repeat: -1,
    });
  }
}

// Read the registry at call time, not spawn time: Overworld publishes isWalkable
// in create() and the order of those two calls must not matter.
function isWalkable(scene: Phaser.Scene, gx: number, gy: number): boolean {
  const fn = scene.game.registry.get('isWalkable') as ((gx: number, gy: number) => boolean) | undefined;
  return fn ? fn(gx, gy) : true;
}

// Whether a townsperson is close enough to talk to: Space is theirs then.
export function npcInReach(scene: Phaser.Scene, player: Phaser.GameObjects.Sprite): boolean {
  return (liveNpcs.get(scene) ?? []).some((npc) => Phaser.Math.Distance.Between(player.x, player.y, npc.sprite.x, npc.sprite.y) < TALK_RANGE);
}

function ensureTalkHandler(scene: Phaser.Scene): LiveNpc[] {
  const existing = liveNpcs.get(scene);
  if (existing) return existing;

  const list: LiveNpc[] = [];
  const town = townOf(scene);
  liveNpcs.set(scene, list);

  const keyboard = scene.input.keyboard;
  const onSpace = () => {
    const player = scene.game.registry.get('player') as Phaser.GameObjects.Sprite | undefined;
    if (!player) return;
    let nearest: LiveNpc | null = null;
    let best = TALK_RANGE;
    for (const npc of list) {
      const d = Phaser.Math.Distance.Between(player.x, player.y, npc.sprite.x, npc.sprite.y);
      if (d < best) {
        best = d;
        nearest = npc;
      }
    }
    if (!nearest) return;
    const biome = scene.game.registry.get('townBiome');
    const lines = biome === 'snow' ? WINTER_DIALOGUE : biome === 'desert' ? DESERT_DIALOGUE : DIALOGUE;
    bus.emit('talk-npc', { npcId: nearest.npcId, line: lines[nearest.npcId] });
  };
  keyboard?.on('keydown-SPACE', onSpace);

  // A "Talk" prompt over the head of the NPC you're close enough to talk to, drawn as page
  // text (components/SceneLabels.tsx) like the labels indoors.
  const prompt = (): SceneLabel[] => {
    const player = scene.game.registry.get('player') as Phaser.GameObjects.Sprite | undefined;
    // Hidden while components/NpcDialogue.tsx has a line up.
    if (!player || scene.game.registry.get('npcTalking')) return [];
    const near = list
      .map((npc) => ({ npc, d: Phaser.Math.Distance.Between(player.x, player.y, npc.sprite.x, npc.sprite.y) }))
      .filter(({ d }) => d < TALK_RANGE)
      .sort((a, b) => a.d - b.d)[0];
    if (!near) return [];
    const cam = scene.cameras.main;
    const rect = scene.game.canvas.getBoundingClientRect();
    const px = rect.width / scene.scale.width;
    const k = cam.zoom * px;
    return [{
      id: 'npc-talk',
      text: 'Talk',
      suffix: ' [Space]',
      x: rect.left + (near.npc.sprite.x - cam.worldView.x) * k,
      y: rect.top + (near.npc.sprite.y - 24 - cam.worldView.y) * k,
      ox: 0.5,
      oy: 1,
      px,
      color: '#ffe066',
    }];
  };
  setLabelSource(prompt);

  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    keyboard?.off('keydown-SPACE', onSpace);
    if (getLabelSource() === prompt) setLabelSource(null);
    liveNpcs.delete(scene);
    const at = Object.fromEntries(list.map((n) => [placeKey(n.region, n.npcId), { gx: n.gx, gy: n.gy, facing: n.facing, x: n.sprite.x, y: n.sprite.y }]));
    scene.game.registry.set('npcPlaces', { town, at } satisfies Places);
  });
  return list;
}

function inArea(area: NpcSpawnArea, gx: number, gy: number): boolean {
  return (
    gx >= area.originGx && gx < area.originGx + area.width &&
    gy >= area.originGy && gy < area.originGy + area.height
  );
}

/** First free, walkable tile in the area, scanning row-major from a preferred tile. */
function findSpawnTile(
  scene: Phaser.Scene, area: NpcSpawnArea, taken: LiveNpc[], preferGx: number, preferGy: number,
): { gx: number; gy: number } | null {
  const total = area.width * area.height;
  const startIdx =
    (Phaser.Math.Clamp(preferGy, area.originGy, area.originGy + area.height - 1) - area.originGy) * area.width +
    (Phaser.Math.Clamp(preferGx, area.originGx, area.originGx + area.width - 1) - area.originGx);
  for (let n = 0; n < total; n++) {
    const idx = (startIdx + n) % total;
    const gx = area.originGx + (idx % area.width);
    const gy = area.originGy + Math.floor(idx / area.width);
    if (!isWalkable(scene, gx, gy)) continue;
    if (taken.some((t) => t.gx === gx && t.gy === gy)) continue;
    return { gx, gy };
  }
  return null;
}

// The free tile nearest to where they were: that one, unless something's been built on it.
function nearestTile(scene: Phaser.Scene, area: NpcSpawnArea, taken: LiveNpc[], from: Place): { gx: number; gy: number } | null {
  let best: { gx: number; gy: number } | null = null;
  let least = Infinity;
  for (let gy = area.originGy; gy < area.originGy + area.height; gy++) {
    for (let gx = area.originGx; gx < area.originGx + area.width; gx++) {
      const d = (gx - from.gx) ** 2 + (gy - from.gy) ** 2;
      if (d >= least || !isWalkable(scene, gx, gy) || taken.some((t) => t.gx === gx && t.gy === gy)) continue;
      least = d;
      best = { gx, gy };
    }
  }
  return best;
}

/**
 * Spawn the demo pair inside `area` (the region's tile rectangle in world grid coordinates).
 * Call after OverworldScene has published `isWalkable` to the registry so NPCs neither spawn
 * inside a house nor walk through one. Without an area, the region is assumed to start at 0,0.
 */
export function spawnNpcs(scene: Phaser.Scene, region: Region, area?: NpcSpawnArea) {
  const rect: NpcSpawnArea = area ?? { originGx: 0, originGy: 0, width: 10, height: 10 };
  const list = ensureTalkHandler(scene);
  const places = scene.game.registry.get('npcPlaces') as Places | undefined;

  const biome = (scene.game.registry.get('townBiome') as TownBiome | undefined) ?? DEFAULT_TOWN_BIOME;

  NPC_IDS.forEach((npcId, i) => {
    const tex = npcTexture(scene, biome, npcId);
    ensureNpcAnimations(scene, tex);

    const was = places && places.town === townOf(scene) ? places.at[placeKey(region.id, npcId)] : undefined;
    const tile = was ? nearestTile(scene, rect, list, was) : findSpawnTile(scene, rect, list, rect.originGx + 3 + i * 3, rect.originGy + 3);
    if (!tile) return; // region is solid; nowhere to stand

    const spawnPos = tileToWorld(tile.gx, tile.gy);
    const sprite = scene.add.sprite(spawnPos.x, spawnPos.y, tex);
    sprite.setOrigin(0.5, 0.64);
    sprite.setDepth(sprite.y);

    const npc: LiveNpc = { npcId, region: region.id, sprite, gx: tile.gx, gy: tile.gy, facing: was?.facing ?? 'down' };
    list.push(npc);

    let moving = false;
    const play = (what: 'idle' | 'walk') => {
      sprite.flipX = npc.facing === 'left';
      sprite.play(`${tex}-${what}-${npc.facing === 'left' ? 'right' : npc.facing}`);
    };
    const walkTo = (x: number, y: number, duration: number) => {
      moving = true;
      play('walk');
      scene.tweens.add({
        targets: sprite,
        x,
        y,
        duration,
        onUpdate: () => sprite.setDepth(sprite.y),
        onComplete: () => {
          moving = false;
          sprite.setDepth(sprite.y);
          play('idle');
        },
      });
    };
    play('idle');
    // Caught between two tiles: they finish the step.
    const left = was && tile.gx === was.gx && tile.gy === was.gy ? Math.abs(was.x - spawnPos.x) + Math.abs(was.y - spawnPos.y) : 0;
    if (was && left > 0 && left <= TILE) {
      sprite.setPosition(was.x, was.y).setDepth(was.y);
      walkTo(spawnPos.x, spawnPos.y, (STEP_MS * left) / TILE);
    }

    scene.time.addEvent({
      delay: 1500,
      loop: true,
      callback: () => {
        if (moving) return;
        const dir = DIRS[Phaser.Math.Between(0, 3)];
        const [dx, dy] = DELTA[dir];
        const nx = npc.gx + dx;
        const ny = npc.gy + dy;
        if (!inArea(rect, nx, ny) || !isWalkable(scene, nx, ny)) return;
        if (list.some((o) => o !== npc && o.gx === nx && o.gy === ny)) return;

        npc.gx = nx; // claim the tile immediately so two NPCs never target the same one
        npc.gy = ny;
        npc.facing = dir;
        const target = tileToWorld(nx, ny);
        walkTo(target.x, target.y, STEP_MS);
      },
    });
  });
}
