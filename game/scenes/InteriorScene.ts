import Phaser from 'phaser';
import { bus } from '@/game/bus';
import { getLabelSource, setLabelSource, type SceneLabel } from '@/game/sceneLabels';
import { GridMovement, TILE, tileToWorld, worldToTile, type Walkable } from '@/game/gridMovement';
import { dressPlayer } from '@/game/playerSprite';
import { spawnPet } from '@/game/pet';
import { trackMovement } from '@/game/achievementHooks';
import { REFERENCES } from '@/lib/vault/parse';
import { getEquipped } from '@/lib/achievementStore';
import type { SkinId } from '@/lib/rewards';
import { lie, sit } from '@/game/furniturePoses';
import { tabFor } from '@/lib/chill';
import { setPlace } from '@/game/audio/music';
import { setGround, sfx } from '@/game/audio/sfx';
import type { Appearance, CatalogEntry, House, NoteRef, WorldModel, InteriorLayout, FurniturePlacement } from '@/lib/types';
import { DEFAULT_APPEARANCE } from '@/lib/characterCatalog';
import { loadAppearance } from '@/lib/appearance';
import {
  SHELF_SEGMENTS,
  SHELF_GY,
  shelfSize,
  FLOOR_FRAMES,
  WALL_TRIPLES,
  ROOM_SIZES,
  doorPositionFor,
  doorSlots,
  footprintCells,
  computeDefaultLayout,
  HEADER_TILES,
  TOP_FIRST_GX,
  surfaceUnder,
  type DoorSlot,
} from '@/lib/interiorLayout';
import { getLayout, saveLayout } from '@/lib/interiorStore';
import { movedLayout } from '@/lib/houseRename';
import {
  CATALOG_BY_ID,
  missingExtra,
  FURNITURE_ACTIONS,
  SHELF_SHEET,
  SURFACES,
  WALKABLE,
  furnitureTextureKey,
  windowView,
  shelfLook,
  type FurnitureAction,
} from '@/lib/catalog';
import { attachRemotePlayers } from '@/game/remotePlayers';
import { beamOut } from '@/game/teleport';
import { askHost, mayBuild, setSelfPresence } from '@/lib/multiplayer/session';

function findHouse(world: WorldModel | undefined, houseId: string): House | undefined {
  if (!world) return undefined;
  for (const region of world.regions) {
    const house = region.houses.find((h) => h.id === houseId);
    if (house) return house;
  }
  return undefined;
}

type PieceAction = {
  action: FurnitureAction;
  entry: CatalogEntry;
  placement: FurniturePlacement;
};

// A doorway in the entrance's wall to one of the house's other rooms.
type Door = { slot: DoorSlot; roomId: string; name: string };

function shorten(name: string, max: number): string {
  return name.length <= max ? name : `${name.slice(0, max - 2)}..`;
}

// Rugs under everything, wall pieces over the wall, tabletop pieces over what they stand on;
// the player (10) is drawn over all of them.
const LAYER_DEPTH = { rug: 2, wall: 3, floor: 5, tabletop: 6 } as const;

// Half the overworld's, so room names fit along a small room's top wall.
const ROOM_LABEL_FONT = 7;

// In-room labels are drawn by the page over the game (components/SceneLabels.tsx), sharp at
// any scale. Here they're kept in room coordinates; x,y is where their origin point sits.
const LARGEST_ROOM_PX = Object.values(ROOM_SIZES).reduce<[number, number]>(
  ([w, h], [rw, rh]) => [Math.max(w, rw * TILE), Math.max(h, rh * TILE)],
  [0, 0],
);

type RoomLabel = Omit<SceneLabel, 'x' | 'y' | 'px'> & { x: number; y: number; visible: boolean };

export default class InteriorScene extends Phaser.Scene {
  private houseId!: string;
  private roomCount = 0;
  private canAddRooms = false;
  private roomId!: string;
  private fromRoomId: string | undefined;
  private isEntrance = true;
  private doors = new Map<string, Door>();
  private doorAhead = new Map<string, Door>();
  private doorHint!: RoomLabel;
  private arriveNoteId: string | undefined;

  private doorGx = 0;
  private doorGy = 0;
  private blocked = new Set<string>();
  private shelfApproach = new Set<string>();
  private approach = new Map<string, NoteRef>();
  private actions = new Map<string, PieceAction[]>();

  private player!: Phaser.GameObjects.Sprite;
  private appearance!: Appearance;
  private skin: SkinId | null = null;
  private stopPet: (() => void) | null = null;
  private undress: (() => void) | null = null;
  private movement!: GridMovement;
  private indicator!: RoomLabel;
  private spaceKey!: Phaser.Input.Keyboard.Key;
  private enterKey!: Phaser.Input.Keyboard.Key;
  private standKeys: Phaser.Input.Keyboard.Key[] = [];

  // Sitting or lying: how to take the pose apart, the tile to stand back up on, and which
  // keys were already held when it began (they don't count until pressed again).
  private pose: { undo: () => void; gx: number; gy: number; held: Set<Phaser.Input.Keyboard.Key> } | null = null;
  // What each option of the open choice menu does; null while none is open.
  private menu: Array<() => void> | null = null;
  // A wardrobe standing in for the shelf still changes your outfit.
  private shelfWardrobe: string | null = null;

  private shelfOpen = false;
  private noteOpen = false;
  private wardrobeOpen = false;
  // The study desk, computer or games console.
  private appOpen = false;
  // The sound player or the meditation screen.
  private chillOpen = false;
  private exiting = false;
  private prevGx = 0;
  private prevGy = 0;
  private roomPxW = 0;
  private roomPxH = 0;
  private labels: RoomLabel[] = [];

  private editingLayout = false;
  private fingerprint: string | undefined;
  private layout!: InteriorLayout;

  private onCloseShelf = () => {
    this.shelfOpen = false;
  };

  private onCloseNote = () => {
    this.noteOpen = false;
  };

  // A room added from the editor needs its doorway drawn, even if the edit was cancelled.
  private onCloseEditor = () => {
    this.editingLayout = false;
    const house = findHouse(this.game.registry.get('world'), this.houseId);
    if (house && house.rooms.length !== this.roomCount) this.scene.restart({ houseId: this.houseId, roomId: this.roomId });
  };

  // The picker already saved each change; pick it up and redress on the spot. Keys are
  // reset because the Enter that closed the picker would otherwise reopen it next frame.
  private onCloseChill = () => {
    this.chillOpen = false;
    this.input.keyboard?.resetKeys();
  };

  private onCloseWardrobe = () => {
    this.wardrobeOpen = false;
    this.input.keyboard?.resetKeys();
    this.appearance = loadAppearance();
    this.game.registry.set('appearance', this.appearance);
    this.undress?.();
    const equipped = getEquipped();
    this.skin = equipped.skin;
    this.undress = dressPlayer(this, this.player, this.appearance, this.skin);
    this.stopPet?.();
    this.stopPet = spawnPet(this, this.player, equipped.pet, () => 9.9);
  };

  private onCloseApp = () => {
    this.appOpen = false;
    this.input.keyboard?.resetKeys();
  };

  private onMenuChoice = ({ index }: { index: number | null }) => {
    const menu = this.menu;
    this.menu = null;
    this.input.keyboard?.resetKeys();
    if (menu && index !== null) menu[index]?.();
  };

  private onCommitLayout = ({ roomId, layout }: { roomId: string; layout: InteriorLayout }) => {
    if (roomId !== this.roomId) return;
    if (this.fingerprint) saveLayout(this.fingerprint, roomId, layout);
    else if (mayBuild()) {
      // Someone else's room: shown changed here at once, and the host is asked to keep it.
      const layouts = (this.game.registry.get('sessionLayouts') as Record<string, InteriorLayout> | undefined) ?? {};
      this.game.registry.set('sessionLayouts', { ...layouts, [roomId]: layout });
      void askHost({ op: 'layout', roomId, layout }).then((r) => {
        if (!r.ok) bus.emit('guest-refused', { error: r.error });
      });
    } else return;
    this.scene.restart({ houseId: this.houseId, roomId });
  };

  // A note renamed while its furniture is in this room: the furniture opens it by its new name.
  private renamed = new Map<string, NoteRef>();
  private onNoteRenamed = ({ from, to }: { from: string; to: string }) => {
    const world = this.game.registry.get('world') as WorldModel | undefined;
    const note = world?.regions.flatMap((r) => r.houses.flatMap((h) => h.rooms.flatMap((rm) => rm.notes))).find((n) => n.id === to);
    if (!note) return;
    for (const [k, n] of this.renamed) if (n.id === from) this.renamed.set(k, note);
    this.renamed.set(from, note);
    this.layout = movedLayout(this.layout, from, to);
  };

  // A visitor changed this room: shown as soon as nothing's open over it.
  private onRoomChanged = ({ roomId }: { roomId: string }) => {
    if (roomId === this.roomId && !this.overlayOpen() && !this.exiting) this.scene.restart({ houseId: this.houseId, roomId });
  };

  private onTeleportOut = () => {
    this.exiting = true;
    beamOut(this, this.player);
  };

  // Visiting, and allowed to customize rooms now, or no longer.
  private onPermsChanged = () => {
    if (!this.overlayOpen() && !this.exiting) this.scene.restart({ houseId: this.houseId, roomId: this.roomId });
  };

  private onWorldUpdated = () => {
    if (this.fingerprint || this.editingLayout) return;
    const layouts = this.game.registry.get('sessionLayouts') as Record<string, InteriorLayout> | undefined;
    const next = layouts?.[this.roomId];
    if (next && JSON.stringify(next) !== JSON.stringify(this.layout)) this.scene.restart({ houseId: this.houseId, roomId: this.roomId });
  };


  constructor() {
    super('InteriorScene');
  }

  init(data: { houseId: string; roomId?: string; fromRoomId?: string; noteId?: string }) {
    this.houseId = data.houseId;
    this.roomId = data.roomId ?? data.houseId;
    this.fromRoomId = data.fromRoomId;
    this.arriveNoteId = data.noteId;
    this.renamed = new Map();
    this.shelfOpen = false;
    this.noteOpen = false;
    this.wardrobeOpen = false;
    this.appOpen = false;
    this.chillOpen = false;
    this.exiting = false;
    this.editingLayout = false;
    this.blocked = new Set();
    this.shelfApproach = new Set();
    this.approach = new Map();
    this.actions = new Map();
    this.pose = null;
    this.menu = null;
    this.shelfWardrobe = null;
    this.undress = null;
    this.doors = new Map();
    this.labels = [];
    this.doorAhead = new Map();
  }

  create() {
    setPlace('indoors');
    setGround(() => 'wood');
    const world = this.game.registry.get('world') as WorldModel | undefined;
    const house = findHouse(world, this.houseId);

    if (!house) {
      this.add.text(20, 20, 'Loading house...', { color: '#ffffff' });
      return;
    }

    const room = house.rooms.find((r) => r.id === this.roomId) ?? house.rooms[0];
    this.roomId = room.id;
    this.roomCount = house.rooms.length;
    this.isEntrance = room.id === house.id;

    this.fingerprint = this.game.registry.get('vaultFingerprint') as string | undefined;
    const sessionLayouts = this.game.registry.get('sessionLayouts') as Record<string, InteriorLayout> | undefined;
    const saved = this.fingerprint
      ? getLayout(this.fingerprint, room.id)
      : (sessionLayouts?.[room.id] ?? null);
    this.layout = saved ?? computeDefaultLayout(house, room);
    const [w, h] = ROOM_SIZES[this.layout.roomSize];
    [this.doorGx, this.doorGy] = doorPositionFor(w, h);
    this.roomPxW = w * TILE;
    this.roomPxH = h * TILE;
    // Every room size is drawn at the scale the largest one needs, so a small room looks
    // small. A view too small for that at the usual pixel size gets a step smaller
    // (game/config.ts).
    const [lw, lh] = LARGEST_ROOM_PX;
    const minView = this.game.registry.get('minView') as [number, number] | null | undefined;
    if (minView?.[0] !== lw || minView?.[1] !== lh) this.game.registry.set('minView', [lw, lh]);

    // The entrance has a doorway per other room. Rooms beyond the wall's capacity get no door;
    // their notes are still on the entrance bookshelf. Rooms are added from CUSTOMIZE, only by
    // the town's owner and only in a house with its own folder (a "Main" house's subfolder
    // would parse as a new house, not a room).
    const others = this.isEntrance ? house.rooms.slice(1) : [];
    this.canAddRooms = this.isEntrance && this.game.registry.get('role') !== 'guest' && house.id.includes('/');
    const slots = doorSlots(this.layout, CATALOG_BY_ID, others.length);
    others.forEach((r, i) => {
      if (slots[i]) this.addDoor({ slot: slots[i], roomId: r.id, name: r.name });
    });
    const shelfGx = this.layout.shelf.gx;
    const shelfGy = this.layout.shelf.gy;

    const noteCount = house.rooms.reduce((n, r) => n + r.notes.length, 0);
    // this.layout.floorFrame/wallTriple are indices into FLOOR_FRAMES/WALL_TRIPLES
    // (see lib/interiorLayout.ts's computeDefaultLayout) — look up the real frame
    // number/triple here, never store the raw frame number in the layout itself.
    const floorFrame = FLOOR_FRAMES[this.layout.floorFrame] ?? FLOOR_FRAMES[0];
    const [wallTop, wallMid, wallBase] = WALL_TRIPLES[this.layout.wallTriple] ?? WALL_TRIPLES[0];

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        this.add.image(x * TILE, y * TILE, 'interior-floor', floorFrame).setOrigin(0, 0).setDepth(0);

        const isDoorway = (x === this.doorGx && y === this.doorGy) || this.doors.has(`${x},${y}`);
        const isPerimeter = x === 0 || y === 0 || x === w - 1 || y === h - 1;
        if (!isPerimeter || isDoorway) continue;

        let frame = wallMid;
        if (y === 0) frame = wallTop;
        else if (y === h - 1) frame = wallBase;
        this.add.image(x * TILE, y * TILE, 'interior-walls', frame).setOrigin(0, 0).setDepth(1);
      }
    }

    // Back wall gets a second row so the shelf has something to lean on — only
    // when the shelf is actually against the top wall, or something hangs on that row;
    // moved elsewhere, the shelf is just a free-standing piece like any other furniture.
    const hangsLow = this.layout.placements.some((p) => {
      const entry = CATALOG_BY_ID[p.item];
      return entry?.layer === 'wall' && p.gy + entry.footprint[1] > SHELF_GY;
    });
    if (shelfGy === SHELF_GY || hangsLow) {
      for (let x = 1; x < w - 1; x++) {
        if (this.doors.has(`${x},0`)) continue;
        this.add.image(x * TILE, SHELF_GY * TILE, 'interior-walls', wallBase).setOrigin(0, 0).setDepth(1);
        this.blocked.add(`${x},${SHELF_GY}`);
      }
    }

    // The bookshelf is three verified 32x32 shelf frames side by side; a fridge, cabinet or
    // wardrobe standing in for it is its catalog sprite.
    const [shelfW, shelfH] = shelfSize(this.layout.shelf, CATALOG_BY_ID);
    const shelfEntry = this.layout.shelf.item ? CATALOG_BY_ID[this.layout.shelf.item] : undefined;
    const shelfImages = shelfEntry
      ? [this.add.image(shelfGx * TILE, shelfGy * TILE, shelfEntry.textureKey, shelfEntry.frameKey)]
      : Array.from({ length: SHELF_SEGMENTS }, (_, s) =>
          this.add.image((shelfGx + s * 2) * TILE, shelfGy * TILE, furnitureTextureKey(SHELF_SHEET), 'shelf'));
    for (const img of shelfImages) {
      img.setOrigin(0, 0).setDepth(5).setInteractive({ useHandCursor: true });
      img.on('pointerdown', () => this.useShelf());
    }
    if (shelfEntry && FURNITURE_ACTIONS[shelfEntry.category] === 'wardrobe') this.shelfWardrobe = shelfEntry.name;
    for (const cell of footprintCells(shelfGx, shelfGy, shelfW, shelfH)) this.blocked.add(cell);
    for (let x = shelfGx; x < shelfGx + shelfW; x++) {
      this.shelfApproach.add(`${x},${shelfGy + shelfH}`);
    }

    // Name and CUSTOMIZE share the top wall's row in the top-right corner, so they never cover
    // the bookshelf; the name gets whatever the door slots and the coin purse leave free.
    const labelRightX = w * TILE - 3;
    this.label(labelRightX, 1, this.isEntrance ? house.name : room.name, 1, 0, {
      suffix: ` (${this.isEntrance ? noteCount : room.notes.length})`,
      maxWidth: labelRightX - Math.max(w - 1 - HEADER_TILES, TOP_FIRST_GX) * TILE,
      action: !mayBuild() ? undefined
        : { text: 'CUSTOMIZE', color: '#ffe066', onClick: () => this.openEditor(), tour: 'customize' },
    });

    // The house's flashcards and quiz, without having to know that a desk opens them.
    if (noteCount > 0 && house.name !== REFERENCES) {
      this.label(3, h * TILE - 2, '', 0, 1, {
        bare: true,
        action: { text: 'STUDY', color: '#9fe08a', onClick: () => this.openMenu('Study this house', this.studyOptions()), tour: 'study' },
      });
    }

    for (const door of this.doors.values()) this.drawDoorLabel(door);

    const allNotes = house.rooms.flatMap((r) => r.notes);
    for (const placement of this.layout.placements) {
      this.renderPlacement(placement, allNotes);
    }

    this.label(this.doorGx * TILE + TILE / 2, h * TILE - 2, this.isEntrance ? 'EXIT' : 'BACK', 0.5, 1, { tour: 'exit' });

    const isWalkable: Walkable = (gx, gy) => {
      if (gx === this.doorGx && gy === this.doorGy) return true;
      if (this.doors.has(`${gx},${gy}`)) return true;
      if (gx <= 0 || gy <= 0 || gx >= w - 1 || gy >= h - 1) return false;
      return !this.blocked.has(`${gx},${gy}`);
    };

    // Back from a room: stand just inside its doorway, not at the house's front door. Fast travel
    // lands the player at the note's furniture; a note that only lives on the bookshelf lands
    // them at the shelf instead. Anything unwalkable falls back to the door.
    const back = this.fromRoomId ? [...this.doors.values()].find((d) => d.roomId === this.fromRoomId) : undefined;
    const arriveNote = this.arriveNoteId ? allNotes.find((n) => n.id === this.arriveNoteId) : undefined;
    let [spawnGx, spawnGy] = back ? back.slot.inside[0] : [this.doorGx, this.doorGy];
    if (arriveNote) {
      const candidates = [
        ...[...this.approach].filter(([, n]) => n.id === arriveNote.id).map(([k]) => k),
        ...this.shelfApproach,
      ];
      const hit = candidates.map((k) => k.split(',').map(Number)).find(([gx, gy]) => isWalkable(gx, gy));
      if (hit) [spawnGx, spawnGy] = hit;
    }

    const spawn = tileToWorld(spawnGx, spawnGy);
    this.player = this.add.sprite(spawn.x, spawn.y, 'player');
    this.player.setOrigin(0.5, 0.64);
    this.player.setDepth(10);
    this.appearance = (this.game.registry.get('appearance') as Appearance | undefined) ?? DEFAULT_APPEARANCE;
    this.skin = getEquipped().skin;
    this.undress = dressPlayer(this, this.player, this.appearance, this.skin);
    this.stopPet = spawnPet(this, this.player, getEquipped().pet, () => 9.9);

    this.movement = new GridMovement(this, this.player, isWalkable);
    this.movement.doors = { at: (gx, gy) => (gx === this.doorGx && gy === this.doorGy) || this.doors.has(`${gx},${gy}`), reach: 1 };
    // Back from a room you're often still holding the key that walked you out, and a bottom-wall
    // doorway is right behind you.
    if (back) this.movement.ignoreHeldKeys();
    const sceneId = `house:${this.roomId}` as const;
    this.movement.onStep = (gx, gy, facing) => setSelfPresence({ scene: sceneId, gx, gy, facing });
    trackMovement(this, this.movement);
    setSelfPresence({ scene: sceneId, gx: spawnGx, gy: spawnGy, facing: arriveNote ? 'up' : 'down' });
    attachRemotePlayers(this, sceneId, this.player);

    this.indicator = this.label(0, 0, '!', 0.5, 1, { color: '#ffe066', bare: true, visible: false });
    this.doorHint = this.label(0, 0, '', 0.5, 1, { visible: false });
    setLabelSource(this.projectLabels);

    const keyboard = this.input.keyboard!;
    this.spaceKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.enterKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
    const cursors = keyboard.createCursorKeys();
    const wasd = keyboard.addKeys('W,A,S,D') as Record<string, Phaser.Input.Keyboard.Key>;
    this.standKeys = [cursors.up, cursors.down, cursors.left, cursors.right, ...Object.values(wasd), this.spaceKey, this.enterKey];

    this.cameras.main.setBackgroundColor('#141018');
    this.fitCamera();
    this.scale.on(Phaser.Scale.Events.RESIZE, this.fitCamera);

    this.prevGx = spawnGx;
    this.prevGy = spawnGy;

    if (arriveNote) {
      this.player.play('idle-up');
      this.cameras.main.fadeIn(250, 20, 16, 24);
      this.time.delayedCall(300, () => this.openNote(arriveNote));
    }

    bus.on('close-shelf', this.onCloseShelf);
    bus.on('close-note', this.onCloseNote);
    bus.on('close-interior-editor', this.onCloseEditor);
    bus.on('close-wardrobe', this.onCloseWardrobe);
    bus.on('close-sound-player', this.onCloseChill);
    bus.on('close-meditate', this.onCloseChill);
    bus.on('choice-menu-choice', this.onMenuChoice);
    bus.on('close-study', this.onCloseApp);
    bus.on('close-computer', this.onCloseApp);
    bus.on('close-arcade', this.onCloseApp);
    bus.on('commit-interior-layout', this.onCommitLayout);
    bus.on('world-updated', this.onWorldUpdated);
    bus.on('note-renamed', this.onNoteRenamed);
    bus.on('teleport-out', this.onTeleportOut);
    bus.on('room-changed', this.onRoomChanged);
    bus.on('perms-changed', this.onPermsChanged);
    this.events.once('shutdown', () => {
      bus.off('teleport-out', this.onTeleportOut);
      bus.off('room-changed', this.onRoomChanged);
      bus.off('perms-changed', this.onPermsChanged);
      bus.off('note-renamed', this.onNoteRenamed);
      if (getLabelSource() === this.projectLabels) setLabelSource(null);
      this.scale.off(Phaser.Scale.Events.RESIZE, this.fitCamera);
      bus.off('close-shelf', this.onCloseShelf);
      bus.off('close-note', this.onCloseNote);
      bus.off('close-interior-editor', this.onCloseEditor);
      bus.off('close-wardrobe', this.onCloseWardrobe);
      bus.off('close-sound-player', this.onCloseChill);
      bus.off('close-meditate', this.onCloseChill);
      if (this.pose) bus.emit('rest-end', undefined);
      bus.off('choice-menu-choice', this.onMenuChoice);
      bus.off('close-study', this.onCloseApp);
      bus.off('close-computer', this.onCloseApp);
      bus.off('close-arcade', this.onCloseApp);
      bus.off('commit-interior-layout', this.onCommitLayout);
      bus.off('world-updated', this.onWorldUpdated);
    });
  }

  // A room is only a few hundred pixels across. Show it scaled up by the whole number (pixel
  // art stays crisp only at whole multiples) at which the largest room size fits, centred in
  // the view, so Small, Medium and Large keep their sizes relative to each other. In a window
  // too small for the room even at 1x, follow the player across it instead.
  private roomZoom() {
    const cam = this.cameras.main;
    const [lw, lh] = LARGEST_ROOM_PX;
    return Math.max(1, Math.floor(Math.min(cam.width / lw, cam.height / lh)));
  }

  private label(x: number, y: number, text: string, ox: number, oy: number, extra: Partial<RoomLabel> = {}) {
    const l: RoomLabel = { id: `l${this.labels.length}`, text, x, y, ox, oy, visible: true, ...extra };
    this.labels.push(l);
    return l;
  }

  // Room coordinates to the page's, for the label overlay. Labels keep their size in game
  // pixels whatever the room's zoom; only their positions follow the room.
  private projectLabels = (): SceneLabel[] => {
    const cam = this.cameras.main;
    const rect = this.game.canvas.getBoundingClientRect();
    const px = rect.width / this.scale.width;
    const k = cam.zoom * px;
    return this.labels
      .filter((l) => l.visible)
      .map(({ visible, ...l }) => ({
        ...l,
        x: rect.left + (l.x - cam.worldView.x) * k,
        y: rect.top + (l.y - cam.worldView.y) * k,
        px,
        font: ROOM_LABEL_FONT,
        maxWidth: l.maxWidth === undefined ? undefined : l.maxWidth * k,
      }));
  };

  private fitCamera = () => {
    const cam = this.cameras.main;
    const rw = this.roomPxW, rh = this.roomPxH;
    const zoom = this.roomZoom();
    cam.setZoom(zoom);
    const vw = cam.width / zoom, vh = cam.height / zoom;
    // Bounds at least the view's size, centred on the room, so a room smaller than the view
    // sits in the middle and a bigger one scrolls only as far as its walls.
    cam.setBounds(Math.min(0, Math.round((rw - vw) / 2)), Math.min(0, Math.round((rh - vh) / 2)), Math.max(rw, vw), Math.max(rh, vh));
    cam.startFollow(this.player, true);
  };

  private overlayOpen() {
    return this.shelfOpen || this.noteOpen || this.wardrobeOpen || this.appOpen || this.chillOpen || this.menu !== null || this.editingLayout;
  }

  private openNote(note: NoteRef) {
    if (this.overlayOpen() || this.exiting) return;
    note = this.renamed.get(note.id) ?? note;
    this.noteOpen = true;
    bus.emit('open-note', { note });
  }

  private openShelf() {
    if (this.overlayOpen() || this.exiting) return;
    this.shelfOpen = true;
    bus.emit('open-shelf', { houseId: this.houseId, roomId: this.roomId, look: shelfLook(this.layout.shelf.item) });
  }

  private useShelf() {
    if (this.shelfWardrobe) this.openMenu(this.shelfWardrobe, [['Browse notes', () => this.openShelf()], ['Change outfit', () => this.openWardrobe()]]);
    else this.openShelf();
  }

  private openWardrobe() {
    if (this.overlayOpen() || this.exiting) return;
    this.wardrobeOpen = true;
    bus.emit('open-wardrobe', undefined);
  }

  private openApp(event: 'open-computer' | 'open-arcade') {
    if (this.overlayOpen() || this.exiting) return;
    this.appOpen = true;
    bus.emit(event, { houseId: this.houseId });
  }

  private openStudy(mode: 'flashcards' | 'quiz') {
    if (this.overlayOpen() || this.exiting) return;
    this.appOpen = true;
    bus.emit('open-study', { houseId: this.houseId, mode });
  }

  private openSoundPlayer(entry: CatalogEntry) {
    if (this.overlayOpen() || this.exiting) return;
    this.chillOpen = true;
    bus.emit('open-sound-player', { device: entry.name, tab: tabFor(entry.category) });
  }

  private openMenu(title: string, options: Array<[string, () => void]>) {
    if (this.overlayOpen() || this.exiting) return;
    this.menu = options.map(([, run]) => run);
    bus.emit('open-choice-menu', { title, options: options.map(([label]) => label) });
  }

  private openEditor() {
    if (this.overlayOpen() || this.exiting) return;
    this.editingLayout = true;
    bus.emit('open-interior-editor', {
      houseId: this.houseId,
      roomId: this.roomId,
      layout: this.layout,
      doorsNeeded: this.doors.size,
      roomNames: [...this.doors.values()].map((d) => d.name),
      canAddRooms: this.canAddRooms,
    });
  }

  private addDoor(door: Door) {
    this.doors.set(`${door.slot.gx},${door.slot.gy}`, door);
    for (const [x, y] of door.slot.inside) this.doorAhead.set(`${x},${y}`, door);
  }

  private drawDoorLabel(door: Door) {
    const { gx, gy, side } = door.slot;
    const text = shorten(door.name, side === 'top' || side === 'bottom' ? 4 : 8);
    const cx = gx * TILE + TILE / 2;
    const cy = gy * TILE + TILE / 2;
    if (side === 'top') this.label(cx, 2, text, 0.5, 0);
    else if (side === 'bottom') this.label(cx, (gy + 1) * TILE - 2, text, 0.5, 1);
    else if (side === 'left') this.label(TILE + 2, cy, text, 0, 0.5);
    else this.label(gx * TILE - 2, cy, text, 1, 0.5);
  }

  private enterRoom(roomId: string) {
    this.exiting = true;
    sfx('doorOpen');
    this.scene.restart({ houseId: this.houseId, roomId });
  }

  private studyOptions(): Array<[string, () => void]> {
    return [['Flashcards', () => this.openStudy('flashcards')], ['Quiz', () => this.openStudy('quiz')]];
  }

  private optionsFor(piece: PieceAction): Array<[string, () => void]> {
    switch (piece.action) {
      case 'sit': return [['Sit down', () => this.takePose(piece, 'sit')]];
      case 'lie': return [['Lie down', () => this.takePose(piece, 'lie')]];
      case 'wardrobe': return [['Change outfit', () => this.openWardrobe()]];
      case 'study': return this.studyOptions();
      case 'computer': return [['Use computer', () => this.openApp('open-computer')]];
      case 'arcade': return [['Play games', () => this.openApp('open-arcade')]];
      case 'listen': return [[piece.entry.category === 'noise_machine' ? 'Play sounds' : 'Play music', () => this.openSoundPlayer(piece.entry)]];
      case 'meditate': return [['Meditate', () => this.takePose(piece, 'sit')]];
    }
  }

  // One thing to do runs at once; more (a note on a desk, a computer on it) asks which.
  // A piece standing on the table comes before the table.
  private use(note: NoteRef | undefined, pieces: PieceAction[]) {
    const sorted = [...pieces].sort((a, b) => Number(b.entry.layer === 'tabletop') - Number(a.entry.layer === 'tabletop'));
    const options: Array<[string, () => void]> = [];
    if (note) options.push(['Read note', () => this.openNote(note)]);
    for (const p of sorted) options.push(...this.optionsFor(p));
    if (options.length === 1) options[0][1]();
    else if (options.length > 1) this.openMenu(note?.title ?? sorted[0].entry.name, options);
  }

  private takePose(piece: PieceAction, kind: 'sit' | 'lie') {
    const { gx, gy } = this.movement.getTile();
    this.indicator.visible = false;
    sfx(kind);
    const undo =
      kind === 'sit'
        ? sit(this, this.player, piece.entry, piece.placement)
        : lie(this, this.player, piece.entry, piece.placement, this.appearance, this.skin);
    this.pose = { undo, gx, gy, held: new Set(this.standKeys.filter((k) => k.isDown)) };
    if (piece.action === 'meditate') {
      this.chillOpen = true;
      bus.emit('open-meditate', undefined);
    } else {
      bus.emit('rest-start', { kind });
    }
  }

  // Reading JustDown clears it: a Space/Enter that stood you up must not also count as a
  // fresh press next frame, back on the approach tile, and sit you straight down again.
  private standUp() {
    if (!this.pose) return;
    Phaser.Input.Keyboard.JustDown(this.spaceKey);
    Phaser.Input.Keyboard.JustDown(this.enterKey);
    this.pose.undo();
    bus.emit('rest-end', undefined);
    this.movement.snapTo(this.pose.gx, this.pose.gy);
    this.player.setFlipX(false).play('idle-down', true);
    this.pose = null;
  }

  // Keys held when the pose began are ignored until they've been let go; Phaser's own
  // JustDown can't be used because it stays true for any press nothing has read yet.
  private wantsToStand() {
    const held = this.pose!.held;
    for (const key of this.standKeys) {
      if (!key.isDown) held.delete(key);
      else if (!held.has(key)) return true;
    }
    return false;
  }

  private renderPlacement(placement: FurniturePlacement, allNotes: NoteRef[]) {
    const entry = CATALOG_BY_ID[placement.item];
    if (!entry || missingExtra(entry, (k) => this.textures.exists(k))) return;
    const [fw, fh] = entry.footprint;
    const { gx, gy, rotation } = placement;
    const walkable = WALKABLE.has(entry.category);

    // A tabletop piece on a surface stands on its top, not in front of it.
    const under = entry.layer === 'tabletop' ? surfaceUnder(this.layout, CATALOG_BY_ID, gx, gy) : null;
    const lift = under === null ? 0 : (SURFACES[CATALOG_BY_ID[this.layout.placements[under].item].category] ?? 0);
    // A sprite taller than its footprint stands on it and overhangs the tiles behind, so pieces
    // further down the room draw over the ones behind them.
    const view = entry.views ? windowView(new Date().getHours()) : 'day';
    const frame = view !== 'day' && entry.views?.[view] !== undefined ? `${entry.frameKey}@${view}` : entry.frameKey;
    const img = this.add
      .image(gx * TILE, (gy + fh) * TILE - entry.rect[3] - lift, entry.textureKey, frame)
      .setOrigin(0, 0)
      .setDepth(LAYER_DEPTH[entry.layer] + (gy + fh) / 1000);

    if (entry.rotations.length > 2) {
      img.setOrigin(0.5, 0.5).setPosition((gx + fw / 2) * TILE, (gy + fh / 2) * TILE).setAngle(rotation);
    } else if (rotation === 180) {
      img.setFlipX(true);
    }

    for (let i = 0; i < fw; i++) {
      for (let j = 0; j < fh; j++) {
        const key = `${gx + i},${gy + j}`;
        if (!walkable) this.blocked.add(key);
      }
    }

    const apKey = `${gx + Math.floor(fw / 2)},${gy + fh}`;
    const note = placement.noteId ? allNotes.find((n) => n.id === placement.noteId) : undefined;
    if (note) {
      img.setInteractive({ useHandCursor: true });
      img.on('pointerdown', () => this.openNote(note));
      this.approach.set(apKey, note);
    }

    const action = FURNITURE_ACTIONS[entry.category];
    if (!action) return;
    // A computer on a desk is used from in front of the desk, along its whole front edge.
    const surface = under === null ? null : this.layout.placements[under];
    const surfaceEntry = surface ? CATALOG_BY_ID[surface.item] : undefined;
    const keys = surface && surfaceEntry
      ? Array.from({ length: surfaceEntry.footprint[0] }, (_, i) => `${surface.gx + i},${surface.gy + surfaceEntry.footprint[1]}`)
      : [apKey];
    for (const key of keys) {
      const list = this.actions.get(key) ?? [];
      if (!list.some((p) => p.action === action)) list.push({ action, entry, placement });
      this.actions.set(key, list);
    }
  }

  update() {
    if (!this.player || !this.movement) return;
    // A quiz battle is going on over the room (components/QuizBattle.tsx).
    if (this.overlayOpen() || this.exiting || this.game.registry.get('panelOpen')) return;

    if (this.pose) {
      if (this.wantsToStand()) this.standUp();
      return;
    }

    this.movement.update();

    const { gx, gy } = worldToTile(this.player.x, this.player.y);

    // Just in, you're standing in the doorway: walking on out of it leaves again.
    const onExit = gx === this.doorGx && gy === this.doorGy;
    const leaving = onExit && !this.movement.isMoving() && this.movement.pressing('down');
    if (gx !== this.prevGx || gy !== this.prevGy || leaving) {
      this.prevGx = gx;
      this.prevGy = gy;
      if (onExit) {
        this.exiting = true;
        if (this.isEntrance) bus.emit('exit-house', undefined);
        else {
          sfx('doorClose');
          this.scene.restart({ houseId: this.houseId, fromRoomId: this.roomId });
        }
        return;
      }
      const door = this.doors.get(`${gx},${gy}`);
      if (door) {
        this.enterRoom(door.roomId);
        return;
      }
    }

    const settled = !this.movement.isMoving();
    const here = `${gx},${gy}`;
    const atShelf = settled && this.shelfApproach.has(here);
    const note = settled ? this.approach.get(here) : undefined;
    const pieces = settled ? (this.actions.get(here) ?? []) : [];
    if (atShelf || note || pieces.length > 0) {
      Object.assign(this.indicator, { x: this.player.x, y: this.player.y - 34, visible: true });
      if (Phaser.Input.Keyboard.JustDown(this.spaceKey) || Phaser.Input.Keyboard.JustDown(this.enterKey)) {
        if (atShelf && !note) this.useShelf();
        else this.use(note, pieces);
      }
    } else {
      this.indicator.visible = false;
    }

    // Door labels are cut short; standing in front of one spells out where it goes.
    const ahead = settled ? this.doorAhead.get(here) : undefined;
    if (ahead) {
      const y = this.indicator.visible ? this.player.y - 50 : this.player.y - 34;
      Object.assign(this.doorHint, { text: ahead.name, x: this.player.x, y, visible: true });
    } else {
      this.doorHint.visible = false;
    }
  }
}
