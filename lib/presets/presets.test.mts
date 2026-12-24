import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_BY_ID } from '@/lib/catalog';
import { availableWallColors } from '@/lib/houseCatalog';
import { ROOM_SIZES, canPlace, canPlaceShelf, doorSlots, footprintCells, shelfOccupied, structuralOccupied } from '@/lib/interiorLayout';
import { makeLinkResolver, parseVault } from '@/lib/vault/parse';
import { foldersOf } from '@/lib/vault/paths';
import { wordCount } from '@/lib/wallet';
import type { InteriorLayout } from '@/lib/types';
import { PRESETS, splitNotes } from './worlds.ts';
import { ROOM_THEMES, themedRoom } from './rooms.ts';

const LAYER_ORDER = { rug: 0, floor: 1, wall: 1, tabletop: 2 };

test('every piece in every furnished room is real and fits where it is put', () => {
  const wrong: string[] = [];
  for (const theme of ROOM_THEMES) {
    const full = themedRoom(theme);
    const [w, h] = ROOM_SIZES[full.roomSize];
    const structural = structuralOccupied(w, h);
    if (!canPlaceShelf({ ...full, placements: [] }, CATALOG_BY_ID, structural, w, h, full.shelf.gx, full.shelf.gy, full.shelf.item)) wrong.push(`${theme}: shelf`);
    const layout: InteriorLayout = { ...full, placements: [] };
    const known = full.placements.filter((p) => CATALOG_BY_ID[p.item] || !wrong.push(`${theme}: no such piece ${p.item}`));
    known.sort((a, b) => LAYER_ORDER[CATALOG_BY_ID[a.item].layer] - LAYER_ORDER[CATALOG_BY_ID[b.item].layer]);
    for (const p of known) {
      if (canPlace(layout, CATALOG_BY_ID, structural, w, h, p.item, p.gx, p.gy)) layout.placements.push(p);
      else wrong.push(`${theme}: ${p.item} ${p.gx} ${p.gy}`);
    }
  }
  assert.deepEqual(wrong, []);
});

test('every furnished room can be walked: the shelf, a second door and each piece can be reached', () => {
  const wrong: string[] = [];
  for (const theme of ROOM_THEMES) {
    const layout = themedRoom(theme);
    const [w, h] = ROOM_SIZES[layout.roomSize];
    const solid = structuralOccupied(w, h);
    const [sw, sh] = layout.shelf.item ? CATALOG_BY_ID[layout.shelf.item].footprint : [6, 2];
    for (const c of footprintCells(layout.shelf.gx, layout.shelf.gy, sw, sh)) solid.add(c);
    const floor = layout.placements.filter((p) => CATALOG_BY_ID[p.item]?.layer === 'floor');
    for (const p of floor) for (const c of footprintCells(p.gx, p.gy, ...CATALOG_BY_ID[p.item].footprint)) solid.add(c);
    const seen = new Set<string>();
    const queue: [number, number][] = [[Math.floor(w / 2), h - 2]];
    while (queue.length) {
      const [x, y] = queue.pop()!;
      const k = `${x},${y}`;
      if (seen.has(k) || solid.has(k) || x < 0 || y < 0 || x >= w || y >= h) continue;
      seen.add(k);
      queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    for (const c of shelfOccupied(layout.shelf, CATALOG_BY_ID)) if (!solid.has(c) && !seen.has(c)) wrong.push(`${theme}: shelf front ${c}`);
    for (const p of floor) {
      const [fw, fh] = CATALOG_BY_ID[p.item].footprint;
      const beside = footprintCells(p.gx, p.gy, fw, fh).some((c) => {
        const [x, y] = c.split(',').map(Number);
        return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${x + dx},${y + dy}`));
      });
      if (!beside) wrong.push(`${theme}: ${p.item} ${p.gx} ${p.gy} can't be reached`);
    }
    const doors = doorSlots(layout, CATALOG_BY_ID, 2);
    if (doors.length < 2 || !doors.every((d) => d.inside.every(([x, y]) => seen.has(`${x},${y}`)))) wrong.push(`${theme}: doors`);
  }
  assert.deepEqual(wrong, []);
});

for (const preset of PRESETS) {
  test(`${preset.name}: notes, houses and rooms all match up`, async () => {
    const files = splitNotes((await preset.load()).default);
    const paths = Object.keys(files);
    const world = await parseVault(preset.name, paths, async (p) => files[p], foldersOf(paths), []);
    const houses = world.regions.flatMap((r) => r.houses);
    assert.deepEqual(houses.map((h) => h.id).sort(), Object.keys(preset.houses).sort());
    for (const house of houses) {
      const { look, rooms = {} } = preset.houses[house.id];
      assert.ok(availableWallColors(look.material, look.variant).includes(look.wall), `${house.id} walls`);
      assert.deepEqual(house.rooms.filter((r) => r.id !== house.id).map((r) => r.name).sort(), Object.keys(rooms).sort(), house.id);
    }
    const resolve = makeLinkResolver(paths);
    for (const [path, text] of Object.entries(files)) {
      assert.match(text, /^# /, path);
      assert.ok(wordCount(text) >= 60, `${path} is short`);
      assert.doesNotMatch(path, /[\\:*?"<>|]/, path);
      assert.doesNotMatch(text, /\u2014/, path);
      for (const [, link] of text.matchAll(/\[\[([^\]]+)\]\]/g)) assert.ok(resolve(link), `${path} links to ${link}`);
    }
  });
}
