import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { CATALOG_BY_ID } from '@/lib/catalog';
import { availableWallColors } from '@/lib/houseCatalog';
import { ROOM_SIZES, canPlace, canPlaceShelf, doorSlots, footprintCells, shelfOccupied, structuralOccupied } from '@/lib/interiorLayout';
import { makeLinkResolver, parseVault } from '@/lib/vault/parse';
import { foldersOf } from '@/lib/vault/paths';
import { wordCount } from '@/lib/wallet';
import type { InteriorLayout } from '@/lib/types';
import { normalizeCode } from '@/lib/multiplayer/worldCode';
import { HOME_CODE, PRESETS, lookOf, notesOf, picturesOf, presetByCode, unitsOf } from './worlds.ts';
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

test('every world has a code of its own that can never be a player\'s', () => {
  const plain = PRESETS.map((p) => p.code.replace(/[^A-Z0-9]/g, ''));
  assert.equal(new Set([...plain, HOME_CODE]).size, PRESETS.length + 1);
  for (const p of PRESETS) {
    assert.equal(normalizeCode(p.code), null, p.code);
    assert.equal(presetByCode(` ${p.code.toLowerCase().replace('-', ' ')} `), p);
  }
  assert.equal(presetByCode(''), undefined);
  assert.equal(presetByCode('KG8H-QLB8-DKQA'), undefined);
});

for (const preset of PRESETS) {
  test(`${preset.name}: one region, a house for each unit in order, notes that hold together`, async () => {
    const files = notesOf(preset, await readFile(new URL(`../../public/worlds/${preset.id}/world.md`, import.meta.url), 'utf8'));
    const paths = Object.keys(files);
    const units = unitsOf(files);
    const world = await parseVault(preset.name, paths, async (p) => files[p], foldersOf(paths), []);
    assert.deepEqual(world.regions.map((r) => r.name), [preset.name]);
    assert.deepEqual(world.regions[0].houses.map((h) => h.id), units);
    units.forEach((id, n) => {
      const look = lookOf(preset, n);
      assert.ok(availableWallColors(look.material, look.variant).includes(look.wall), `${id} walls`);
      // A course opens with its exam, so you know what the units are for. Every world ends with its sources.
      if (n === units.length - 1) assert.match(id, /\/References$/);
      else if (preset.group === 'course') assert.match(id, n === 0 ? /\/The Exam$/ : new RegExp(`/Unit ${n} `));
      else assert.match(id, new RegExp(`/Unit ${n + 1} `));
    });
    for (const note of ['Best Places to Study', 'Sources Behind These Notes']) assert.ok(files[`${preset.name}/References/${note}.md`], note);
    assert.ok(preset.rooms.length >= units.length, 'a room for every house');
    for (const name of picturesOf(files).values()) assert.ok(existsSync(new URL(`../../public/worlds/${preset.id}/${name}`, import.meta.url)), `no picture ${name}`);
    const resolve = makeLinkResolver(paths);
    for (const [path, text] of Object.entries(files)) {
      assert.ok(wordCount(text) >= 50, `${path} is short`);
      assert.doesNotMatch(path, /[\\:*?"<>|]/, path);
      assert.doesNotMatch(text, /\u2014|^@/m, path);
      for (const [, link] of text.matchAll(/(?<!!)\[\[([^\]|]+)/g)) assert.ok(resolve(link), `${path} links to ${link}`);
    }
  });
}
