import Phaser from 'phaser';
import type { Appearance, House, MaterialId, Region, RoofColor, TownBiome, WallColor, WorldModel } from '@/lib/types';
import { DEFAULT_APPEARANCE } from '@/lib/characterCatalog';
import { regionSize } from '@/lib/vault/parse';
import { buildHouses, buildRoads, type Entry } from '@/game/tilemap';
import { GridMovement, TILE, tileToWorld, worldToTile } from '@/game/gridMovement';
import { dressPlayer } from '@/game/playerSprite';
import { spawnPet } from '@/game/pet';
import { trackMovement } from '@/game/achievementHooks';
import { getEquipped } from '@/lib/achievementStore';
import { npcInReach, spawnNpcs, type NpcSpawnArea } from '@/game/npc';
import { standExamBoard, type ExamBoard } from '@/game/examBoard';
import { AP_EXAMS } from '@/lib/apExams';
import { PRESETS } from '@/lib/presets/worlds';
import { applyExteriorOverride, getExteriorOverride, saveExteriorOverride } from '@/lib/exteriorStore';
import { bus } from '@/game/bus';
import { attachRemotePlayers } from '@/game/remotePlayers';
import { hash } from '@/lib/types';
import {
  DEFAULT_MATERIAL, DEFAULT_WALL_COLOR, HOUSE_DOOR, HOUSE_FOOTPRINT, HOUSE_VARIANTS, ROOF_COLORS, STARTER_HOUSE_VARIANT, houseTextureKey,
} from '@/lib/houseCatalog';
import { arrangeHouses, decorateTown, ownedRing, regionCells } from '@/game/decorate';
import { onOtherTab } from '@/lib/otherTabs';
import { houseFits, spotForShape, treesInTheWay } from '@/game/housePlacement';
import { key, putUp, type Scenery, type TreeRecord, type WorldGrid } from '@/game/worldGrid';
import { buildGround, GID_WATER, retileRoads, type Ground as GroundTiles } from '@/game/ground';
import { placePonds, renderWater } from '@/game/water';
import { placePlazas, postsOf, renderPlazas, renderYards } from '@/game/townProps';
import { buildForestBorder, buildGroundCover, buildGroves } from '@/game/nature';
import { attachDaylight } from '@/game/daylight';
import { attachAmbience } from '@/game/ambience';
import { openedName } from '@/lib/ownWorlds';
import { DEFAULT_TOWN_BIOME } from '@/lib/biome';
import { BIOME_BACKDROP, skin, skinAnim } from '@/game/biomeArt';
import { ensureWinterTextures } from '@/game/winterArt';
import { ensureDesertTextures } from '@/game/desertArt';
import { setPlace } from '@/game/audio/music';
import { setGround, sfx, type Ground } from '@/game/audio/sfx';
import { getLabelSource, setLabelSource, type SceneLabel } from '@/game/sceneLabels';
import { MINIMAP_LAND, MINIMAP_TILE, getMinimapSource, setMinimapSource, type MinimapSource } from '@/game/minimap';
import { askHost, currentPresences, mayBuild, setSelfPresence } from '@/lib/multiplayer/session';
import { beamIn, beamOut } from '@/game/teleport';
import {
  BRUSH, GROUND_PRICE, PLOT, PLOT_MARGIN, PLOT_PRICE, TOWN_PROP_BY_ID, emptyTownEdits, loadTownEdits, parseTownEdits, saveTownEdits, takeUndecorated,
  type GroundPaint, type TownEdits, type TownProp, type TownTool,
} from '@/lib/townEdits';
import {
  buildable, claimProp, cutTrees, drawProp, fellTree, treeAt, paintWater, waterable, drawTallGrass, paintable, paintRoads, placeProps, propCells,
  releaseProp, renderTallGrass,
} from '@/game/townEdits';
import { spend, walletNow } from '@/lib/walletStore';
import { cloudArea, drawPlotCloud, openPlot, partClouds, plotAt, plotReachable, plotsAround, type Plot, type PlotCloud } from '@/game/plots';

const REGION_PAD = 8;
// Solid forest around the whole town, so the map ends in trees instead of flat grass.
const BORDER = 7;

export default class OverworldScene extends Phaser.Scene {
  private movement: GridMovement | null = null;
  private player: Phaser.GameObjects.Sprite | null = null;
  private doors = new Map<string, string>();
  private lastDoorKey: string | null = null;
  // Ground hidden by a house's roof, and whose; that house is see-through while the player is back there.
  private behind = new Map<string, string>();
  private houseParts = new Map<string, Phaser.GameObjects.Image[]>();
  private seeThrough: string | null = null;
  private fingerprint: string | undefined;
  private examBoard: ExamBoard | null = null;
  private npcPrompt: (() => SceneLabel[]) | null = null;
  private editingExterior = false;
  private houseLabels: { id: string; text: string; x: number; y: number; w: number }[] = [];

  // Village building: the town's grid and the player's edits to it, kept live while building.
  private grid: WorldGrid | null = null;
  private town: TownEdits = emptyTownEdits();
  private propObjects = new Map<TownProp, Phaser.GameObjects.GameObject[]>();
  // Ground painted this visit, drawn as plain tiles until the town is rebuilt on Done.
  private paintObjects = new Map<string, Phaser.GameObjects.GameObject[]>();
  private building = false;
  private tool: TownTool | null = null;
  private hover: Phaser.GameObjects.Graphics | null = null;
  // Set when a brush stroke added or took away water: the town is redrawn when it ends.
  private waterChanged = false;
  // Land for sale around the town (game/plots.ts), the shade over each locked one, and the
  // town's size in plots.
  private plots: Plot[] = [];
  private plotClouds = new Map<string, PlotCloud>();
  private plotSize: [number, number] = [0, 0];
  // Every plot not bought is under cloud, and the forest beyond it. The ones touching the town
  // or land already bought can be bought next. Set while a bought plot's clouds part.
  private forSale = new Set<string>();
  private clouded: (x: number, y: number) => boolean = () => false;
  private plotAtTile: (x: number, y: number) => string = () => '';
  private revealing = false;
  private plotHover: Phaser.GameObjects.Graphics | null = null;
  private ground: GroundTiles | null = null;

  private onCommitExterior = ({
    houseId,
    variant,
    material,
    wallColor,
    roofColor,
  }: {
    houseId: string;
    variant: number;
    material: MaterialId;
    wallColor: WallColor;
    roofColor: RoofColor;
  }) => {
    const at = mayBuild() ? this.reshapeHouse(houseId, variant) : null;
    if (this.fingerprint) saveExteriorOverride(this.fingerprint, houseId, variant, material, wallColor, roofColor);
    else if (mayBuild()) {
      // Someone else's house: shown changed here at once, and the host is asked to keep it.
      const world = this.game.registry.get('world') as WorldModel | undefined;
      const house = world?.regions.flatMap((r) => r.houses).find((h) => h.id === houseId);
      if (house) applyExteriorOverride(house, { variant, material, wallColor, roofColor });
      void askHost({ op: 'exterior', houseId, variant, material, wallColor, roofColor, ...(at ? { at } : {}) }).then((r) => {
        if (!r.ok) bus.emit('guest-refused', { error: r.error });
      });
    } else return;
    // Preserve the player's position across the restart, the same way exiting a house does via
    // the registry's one-shot `returnTile` — otherwise the player would visually teleport back
    // to the first house's entry every time they customize a building elsewhere on the map.
    if (this.player) {
      let { gx, gy } = worldToTile(this.player.x, this.player.y);
      // Standing where the house now is: back in front of its door.
      const [w, h] = HOUSE_FOOTPRINT[variant] ?? HOUSE_FOOTPRINT[0];
      const [dx, dy] = HOUSE_DOOR[variant] ?? HOUSE_DOOR[0];
      if (at && gx >= at[0] && gx < at[0] + w && gy >= at[1] && gy < at[1] + h) [gx, gy] = [at[0] + dx, at[1] + dy + 2];
      this.game.registry.set('returnTile', { gx, gy });
    }
    this.scene.restart();
  };

  // Water the player painted: the one thing of theirs a house can't go on.
  private paintedWater = () => new Set(Object.keys(this.town.ground).filter((k) => this.town.ground[k] === 'water'));

  // A house taking another shape: where it goes, with every other house staying put and any decorations
  // it covers back in the player's bag. Null when its shape isn't changing.
  private reshapeHouse(houseId: string, variant: number): [number, number] | null {
    const world = this.game.registry.get('world') as WorldModel | undefined;
    const house = world?.regions.flatMap((r) => r.houses).find((h) => h.id === houseId);
    const rect = this.grid?.houses.find((r) => r.houseId === houseId);
    if (!this.grid || !rect || !house) return null;
    const [w, h] = HOUSE_FOOTPRINT[variant] ?? HOUSE_FOOTPRINT[0];
    if (rect.w === w && rect.h === h && house.variant === variant) return null;
    const at = spotForShape(this.grid, rect, variant, this.paintedWater());
    if (!at) return null;
    for (const r of this.grid.houses) this.town.houses[r.houseId] ??= [r.gx, r.gy];
    this.town.houses[houseId] = at;
    this.town.size = [...this.plotSize];
    this.clearLot(at, variant);
    this.saveTown();
    return at;
  }

  private onTeleportOut = () => {
    if (this.player) beamOut(this, this.player);
  };

  private onTeleportIn = () => {
    this.game.registry.remove('arriving');
    if (this.player) beamIn(this, this.player);
  };

  private onCloseExteriorEditor = () => {
    this.editingExterior = false;
  };

  private onWorldUpdated = ({ exteriorChanged }: { exteriorChanged: boolean }) => {
    if (!exteriorChanged || !this.player) return;
    if (this.building) return this.rebuildKeepingBuild();
    const { gx, gy } = worldToTile(this.player.x, this.player.y);
    this.game.registry.set('returnTile', { gx, gy });
    this.scene.restart();
  };

  // The town's look changed (lib/biome.ts applyTownBiome), usually from the building bar: rebuild it in place
  // around the player, and carry on building.
  private onBiomeChange = () => {
    if (this.building) return this.rebuildKeepingBuild();
    if (this.player) {
      const { gx, gy } = worldToTile(this.player.x, this.player.y);
      this.game.registry.set('returnTile', { gx, gy });
    }
    this.scene.restart();
  };

  constructor() {
    super('OverworldScene');
  }

  create() {
    // Back to the usual pixel size if a house room asked for a smaller one (game/config.ts).
    if (this.game.registry.get('minView')) this.game.registry.set('minView', null);
    this.game.registry.events.on('changedata-townBiome', this.onBiomeChange);
    this.events.once('shutdown', () => this.game.registry.events.off('changedata-townBiome', this.onBiomeChange));

    const world = this.game.registry.get('world') as WorldModel | undefined;
    if (!world || world.regions.length === 0) return;

    const biome = (this.game.registry.get('townBiome') as TownBiome | undefined) ?? DEFAULT_TOWN_BIOME;
    setPlace(biome);
    if (biome === 'snow') ensureWinterTextures(this);
    if (biome === 'desert') ensureDesertTextures(this);

    this.doors = new Map();
    this.houseLabels = [];
    this.lastDoorKey = null;
    this.editingExterior = false;
    this.building = false;
    this.tool = null;
    this.hover = null;
    this.marked = [];
    this.trunks = null;
    this.propObjects = new Map();
    this.paintObjects = new Map();

    this.fingerprint = this.game.registry.get('vaultFingerprint') as string | undefined;
    const isGuest = this.game.registry.get('role') === 'guest';
    this.town = isGuest
      ? parseTownEdits(this.game.registry.get('sessionTown'))
      : this.fingerprint ? loadTownEdits(this.fingerprint) : emptyTownEdits();
    if (this.fingerprint) {
      for (const region of world.regions) {
        for (const house of region.houses) {
          const saved = getExteriorOverride(this.fingerprint, house.id);
          if (saved !== null) applyExteriorOverride(house, saved);
        }
      }
    }

    const sizes = world.regions.map((r) => regionSize(r));
    const cols = Math.max(1, Math.ceil(Math.sqrt(world.regions.length)));
    const rows = Math.max(1, Math.ceil(world.regions.length / cols));
    const maxW = Math.max(...sizes.map(([w]) => w));
    const maxH = Math.max(...sizes.map(([, h]) => h));
    const cellW = maxW + REGION_PAD;
    const cellH = maxH + REGION_PAD;
    // The town, rounded up to whole plots, inside the band of plots for sale, inside the forest.
    const plotCols = Math.max(Math.ceil((cols * cellW) / PLOT), this.town.size?.[0] ?? 0);
    const plotRows = Math.max(Math.ceil((rows * cellH) / PLOT), this.town.size?.[1] ?? 0);
    const inset = BORDER + PLOT_MARGIN;
    const worldW = plotCols * PLOT + inset * 2;
    const worldH = plotRows * PLOT + inset * 2;
    // A ready-made world shown for the first time: its houses are laid out here, and it's
    // decorated below once the roads are in.
    const undecorated = !!this.fingerprint && takeUndecorated(this.fingerprint);
    if (undecorated) {
      this.town.plots = ownedRing(plotCols, plotRows);
      this.town.houses = arrangeHouses(world, regionCells(world.regions.length, cols, cellW, cellH, inset, plotCols, plotRows));
    }

    this.add
      .tileSprite(0, 0, worldW * TILE, worldH * TILE, skin(this, biome, 'terrain-grass'))
      .setOrigin(0, 0)
      .setDepth(-1000);

    const blocked = new Set<string>();
    const houseGaps = new Set<string>();
    this.behind = new Map();
    this.houseParts = new Map();
    this.seeThrough = null;
    const houseCells = new Set<string>();
    const entries: Entry[] = [];
    const areas: NpcSpawnArea[] = [];
    const grid: WorldGrid = {
      w: worldW,
      h: worldH,
      seed: hash(world.name),
      border: inset,
      forest: BORDER,
      open: new Set(),
      blocked,
      road: new Set(),
      water: new Set(),
      plaza: new Set(),
      keepClear: new Set(),
      used: new Set(),
      areas: [],
      houses: [],
      lights: [],
      trees: [],
      edgeBushes: new Map(),
      scenery: [],
      cleared: new Set(this.town.cleared),
      biome,
      skin: (k) => skin(this, biome, k),
      skinAnim: (k) => skinAnim(this, biome, k),
    };

    // Houses new to a town that's already laid out: placed once it's been drawn without them (placeNewHouses).
    const settled = Object.keys(this.town.houses).length > 0;
    const added = settled && this.fingerprint && !isGuest ? world.regions.flatMap((r) => r.houses).filter((h) => !this.town.houses[h.id]) : [];

    world.regions.forEach((whole, i) => {
      const region = added.length ? { ...whole, houses: whole.houses.filter((h) => !added.includes(h)) } : whole;
      const [w, h] = sizes[i];
      const originGx = inset + (i % cols) * cellW + Math.floor(REGION_PAD / 2);
      const originGy = inset + Math.floor(i / cols) * cellH + Math.floor(REGION_PAD / 2);
      areas.push({ originGx, originGy, width: w, height: h });
      grid.areas.push({ region, originGx, originGy, width: w, height: h });
      // Houses the player placed stand where they put them (a copy: the world's own house
      // positions size the region, so they're left as laid out).
      const pins = this.town.houses;
      const placed: Region = {
        ...region,
        houses: region.houses.map((hs) => (pins[hs.id] ? { ...hs, gx: pins[hs.id][0] - originGx, gy: pins[hs.id][1] - originGy } : hs)),
      };
      const result = buildHouses(this, placed, originGx, originGy, biome);
      result.blocked.forEach((k) => blocked.add(k));
      result.blocked.forEach((k) => houseCells.add(k));
      result.open.forEach((k) => houseGaps.add(k));
      result.behind.forEach((houseId, k) => this.behind.set(k, houseId));
      result.parts.forEach((parts, houseId) => this.houseParts.set(houseId, parts));
      result.doors.forEach((houseId, key) => this.doors.set(key, houseId));
      entries.push(...result.entries);
      for (const e of result.entries) {
        const house = placed.houses.find((hs) => hs.id === e.houseId)!;
        const [hw, hh] = HOUSE_FOOTPRINT[house.variant] ?? HOUSE_FOOTPRINT[0];
        grid.houses.push({ houseId: house.id, gx: originGx + house.gx, gy: originGy + house.gy, w: hw, h: hh, entryGx: e.gx, entryGy: e.gy });
        grid.keepClear.add(key(e.gx, e.gy));
        grid.keepClear.add(key(e.gx, e.gy + 1));
      }

      for (const house of region.houses) {
        const img = result.houseImages.get(house.id);
        if (img) this.houseLabels.push({ id: `house:${house.id}`, text: house.name, x: img.x + img.displayWidth / 2, y: img.y, w: img.displayWidth });
      }

      if (!isGuest) {
        for (const house of region.houses) {
          const img = result.houseImages.get(house.id);
          if (!img) continue;
          img
            .setData('houseId', house.id)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => this.openExteriorEditor(house));
        }
      }
    });

    // houseId -> door tile, so fast travel can send the player back out the right door.
    const houseDoors = new Map<string, { gx: number; gy: number }>();
    this.doors.forEach((houseId, key) => {
      const [gx, gy] = key.split(',').map(Number);
      houseDoors.set(houseId, { gx, gy });
    });
    this.game.registry.set('houseDoors', houseDoors);

    // Order matters: each step avoids what the earlier ones claimed. Roads come after the
    // plazas and ponds so they route around them, and everything decorative comes after roads.
    buildForestBorder(this, grid);
    // Land bought is town from here on: roads may run onto it, and edits can go down on it.
    this.plots = plotsAround(inset, inset, plotCols, plotRows);
    this.plotSize = [plotCols, plotRows];
    const owned = new Set(this.town.plots);
    for (const p of this.plots) if (owned.has(p.id)) openPlot(grid, p, houseCells);
    this.forSale = new Set(this.plots.filter((p) => !owned.has(p.id) && plotReachable(p, plotCols, plotRows, owned)).map((p) => p.id));
    this.revealing = false;
    const townRight = inset + plotCols * PLOT;
    const townBottom = inset + plotRows * PLOT;
    // The plot a tile's cloud belongs to: forest goes with the plot it borders.
    this.plotAtTile = (x, y) => {
      if (x >= inset && y >= inset && x < townRight && y < townBottom) return '';
      const cx = Math.min(Math.max(x, BORDER), worldW - BORDER - 1);
      const cy = Math.min(Math.max(y, BORDER), worldH - BORDER - 1);
      return `${Math.floor((cx - inset) / PLOT)},${Math.floor((cy - inset) / PLOT)}`;
    };
    this.clouded = (x, y) => {
      const id = this.plotAtTile(x, y);
      return id !== '' && !owned.has(id);
    };
    const { plazas, anchors, wells } = placePlazas(grid, this.town.square);
    this.square = plazas[0] ? [plazas[0].x, plazas[0].y] : null;
    // Where a house was put away the lot stays open: no pond or grove springs up on it, or by it.
    for (const h of this.town.stored) {
      const pin = this.town.houses[h.id];
      if (!pin) continue;
      const [w, high] = HOUSE_FOOTPRINT[this.shapeOf(h.id)] ?? HOUSE_FOOTPRINT[0];
      for (let y = pin[1] - 3; y < pin[1] + high + 3; y++) for (let x = pin[0] - 3; x < pin[0] + w + 3; x++) grid.used.add(key(x, y));
    }
    placePonds(grid);
    // The player's own village edits, each slotted in where it can't move anything else
    // (game/townEdits.ts).
    paintWater(grid, this.town);
    grid.road = buildRoads([...entries, ...anchors], blocked, worldW, worldH, grid.plaza);
    const cut = new Set(this.town.cut);
    cutTrees(grid, cut, true);
    paintRoads(grid, this.town);
    // The square's stone the player took up.
    for (const k of this.town.unpaved) if (grid.plaza.delete(k)) grid.road.delete(k);
    if (undecorated) {
      decorateTown(grid, this.town);
      this.saveTown();
    }
    this.propObjects = placeProps(this, grid, this.town);
    this.paintObjects = renderTallGrass(this, grid, this.town);
    const underfoot: Ground = biome === 'snow' ? 'snow' : biome === 'desert' ? 'sand' : 'grass';
    setGround((gx, gy) => (grid.plaza.has(key(gx, gy)) ? 'stone' : grid.road.has(key(gx, gy)) ? 'road' : underfoot));
    const ground = buildGround(this, grid);
    this.ground = ground;
    renderWater(this, grid, ground.map, GID_WATER);
    const course = PRESETS.find((p) => p.name === world.name);
    const exam = AP_EXAMS.find((e) => e.id === course?.id);
    renderPlazas(this, grid, plazas, wells, !exam);
    this.examBoard = null;
    if (exam && plazas[0]) {
      const at = plazas[0];
      putUp(grid, postsOf(at), () => {
        this.examBoard = standExamBoard(this, at, exam, biome, () => this.openExamBoard());
        for (const dx of [3, 4]) blocked.add(key(at.x + dx, at.y));
        grid.lights.push({ x: (at.x + 4) * TILE, y: at.y * TILE - 12, scale: 1.6 });
        return [this.examBoard.image];
      });
    }
    renderYards(this, grid);
    buildGroves(this, grid);
    buildGroundCover(this, grid);
    cutTrees(grid, cut, false);
    for (const k of houseGaps) if (!grid.used.has(k)) blocked.delete(k);
    // A side of a plot's cloud faces clear land when the plot (or town) there isn't clouded.
    const allPlots = new Set(this.plots.map((p) => p.id));
    const cloudy = (i: number, j: number) => {
      const id = `${i},${j}`;
      return allPlots.has(id) ? !owned.has(id) : !(i >= 0 && j >= 0 && i < plotCols && j < plotRows);
    };
    const clearSides = (p: Plot) => ({
      left: !cloudy(p.i - 1, p.j),
      right: !cloudy(p.i + 1, p.j),
      top: !cloudy(p.i, p.j - 1),
      bottom: !cloudy(p.i, p.j + 1),
    });
    this.plotClouds = new Map(
      this.plots
        .filter((p) => !owned.has(p.id))
        .map((p) => [p.id, drawPlotCloud(this, p, cloudArea(p, plotCols, plotRows, worldW, worldH), clearSides(p))]),
    );
    // Land just bought: the town has been redrawn with it under its clouds, which now part.
    const revealed = this.plots.find((p) => p.id === this.game.registry.get('revealPlot'));
    this.game.registry.remove('revealPlot');
    if (revealed) {
      this.revealing = true;
      const cloud = drawPlotCloud(this, revealed, cloudArea(revealed, plotCols, plotRows, worldW, worldH), clearSides(revealed));
      this.time.delayedCall(120, () => partClouds(this, cloud, () => (this.revealing = false)));
    }
    this.plotHover = this.add.graphics().setDepth(1e6 - 1);
    // Rebuilt after buying land while building: carry on building.
    if (this.game.registry.get('resumeBuilding')) {
      this.onOpenTownEditor();
      // The same tool still in hand.
      this.tool = (this.game.registry.get('resumeTool') as TownTool | null) ?? null;
    }
    this.game.registry.remove('resumeBuilding');
    this.game.registry.remove('resumeTool');
    this.grid = grid;
    if (this.placeNewHouses(grid, added)) return;

    // Coming back out of a house puts the player on the road in front of that door.
    const returnTile = this.game.registry.get('returnTile') as { gx: number; gy: number } | undefined;
    this.game.registry.remove('returnTile');
    const first = entries[0];
    let spawnGx = returnTile ? returnTile.gx : first ? first.gx : Math.floor(worldW / 2);
    let spawnGy = returnTile ? returnTile.gy : first ? first.gy + 2 : Math.floor(worldH / 2);
    // Beamed in from another world: a step to the side of the door, where its owner often stands.
    if (this.game.registry.get('arriving') && !returnTile) spawnGx += 1;
    // A saved returnTile can be stale after an exterior-variant commit reshapes the world —
    // regionSize() growing or shrinking shifts every region's shared cellW/cellH origin, so a
    // tile that was valid before the restart can now sit outside the new world. Clamp before
    // (and after) the walkable-search loop so a shrink never strands the player off-camera.
    spawnGx = Math.min(Math.max(spawnGx, 0), worldW - 1);
    spawnGy = Math.min(Math.max(spawnGy, 0), worldH - 1);
    let guard = 0;
    while ((blocked.has(`${spawnGx},${spawnGy}`) || this.doors.has(`${spawnGx},${spawnGy}`)) && guard < worldH) {
      spawnGy += 1;
      guard += 1;
    }
    spawnGy = Math.min(spawnGy, worldH - 1);

    const spawn = tileToWorld(spawnGx, spawnGy);
    const player = this.add.sprite(spawn.x, spawn.y, 'player');
    player.setOrigin(0.5, 0.64);
    player.setDepth(player.y);
    const appearance = (this.game.registry.get('appearance') as Appearance | undefined) ?? DEFAULT_APPEARANCE;
    const equipped = getEquipped();
    dressPlayer(this, player, appearance, equipped.skin);
    spawnPet(this, player, equipped.pet, (y) => y);
    this.player = player;

    const isWalkable = (gx: number, gy: number) => {
      if (gx < 0 || gy < 0 || gx >= worldW || gy >= worldH) return false;
      return !blocked.has(`${gx},${gy}`);
    };

    this.movement = new GridMovement(this, player, isWalkable);
    this.movement.doors = { at: (gx, gy) => !this.building && this.doors.has(key(gx, gy)), reach: 2, step: true };
    this.movement.onStep = (gx, gy, facing) => setSelfPresence({ scene: 'overworld', gx, gy, facing });
    trackMovement(this, this.movement);
    setSelfPresence({ scene: 'overworld', gx: spawnGx, gy: spawnGy, facing: 'down' });
    attachRemotePlayers(this, 'overworld', player);

    this.game.registry.set('player', player);
    // Travelled here from another world: out of sight until the beam sets them down.
    if (this.game.registry.get('arriving')) player.setVisible(false);
    // For the townspeople, who keep out from behind houses: nobody could find them there.
    this.game.registry.set('isWalkable', (gx: number, gy: number) => isWalkable(gx, gy) && !this.behind.has(key(gx, gy)));

    // NPCs read isWalkable from the registry, so they spawn only after it is published.
    world.regions.forEach((region, i) => spawnNpcs(this, region, areas[i]));

    attachAmbience(this, grid, attachDaylight(this, grid));

    // Woods-coloured backdrop so any space beyond the world reads as more of the ring, and a
    // world smaller than the view sits centred instead of hugging the top-left.
    const cam = this.cameras.main;
    cam.setBackgroundColor(BIOME_BACKDROP[biome]);
    const worldWidthPx = worldW * TILE;
    const worldHeightPx = worldH * TILE;
    const fit = () => {
      const bx = Math.min(0, Math.floor((worldWidthPx - cam.width) / 2));
      const by = Math.min(0, Math.floor((worldHeightPx - cam.height) / 2));
      cam.setBounds(bx, by, Math.max(worldWidthPx, cam.width), Math.max(worldHeightPx, cam.height));
    };
    fit();
    this.scale.on(Phaser.Scale.Events.RESIZE, fit);
    this.events.once('shutdown', () => this.scale.off(Phaser.Scale.Events.RESIZE, fit));
    cam.startFollow(player, true);

    this.npcPrompt = getLabelSource();
    setLabelSource(this.projectLabels);
    const readBoard = () => {
      if (this.player && this.boardInReach()) this.openExamBoard();
    };
    this.input.keyboard?.on('keydown-SPACE', readBoard);
    this.events.once('shutdown', () => this.input.keyboard?.off('keydown-SPACE', readBoard));
    const minimap = this.minimapSource(world, grid, player);
    setMinimapSource(minimap);

    bus.on('commit-exterior-variant', this.onCommitExterior);
    bus.on('close-exterior-editor', this.onCloseExteriorEditor);
    bus.on('world-updated', this.onWorldUpdated);
    // Built on in another tab: shown here too, unless something is being built here.
    let soon: ReturnType<typeof setTimeout> | undefined;
    const offTabs = onOtherTab((key) => {
      const fp = this.fingerprint;
      if (!fp || this.building || this.placing || !(key === `town:${fp}` || key.startsWith(`exterior:${fp}:`))) return;
      clearTimeout(soon);
      soon = setTimeout(() => this.onWorldUpdated({ exteriorChanged: true }), 100);
    });
    this.events.once('shutdown', () => {
      clearTimeout(soon);
      offTabs();
    });
    bus.on('teleport-out', this.onTeleportOut);
    bus.on('teleport-in', this.onTeleportIn);
    bus.on('open-town-editor', this.onOpenTownEditor);
    bus.on('close-town-editor', this.onCloseTownEditor);
    bus.on('town-tool', this.onTownTool);
    bus.on('place-house', this.onPlaceHouse);
    bus.on('cancel-place-house', this.endPlacing);
    bus.on('pin-houses', this.onPinHouses);
    bus.on('store-house', this.onStoreHouse);
    bus.on('unstore-house', this.onUnstoreHouse);
    bus.on('restore-scenery', this.onRestoreScenery);
    bus.on('house-renamed', this.onHouseRenamed);
    this.input.on(Phaser.Input.Events.POINTER_MOVE, this.onPlacePointer);
    this.input.on(Phaser.Input.Events.POINTER_DOWN, this.onPlacePointer);
    this.input.on(Phaser.Input.Events.POINTER_DOWN, this.onBuildPointer);
    this.input.on(Phaser.Input.Events.POINTER_MOVE, this.onBuildPointer);
    this.input.on(Phaser.Input.Events.POINTER_MOVE, this.onPlotPointer);
    this.input.on(Phaser.Input.Events.POINTER_UP, this.onStrokeEnd);
    this.input.on(Phaser.Input.Events.POINTER_DOWN, this.onPlotPointer);
    this.input.on(Phaser.Input.Events.GAME_OUT, this.clearPlotHover);
    this.events.once('shutdown', () => {
      this.clearPlotHover();
      if (getLabelSource() === this.projectLabels) setLabelSource(null);
      if (getMinimapSource() === minimap) setMinimapSource(null);
      bus.off('commit-exterior-variant', this.onCommitExterior);
      bus.off('close-exterior-editor', this.onCloseExteriorEditor);
      bus.off('world-updated', this.onWorldUpdated);
      bus.off('teleport-out', this.onTeleportOut);
      bus.off('teleport-in', this.onTeleportIn);
      bus.off('open-town-editor', this.onOpenTownEditor);
      bus.off('close-town-editor', this.onCloseTownEditor);
      bus.off('town-tool', this.onTownTool);
      bus.off('place-house', this.onPlaceHouse);
      bus.off('cancel-place-house', this.endPlacing);
      bus.off('pin-houses', this.onPinHouses);
      bus.off('store-house', this.onStoreHouse);
      bus.off('unstore-house', this.onUnstoreHouse);
      bus.off('restore-scenery', this.onRestoreScenery);
      bus.off('house-renamed', this.onHouseRenamed);
      this.placing = null;
    });
  }

  // House names float over their roofs as page text (see game/sceneLabels.ts), only for the
  // houses in view so a big vault doesn't put hundreds of labels on the page.
  private projectLabels = (): SceneLabel[] => {
    const cam = this.cameras.main;
    const view = cam.worldView;
    const rect = this.game.canvas.getBoundingClientRect();
    const px = rect.width / this.scale.width;
    const k = cam.zoom * px;
    const board = this.examBoard;
    const read: SceneLabel[] = board && this.boardInReach()
      ? [{ id: 'exam-board', text: 'Exam countdown', suffix: ' [Space]', x: rect.left + (board.x - view.x) * k, y: rect.top + (board.y - 2 - view.y) * k, ox: 0.5, oy: 1, px, color: '#ffe066' }]
      : [];
    const names = this.houseLabels
      .filter((l) => l.x + l.w / 2 > view.x && l.x - l.w / 2 < view.right && l.y > view.y && l.y - TILE < view.bottom)
      .map((l) => ({
        id: l.id,
        text: l.text,
        x: rect.left + (l.x - view.x) * k,
        y: rect.top + (l.y - 2 - view.y) * k,
        ox: 0.5,
        oy: 1,
        px,
        maxWidth: (l.w + TILE) * k,
      }));
    return [...names, ...read, ...(this.npcPrompt?.() ?? [])];
  };

  private boardInReach(): boolean {
    if (!this.examBoard || !this.player || this.building || this.placing || this.game.registry.get('panelOpen')) return false;
    const { gx, gy } = worldToTile(this.player.x, this.player.y);
    return this.examBoard.inFront(gx, gy) && !npcInReach(this, this.player);
  }

  private openExamBoard() {
    if (this.examBoard && !this.building && !this.placing && !this.editingExterior) bus.emit('open-exam-board', { examId: this.examBoard.exam.id });
  }

  // The whole world, and which of it is the player's: the little map is cropped to that, the
  // big one shades out the rest (components/Minimap.tsx).
  private minimapSource(world: WorldModel, grid: WorldGrid, player: Phaser.GameObjects.Sprite): MinimapSource {
    const { w, h } = grid;
    const tiles = new Uint8Array(w * h);
    const land = new Uint8Array(w * h);
    let [x0, y0, x1, y1] = [w, h, 0, 0];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const k = key(x, y);
        // The forest at the world's edge is never anyone's, even next to bought land.
        const edge = x < grid.forest || y < grid.forest || x >= w - grid.forest || y >= h - grid.forest;
        const mine = !edge && !this.clouded(x, y);
        if (mine) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x + 1), Math.max(y1, y + 1)];
        land[y * w + x] = mine ? MINIMAP_LAND.open : !edge && this.forSale.has(this.plotAtTile(x, y)) ? MINIMAP_LAND.forSale : MINIMAP_LAND.locked;
        tiles[y * w + x] = grid.water.has(k)
          ? MINIMAP_TILE.water
          : grid.road.has(k)
            ? MINIMAP_TILE.road
            : grid.plaza.has(k)
              ? MINIMAP_TILE.plaza
              : grid.blocked.has(k)
                ? MINIMAP_TILE.blocked
                : MINIMAP_TILE.grass;
      }
    }
    const byId = new Map(world.regions.flatMap((r) => r.houses.map((h) => [h.id, h] as const)));
    const cam = this.cameras.main;
    return {
      layout: {
        w,
        h,
        biome: grid.biome,
        tiles,
        land,
        open: { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) },
        plots: this.plots
          .filter((p) => this.plotClouds.has(p.id))
          .map((p) => ({ gx: p.x, gy: p.y, size: PLOT, forSale: this.forSale.has(p.id) })),
        houses: grid.houses.map((r) => ({
          id: r.houseId,
          name: byId.get(r.houseId)?.name ?? '',
          gx: r.gx,
          gy: r.gy,
          w: r.w,
          h: r.h,
          roof: byId.get(r.houseId)?.roofColor ?? 'red',
        })),
        areas: grid.areas.map((a) => ({ name: a.region.name, gx: a.originGx, gy: a.originGy, w: a.width, h: a.height })),
        townName: openedName(world.name),
      },
      frame: () => ({
        player: { x: player.x / TILE, y: player.y / TILE - 0.5 },
        peers: currentPresences()
          .filter(([, p]) => p.scene === 'overworld')
          .map(([, p]) => ({ x: p.gx + 0.5, y: p.gy + 0.5 })),
      }),
    };
  }

  // ------------------------------------------------------------ village building

  private onOpenTownEditor = () => {
    this.building = true;
    this.hover ??= this.add.graphics().setDepth(1e6);
    this.tellBar();
  };

  // Everything is saved as it's made; rebuild so painted ground gets proper edges and the
  // new lamps light up at night.
  private onCloseTownEditor = () => {
    if (!this.building) return;
    this.building = false;
    this.tool = null;
    if (this.player) {
      const { gx, gy } = worldToTile(this.player.x, this.player.y);
      this.game.registry.set('returnTile', { gx, gy });
    }
    this.scene.restart();
  };

  private onTownTool = ({ tool }: { tool: TownTool | null }) => {
    this.tool = tool;
    this.hover?.clear();
    this.markTrees([]);
  };

  private message(text: string) {
    bus.emit('town-message', { text });
  }

  // The end of a brush stroke that changed water: redraw the town so ponds get their shores,
  // and carry on building.
  private onStrokeEnd = () => {
    this.sweep = null;
    if (!this.waterChanged) return;
    this.waterChanged = false;
    this.rebuildKeepingBuild();
  };

  private rebuildKeepingBuild() {
    if (this.player) {
      const { gx, gy } = worldToTile(this.player.x, this.player.y);
      this.game.registry.set('returnTile', { gx, gy });
    }
    this.game.registry.set('resumeBuilding', this.building);
    this.game.registry.set('resumeTool', this.tool);
    this.scene.restart();
  }

  // ------------------------------------------------------------ placing a new house

  // Trees shown in red: in the way of a house, or about to be cut.
  private marked: TreeRecord[] = [];
  private trunks: Phaser.GameObjects.Graphics | null = null;

  private markTrees(trees: TreeRecord[]) {
    const tint = (t: TreeRecord, on: boolean) => {
      for (const o of t.objects as Phaser.GameObjects.Image[]) if (o.active) on ? o.setTint(0xff7a6a) : o.clearTint();
    };
    for (const t of this.marked) if (!trees.includes(t)) tint(t, false);
    for (const t of trees) if (!this.marked.includes(t)) tint(t, true);
    this.marked = trees;
    // The trunk's tiles too, over the clouds: at the edge of the land a cloud can hide a tree.
    this.trunks?.clear();
    if (trees.length === 0) return;
    this.trunks ??= this.add.graphics().setDepth(1e6 - 1);
    this.trunks.fillStyle(0xe43b44, 0.45).lineStyle(1, 0xffd0c8, 1);
    for (const k of trees.flatMap((t) => t.cells)) {
      const [x, y] = k.split(',').map(Number);
      this.trunks.fillRect(x * TILE, y * TILE, TILE, TILE).strokeRect(x * TILE + 0.5, y * TILE + 0.5, TILE - 1, TILE - 1);
    }
  }

  // The tree the axe is over. Not one on land still under the clouds: that isn't the player's yet.
  private treeUnder(p: Phaser.Input.Pointer): TreeRecord | null {
    const w = this.cameras.main.getWorldPoint(p.x, p.y);
    return this.grid && treeAt(this.grid, w.x, w.y, (x, y) => !this.clouded(x, y));
  }

  // A see-through copy of the new house follows the pointer, red where it can't go.
  private placing: { ghost: Phaser.GameObjects.Image; outline: Phaser.GameObjects.Graphics; at: { gx: number; gy: number } | null } | null = null;

  private onPlaceHouse = ({ name }: { name: string }) => {
    this.endPlacing();
    const variant = STARTER_HOUSE_VARIANT;
    const roof = ROOF_COLORS[hash(name) % ROOF_COLORS.length];
    const texture = skin(this, this.grid?.biome ?? DEFAULT_TOWN_BIOME, houseTextureKey(variant, DEFAULT_MATERIAL[variant], DEFAULT_WALL_COLOR[variant], roof));
    const ghost = this.add.image(0, 0, texture).setOrigin(0, 0).setAlpha(0.75).setDepth(1e6 - 2).setVisible(false);
    const outline = this.add.graphics().setDepth(1e6 - 1);
    this.hover?.clear();
    this.placing = { ghost, outline, at: null };
    this.pointOutRoom(variant);
  };

  // In a small town nothing in sight may have room for a house, so the way to the nearest place is told.
  private pointOutRoom(variant: number) {
    const g = this.grid;
    if (!g || !this.placing || !this.player) return;
    const [w, h] = HOUSE_FOOTPRINT[variant] ?? HOUSE_FOOTPRINT[0];
    const fixed = new Set([...this.town.props.flatMap(propCells), ...this.paintedWater()]);
    const px = this.player.x / TILE - w / 2;
    const py = this.player.y / TILE - h / 2;
    const view = this.cameras.main.worldView;
    // Behind the Build bar isn't in sight.
    const seen = (gx: number, gy: number) =>
      gx * TILE >= view.x && gy * TILE >= view.y && (gx + w) * TILE <= view.right && (gy + h) * TILE <= view.y + view.height * 0.7;
    let best: [number, number] | null = null;
    let far = Infinity;
    let wooded = false;
    for (let gy = 0; gy < g.h; gy++) {
      for (let gx = 0; gx < g.w; gx++) {
        const d = Math.hypot(gx - px, gy - py) + (seen(gx, gy) ? 0 : 1000);
        if (d >= far || !houseFits(g, variant, gx, gy, fixed)) continue;
        if (treesInTheWay(g, variant, gx, gy).length > 0) wooded = true;
        else [best, far] = [[gx, gy], d];
      }
    }
    if (!best) return this.message(wooded ? 'Every spot has trees on it. Cut some down with the axe, under Clear.' : "There's no room left. Buy more land, or pick some decorations up.");
    if (seen(best[0], best[1])) {
      this.placing.ghost.setPosition(best[0] * TILE, best[1] * TILE).setVisible(true);
      this.placing.outline.fillStyle(0x63c74d, 0.25).fillRect(best[0] * TILE, best[1] * TILE, w * TILE, h * TILE);
      return;
    }
    const dx = best[0] - px;
    const dy = best[1] - py;
    const ways = [Math.abs(dy) > 4 && (dy < 0 ? 'up' : 'down'), Math.abs(dx) > 4 && (dx < 0 ? 'left' : 'right')].filter(Boolean);
    this.message(`There's no clear room in sight. Walk ${ways.join(' and ') || 'a little further'} with the arrow keys to find some.`);
  }

  private endPlacing = () => {
    this.placing?.ghost.destroy();
    this.placing?.outline.destroy();
    this.placing = null;
    this.markTrees([]);
  };

  private onPlacePointer = (p: Phaser.Input.Pointer) => {
    if (!this.placing || !this.grid) return;
    const variant = STARTER_HOUSE_VARIANT;
    const [w, h] = HOUSE_FOOTPRINT[variant];
    const wp = this.cameras.main.getWorldPoint(p.x, p.y);
    // The pointer holds the house by its middle.
    const gx = Math.round(wp.x / TILE - w / 2);
    const gy = Math.round(wp.y / TILE - h / 2);
    const water = Object.keys(this.town.ground).filter((k) => this.town.ground[k] === 'water');
    const fits = houseFits(this.grid, variant, gx, gy, new Set([...this.town.props.flatMap(propCells), ...water]));
    // Trees have to be cut down first; the ones in the way are picked out in red.
    const trees = fits ? treesInTheWay(this.grid, variant, gx, gy) : [];
    this.markTrees(trees);
    const ok = fits && trees.length === 0;
    const { ghost, outline } = this.placing;
    // Fainter over trees, so the ones to cut can be seen.
    ghost.setPosition(gx * TILE, gy * TILE).setVisible(true).setTint(ok ? 0xffffff : 0xff5a5a).setAlpha(trees.length ? 0.3 : 0.75);
    outline
      .clear()
      .fillStyle(ok ? 0x63c74d : 0xe43b44, 0.25)
      .fillRect(gx * TILE, gy * TILE, w * TILE, h * TILE)
      .lineStyle(2, ok ? 0xb8f28c : 0xff8a8a, 1)
      .strokeRect(gx * TILE + 1, gy * TILE + 1, w * TILE - 2, h * TILE - 2);
    this.placing.at = ok ? { gx, gy } : null;
    if (!p.isDown || p.event.type === 'pointermove' || p.event.type === 'mousemove') return;
    if (trees.length > 0) {
      return this.message(`Cut down the ${trees.length === 1 ? 'tree' : `${trees.length} trees`} in the way first, with the axe under Clear.`);
    }
    if (!ok) return this.message("Something's in the way there. Find a spot where the house isn't red.");
    // The region it went in: the one under it, or the nearest.
    const cx = gx + w / 2, cy = gy + h / 2;
    let region = '';
    let best = Infinity;
    for (const a of this.grid.areas) {
      const d = Math.max(a.originGx - cx, 0, cx - (a.originGx + a.width)) + Math.max(a.originGy - cy, 0, cy - (a.originGy + a.height));
      if (d < best) [region, best] = [a.region.id, d];
    }
    bus.emit('house-spot', { gx, gy, regionId: region });
  };

  // The new house goes where it was placed, and every other house stays exactly where it is now.
  private onPinHouses = ({ houseId, gx, gy }: { houseId: string; gx: number; gy: number }) => {
    for (const r of this.grid?.houses ?? []) this.town.houses[r.houseId] ??= [r.gx, r.gy];
    this.town.houses[houseId] = [gx, gy];
    this.keepSquare();
    this.endPlacing();
    this.saveTown();
  };

  // Renamed, the house would otherwise be laid out afresh under its new name, and the others
  // with it: every house is pinned where it stands first.
  private onHouseRenamed = ({ from, to }: { from: string; to: string }) => {
    for (const r of this.grid?.houses ?? []) this.town.houses[r.houseId] ??= [r.gx, r.gy];
    for (const r of this.grid?.houses ?? []) if (r.houseId === from) r.houseId = to;
    const at = this.town.houses[from];
    delete this.town.houses[from];
    if (at) this.town.houses[to] = at;
    this.saveTown();
  };

  // A town's houses stay where they first stood: the layout would otherwise move them as the vault grows.
  // Houses new since (made in the notebook view, a folder added on disk, or come with new notes in a ready-made
  // world) are left out while the town is drawn as it was, then given the open ground nearest the middle of it.
  // True when the town is redrawn with them.
  private placeNewHouses(grid: WorldGrid, added: House[]): boolean {
    if (!this.fingerprint || this.game.registry.get('role') === 'guest') return false;
    if (added.length === 0) {
      if (grid.houses.every((h) => this.town.houses[h.houseId])) return false;
      for (const r of grid.houses) this.town.houses[r.houseId] = [r.gx, r.gy];
      this.saveTown();
      return false;
    }
    this.keepSquare();
    this.town.size = [...this.plotSize];
    const water = this.paintedWater();
    for (const house of added) {
      const [w, h] = HOUSE_FOOTPRINT[house.variant] ?? HOUSE_FOOTPRINT[0];
      const spots: [number, number][] = [];
      for (let gy = 0; gy < grid.h; gy++) for (let gx = 0; gx < grid.w; gx++) spots.push([gx, gy]);
      const off = ([gx, gy]: [number, number]) => Math.hypot(gx + w / 2 - grid.w / 2, gy + h / 2 - grid.h / 2);
      spots.sort((a, b) => off(a) - off(b));
      // Clear of decorations if there's room; else on top of some, which go back in the bag.
      const kept = new Set([...this.town.props.flatMap(propCells), ...water]);
      const spot = spots.find(([gx, gy]) => houseFits(grid, house.variant, gx, gy, kept)) ?? spots.find(([gx, gy]) => houseFits(grid, house.variant, gx, gy, water));
      if (!spot) {
        // No room at all: the town grows a row of plots, and it's tried again.
        this.town.size[1] += 1;
        break;
      }
      this.town.houses[house.id] = spot;
      this.clearLot(spot, house.variant);
      const [dx, dy] = HOUSE_DOOR[house.variant] ?? HOUSE_DOOR[0];
      const [ex, ey] = [spot[0] + dx, spot[1] + dy + 1];
      grid.houses.push({ houseId: house.id, gx: spot[0], gy: spot[1], w, h, entryGx: ex, entryGy: ey });
      grid.keepClear.add(key(ex, ey));
      grid.keepClear.add(key(ex, ey + 1));
    }
    this.saveTown();
    this.game.registry.set('resumeBuilding', this.building);
    this.scene.restart();
    return true;
  }

  // Decorations where a house is going, back in the player's bag.
  private clearLot(at: [number, number], variant: number) {
    const [w, h] = HOUSE_FOOTPRINT[variant] ?? HOUSE_FOOTPRINT[0];
    const [dx, dy] = HOUSE_DOOR[variant] ?? HOUSE_DOOR[0];
    const under = (x: number, y: number) => (x >= at[0] && x < at[0] + w && y >= at[1] && y < at[1] + h) || (x === at[0] + dx && y === at[1] + dy + 2);
    this.town.props = this.town.props.filter((p) => {
      if (!propCells(p).some((k) => under(...(k.split(',').map(Number) as [number, number])))) return true;
      this.town.bag[p.item] = (this.town.bag[p.item] ?? 0) + 1;
      return false;
    });
  }

  // ------------------------------------------------------------ land for sale

  private hoveredPlot: Plot | null = null;

  private clearPlotHover = () => {
    if (!this.hoveredPlot) return;
    this.hoveredPlot = null;
    this.plotHover?.clear();
    bus.emit('plot-hover', null);
  };

  // Pointing at a locked plot outlines it and shows its price (components/PlotTooltip.tsx);
  // clicking buys it. Not while a build tool is in hand, so a brush stroke never buys land.
  private onPlotPointer = (p: Phaser.Input.Pointer) => {
    const owner = !!this.fingerprint && this.game.registry.get('role') !== 'guest';
    const visitor = this.game.registry.get('role') === 'guest' && mayBuild();
    if (!this.grid || !this.plotHover || !(owner || visitor) || (this.building && this.tool) || this.placing) return this.clearPlotHover();
    const w = this.cameras.main.getWorldPoint(p.x, p.y);
    const plot = plotAt(this.plots, Math.floor(w.x / TILE), Math.floor(w.y / TILE));
    if (!plot || !this.plotClouds.has(plot.id) || this.revealing) return this.clearPlotHover();
    const owned = new Set(this.town.plots);
    const reachable = plotReachable(plot, ...this.plotSize, owned);
    if (p.isDown && p.event.type !== 'pointermove' && p.event.type !== 'mousemove') {
      if (!reachable) return this.message('Buy the land next to it first.');
      if (!spend(PLOT_PRICE)) return this.message(`This land costs ${PLOT_PRICE} coins. Write notes to earn more!`);
      this.buyPlot(plot);
      return this.clearPlotHover();
    }
    if (this.hoveredPlot === plot) return;
    this.hoveredPlot = plot;
    const color = reachable ? 0xffe066 : 0xb0a090;
    this.plotHover.clear().lineStyle(2, color, 1).strokeRect(plot.x * TILE + 1, plot.y * TILE + 1, PLOT * TILE - 2, PLOT * TILE - 2);
    const cam = this.cameras.main;
    const rect = this.game.canvas.getBoundingClientRect();
    const k = cam.zoom * (rect.width / this.scale.width);
    const mid = (plot.x + PLOT / 2) * TILE;
    bus.emit('plot-hover', {
      x: rect.left + (mid - cam.worldView.x) * k,
      y: rect.top + ((plot.y + PLOT / 2) * TILE - cam.worldView.y) * k,
      price: PLOT_PRICE,
      state: !reachable ? 'far' : walletNow().balance < PLOT_PRICE ? 'poor' : 'buy',
    });
  };

  // Bought land joins the town: rebuilt around the player, it gets the town's grass, tufts and
  // flowers, and the forest floor draws back to the land still for sale. Building carries on.
  // The town is redrawn with the land in it while its clouds still cover it, so nothing
  // changes on screen until they part over the land already there.
  private buyPlot(plot: Plot) {
    this.town.plots.push(plot.id);
    this.saveTown();
    this.revealing = true;
    this.game.registry.set('revealPlot', plot.id);
    this.rebuildKeepingBuild();
  }

  private saveTown() {
    if (this.fingerprint) saveTownEdits(this.fingerprint, this.town);
    else if (this.game.registry.get('role') === 'guest' && mayBuild()) {
      // Someone else's town: lib/multiplayer/guest.ts sends it to the host from here.
      this.game.registry.set('sessionTown', structuredClone(this.town));
      bus.emit('guest-town-edited', undefined);
    }
    this.tellBar();
  }

  // What the building bar shows: what's in the bag, and what can be put back.
  private tellBar() {
    const { bag, stored, cleared, unpaved } = this.town;
    bus.emit('town-edited', { bag, stored, cleared: cleared.length + unpaved.length });
  }

  // The tile under the pointer; for the ground brush, the brush's top-left tile with the
  // pointer at its middle.
  private tileAt(p: Phaser.Input.Pointer) {
    const w = this.cameras.main.getWorldPoint(p.x, p.y);
    if (this.tool?.kind === 'ground' || this.tool?.kind === 'clear') {
      return { gx: Math.round(w.x / TILE - BRUSH / 2), gy: Math.round(w.y / TILE - BRUSH / 2) };
    }
    return { gx: Math.floor(w.x / TILE), gy: Math.floor(w.y / TILE) };
  }

  // The tiles the current tool would touch at (gx, gy), and whether it may.
  private toolCells(gx: number, gy: number): { cells: string[]; ok: boolean } {
    const g = this.grid!;
    const tool = this.tool!;
    if (tool.kind === 'prop') {
      const cells = propCells({ item: tool.item, gx, gy });
      return { cells, ok: cells.every((k) => buildable(g, k)) };
    }
    if (tool.kind === 'ground') {
      const cells: string[] = [];
      for (let dy = 0; dy < BRUSH; dy++) for (let dx = 0; dx < BRUSH; dx++) cells.push(key(gx + dx, gy + dy));
      return { cells, ok: cells.some((k) => paintable(g, k)) };
    }
    const prop = this.propAt(key(gx, gy));
    return { cells: prop ? propCells(prop) : [key(gx, gy)], ok: !!prop };
  }

  private propAt(k: string): TownProp | null {
    return [...this.propObjects.keys()].find((p) => propCells(p).includes(k)) ?? null;
  }

  private onBuildPointer = (p: Phaser.Input.Pointer) => {
    if (!this.building || !this.tool || !this.grid || !this.hover || this.placing) return;
    if (this.tool.kind === 'cut') {
      const tree = this.treeUnder(p);
      this.markTrees(tree ? [tree] : []);
      if (!p.isDown || p.event.type === 'pointermove' || p.event.type === 'mousemove') return;
      if (!tree) return this.message('Click a tree to cut it down.');
      this.markTrees([]);
      fellTree(this, this.grid, tree);
      sfx('chop');
      this.town.cut.push(tree.id);
      this.saveTown();
      return;
    }
    const { gx, gy } = this.tileAt(p);
    if (this.tool.kind === 'clear') return this.onClearPointer(p, gx, gy);
    const { cells, ok } = this.toolCells(gx, gy);
    this.hover.clear();
    this.hover.fillStyle(ok ? 0x63c74d : 0xe43b44, 0.35).lineStyle(1, ok ? 0xb8f28c : 0xff8a8a, 1);
    for (const k of cells) {
      const [x, y] = k.split(',').map(Number);
      this.hover.fillRect(x * TILE, y * TILE, TILE, TILE).strokeRect(x * TILE + 0.5, y * TILE + 0.5, TILE - 1, TILE - 1);
    }
    // Ground paints while the button is held; everything else acts once per click.
    const pressed = p.isDown && (p.event.type === 'pointerdown' || p.event.type === 'mousedown' || this.tool.kind === 'ground');
    if (pressed) this.applyTool(gx, gy);
  };

  private applyTool(gx: number, gy: number) {
    const g = this.grid!;
    const tool = this.tool!;
    const k = key(gx, gy);

    if (tool.kind === 'prop') {
      const spec = TOWN_PROP_BY_ID[tool.item];
      const prop: TownProp = { item: tool.item, gx, gy };
      if (!propCells(prop).every((c) => buildable(g, c))) return this.message("Something's in the way there.");
      const fromBag = (this.town.bag[tool.item] ?? 0) > 0;
      if (!fromBag && !spend(spec.price)) return this.message(`A ${spec.name.toLowerCase()} costs ${spec.price} coins. Write notes to earn more!`);
      if (fromBag) {
        const left = this.town.bag[tool.item]! - 1;
        if (left > 0) this.town.bag[tool.item] = left;
        else delete this.town.bag[tool.item];
      }
      this.town.props.push(prop);
      this.propObjects.set(prop, drawProp(this, g, prop));
      claimProp(g, prop);
      this.saveTown();
      return;
    }

    if (tool.kind === 'remove') {
      const prop = this.propAt(k);
      if (!prop) return this.message('Click a decoration you placed to pick it up.');
      this.pickUp(prop);
      this.saveTown();
      return;
    }

    if (tool.kind !== 'ground') return;
    this.paintGround(this.toolCells(gx, gy).cells, tool.paint);
  }

  private pickUp(prop: TownProp) {
    this.propObjects.get(prop)?.forEach((o) => o.destroy());
    this.propObjects.delete(prop);
    releaseProp(this.grid!, prop);
    this.town.props = this.town.props.filter((p) => p !== prop);
    this.town.bag[prop.item] = (this.town.bag[prop.item] ?? 0) + 1;
  }

  // Only tiles that would change, and only what's paintable, are paid for.
  private paintGround(cells: string[], paint: GroundPaint) {
    const g = this.grid!;
    const current = (c: string) => (g.water.has(c) ? 'water' : this.town.ground[c] ?? (g.road.has(c) ? 'path' : 'grass'));
    // Never water under the player's feet, which would leave them stranded in a pond.
    const here = this.player ? worldToTile(this.player.x, this.player.y) : null;
    const change = cells.filter((c) =>
      current(c) !== paint &&
      (paint === 'water' ? waterable(g, c) && c !== (here && key(here.gx, here.gy)) : paintable(g, c)));
    if (change.length === 0) return;
    if (!spend(change.length * GROUND_PRICE[paint])) {
      return this.message(`That costs ${change.length * GROUND_PRICE[paint]} coins. Write notes to earn more!`);
    }
    for (const c of change) {
      this.paintObjects.get(c)?.forEach((o) => o.destroy());
      this.paintObjects.delete(c);
      if (paint === 'path') g.road.add(c);
      else g.road.delete(c);
      const [x, y] = c.split(',').map(Number);
      // Water's shoreline is drawn with the town: a plain patch shows it until the stroke ends.
      if (paint === 'water' || g.water.has(c)) this.waterChanged = true;
      if (paint === 'water') {
        g.water.add(c);
        g.blocked.add(c);
        this.paintObjects.set(c, [this.add.image(x * TILE, y * TILE, 'terrain-water').setOrigin(0, 0).setDepth(-925)]);
      } else if (g.water.has(c)) {
        g.water.delete(c);
        g.blocked.delete(c);
        this.paintObjects.set(c, [this.add.image(x * TILE, y * TILE, g.skin('terrain-grass')).setOrigin(0, 0).setDepth(-925)]);
      }
      if (paint === 'tall') this.paintObjects.set(c, [...(this.paintObjects.get(c) ?? []), ...drawTallGrass(this, g, c)]);
      this.town.ground[c] = paint;
    }
    if (this.ground) retileRoads(g, this.ground, change);
    this.saveTown();
  }

  // ------------------------------------------------------------ taking anything away

  // What a stroke is taking: the things standing there, or, started where nothing stands, the ground. Fixed when
  // the button goes down, so clearing lamps along a path doesn't take up the path.
  private sweep: 'things' | 'ground' | null = null;
  // Where the town square is.
  private square: [number, number] | null = null;

  // From now on the square stays where it is, whatever's taken away around it.
  private keepSquare() {
    if (this.square) this.town.square = this.square;
  }

  private onClearPointer(p: Phaser.Input.Pointer, gx: number, gy: number) {
    const g = this.grid!;
    const w = this.cameras.main.getWorldPoint(p.x, p.y);
    const [px, py] = [Math.floor(w.x / TILE), Math.floor(w.y / TILE)];
    let cells: string[] = [];
    for (let dy = 0; dy < BRUSH; dy++) for (let dx = 0; dx < BRUSH; dx++) if (!this.clouded(gx + dx, gy + dy)) cells.push(key(gx + dx, gy + dy));
    // Pointing right at something means that, not its neighbours too; dragging sweeps the whole brush.
    const here = key(px, py);
    const pointing = !p.isDown || p.event.type === 'pointerdown' || p.event.type === 'mousedown';
    if (pointing && !this.clouded(px, py) && (this.propAt(here) || g.scenery.some((s) => s.cells.includes(here)) || this.treeUnder(p))) cells = [here];
    const has = (own: string[]) => own.some((k) => cells.includes(k));

    const under = this.treeUnder(p);
    const trees = g.trees.filter((t) => t === under || (!t.cut && has(t.cells) && t.cells.every((k) => !this.clouded(...(k.split(',').map(Number) as [number, number])))));
    const props = [...this.propObjects.keys()].filter((o) => has(propCells(o)));
    const scenery = g.scenery.filter((s) => has(s.cells));
    const things = trees.length + props.length + scenery.length > 0;
    const house = things ? undefined : g.houses.find((h) => px >= h.gx && px < h.gx + h.w && py >= h.gy && py < h.gy + h.h);
    const ground = cells.filter((k) => g.plaza.has(k) || (paintable(g, k) && (g.water.has(k) || g.road.has(k) || this.town.ground[k] === 'tall')));

    this.markTrees(trees);
    this.hover!.clear().fillStyle(0xe43b44, 0.35).lineStyle(1, 0xff8a8a, 1);
    if (house) this.hover!.fillRect(house.gx * TILE, house.gy * TILE, house.w * TILE, (house.h - 1) * TILE).strokeRect(house.gx * TILE, house.gy * TILE, house.w * TILE, (house.h - 1) * TILE);
    else {
      for (const k of things ? [...new Set([...props.flatMap(propCells), ...scenery.flatMap((s) => s.cells)])] : ground.length ? ground : cells) {
        const [x, y] = k.split(',').map(Number);
        this.hover!.fillRect(x * TILE, y * TILE, TILE, TILE);
      }
    }

    if (!p.isDown) return;
    if (p.event.type === 'pointerdown' || p.event.type === 'mousedown') {
      if (house) return this.askAboutHouse(house.houseId);
      // From bare grass, it takes whatever it's dragged over.
      this.sweep = things || ground.length === 0 ? 'things' : 'ground';
      if (!things && ground.length === 0) return this.message('Nothing to take away there. Drag over things to sweep them up.');
    }
    if (this.sweep === 'things' && things) this.takeAway(trees, props, scenery);
    else if (this.sweep === 'ground' && !things && ground.length > 0) this.takeUp(ground);
  }

  private takeAway(trees: TreeRecord[], props: TownProp[], scenery: Scenery[]) {
    const g = this.grid!;
    this.markTrees([]);
    this.hover?.clear();
    for (const t of trees) {
      fellTree(this, g, t);
      this.town.cut.push(t.id);
    }
    for (const o of props) this.pickUp(o);
    if (scenery.length > 0) this.keepSquare();
    for (const s of scenery) {
      s.objects.forEach((o) => o.destroy());
      for (const k of s.cells) g.blocked.delete(k);
      this.town.cleared.push(s.cells[0]);
      if (this.examBoard && s.objects.includes(this.examBoard.image)) {
        for (let dx = 1; dx < 3; dx++) g.blocked.delete(key(Number(s.cells[0].split(',')[0]) + dx, Number(s.cells[0].split(',')[1])));
        this.examBoard = null;
      }
    }
    g.scenery = g.scenery.filter((s) => !scenery.includes(s));
    sfx(trees.length ? 'chop' : 'close');
    this.saveTown();
  }

  // Paths, ponds, tall grass and the square's stone, back to plain grass.
  private takeUp(ground: string[]) {
    const g = this.grid!;
    const stone = ground.filter((k) => g.plaza.has(k));
    for (const k of stone) {
      g.plaza.delete(k);
      g.road.delete(k);
      this.town.unpaved.push(k);
    }
    // The stone's edges are drawn with the town: it's redrawn when the button comes up.
    if (stone.length > 0) {
      this.keepSquare();
      this.waterChanged = true;
      if (this.ground) retileRoads(g, this.ground, stone);
    }
    this.paintGround(ground.filter((k) => !stone.includes(k)), 'grass');
    this.saveTown();
  }

  // A house holds notes, so it's never taken by a stroke of the brush: the player is asked.
  private askAboutHouse(houseId: string) {
    const world = this.game.registry.get('world') as WorldModel | undefined;
    const houses = world?.regions.flatMap((r) => r.houses) ?? [];
    const house = houses.find((h) => h.id === houseId);
    if (!house) return;
    if (this.game.registry.get('role') === 'guest') return this.message("Only this town's owner can take a house away.");
    if (!this.fingerprint) return this.message('Houses stay put in the tutorial.');
    if (houses.length < 2) return this.message('A town needs at least one house. Build another first.');
    bus.emit('ask-store-house', { houseId, name: house.name, notes: house.rooms.reduce((n, r) => n + r.notes.length, 0) });
  }

  // Put away: the town remembers it and where it stood, and no other house moves. components/TownEditor.tsx
  // then has the world read again without it.
  private onStoreHouse = ({ houseId, name, notes }: { houseId: string; name: string; notes: number }) => {
    if (this.town.stored.some((h) => h.id === houseId)) return;
    for (const r of this.grid?.houses ?? []) this.town.houses[r.houseId] ??= [r.gx, r.gy];
    this.town.size = [...this.plotSize];
    this.keepSquare();
    this.town.stored.push({ id: houseId, name, notes });
    this.saveTown();
  };

  // Back where it stood, or, with something else there now, wherever there's room (placeNewHouses).
  private onUnstoreHouse = ({ houseId }: { houseId: string }) => {
    this.town.stored = this.town.stored.filter((h) => h.id !== houseId);
    const pin = this.town.houses[houseId];
    const variant = this.shapeOf(houseId);
    const fixed = new Set([...this.town.props.flatMap(propCells), ...this.paintedWater()]);
    if (pin && this.grid && !houseFits({ ...this.grid, plaza: new Set() }, variant, pin[0], pin[1], fixed)) delete this.town.houses[houseId];
    this.saveTown();
  };

  // The shape of a house that isn't in the world just now.
  private shapeOf(houseId: string): number {
    return (this.fingerprint ? getExteriorOverride(this.fingerprint, houseId)?.variant : undefined) ?? STARTER_HOUSE_VARIANT;
  }

  private onRestoreScenery = () => {
    this.town.cleared = [];
    this.town.unpaved = [];
    this.saveTown();
    this.rebuildKeepingBuild();
  };

  private openExteriorEditor(house: House) {
    if (this.editingExterior || this.building || !mayBuild()) return;
    this.editingExterior = true;
    const rect = this.grid?.houses.find((r) => r.houseId === house.id);
    const water = this.paintedWater();
    bus.emit('open-exterior-editor', {
      houseId: house.id,
      name: house.name,
      currentVariant: house.variant,
      currentMaterial: house.material,
      currentWallColor: house.wallColor,
      currentRoofColor: house.roofColor,
      fits: HOUSE_VARIANTS.filter((v) => v === house.variant || (!!this.grid && !!rect && !!spotForShape(this.grid, rect, v, water))),
    });
  }

  update() {
    if (!this.movement || !this.player) return;
    if (this.editingExterior) return;
    // Talking an NPC through a recap or a quiz (components/NpcDialogue.tsx): the arrow keys are the menu's.
    if (this.game.registry.get('npcConversation') || this.game.registry.get('panelOpen')) return;
    // On a doorstep with Up held, in: asked before the next step is taken, or a second key held (walking
    // diagonally) would carry the player straight over it.
    if (!this.building && !this.movement.isMoving() && this.movement.pressing('up') && this.enterAt(worldToTile(this.player.x, this.player.y))) return;
    this.movement.update();

    const player = this.player;
    player.setDepth(player.y);

    const { gx, gy } = worldToTile(player.x, player.y);
    const key = `${gx},${gy}`;
    this.seeBehind(this.behind.get(key) ?? null);

    // While building you can walk the town, but not through a door.
    if (this.building) return;

    if (!this.doors.has(key)) this.lastDoorKey = null;
    else if (!this.movement.isMoving()) this.enterAt({ gx, gy });
  }

  // Fades the house the player has gone behind, and brings back the one they've come out from.
  private seeBehind(houseId: string | null) {
    if (houseId === this.seeThrough) return;
    for (const [id, alpha] of [[this.seeThrough, 1], [houseId, 0.45]] as const) {
      const parts = id === null ? undefined : this.houseParts.get(id);
      if (!parts) continue;
      this.tweens.killTweensOf(parts);
      this.tweens.add({ targets: parts, alpha, duration: 160 });
    }
    this.seeThrough = houseId;
  }

  private enterAt({ gx, gy }: { gx: number; gy: number }): boolean {
    const at = `${gx},${gy}`;
    const houseId = this.doors.get(at);
    if (!houseId || this.lastDoorKey === at) return false;
    this.lastDoorKey = at;
    this.game.registry.set('returnTile', { gx, gy: gy + 1 });
    bus.emit('enter-house', { houseId });
    return true;
  }
}
