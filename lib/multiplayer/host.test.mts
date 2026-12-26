import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWorldPayload, mergeTown, spotAllowed } from './host.ts';
import { emptyTownEdits } from '@/lib/townEdits';
import { saveLayout } from '@/lib/interiorStore';
import type { InteriorLayout, WorldModel } from '@/lib/types';

const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, v); },
    removeItem: (k: string) => { store.delete(k); },
  },
});

const layout = (roomSize: InteriorLayout['roomSize']): InteriorLayout => ({
  floorFrame: 1, wallTriple: 2, roomSize, shelf: { gx: 3, gy: 1 }, placements: [],
});

test('the host shares a saved layout for every room, keyed by room id', () => {
  const world: WorldModel = {
    name: 'V',
    regions: [{
      id: 'R', name: 'R', biome: 'meadow',
      houses: [{
        id: 'R/H', name: 'H', gx: 0, gy: 0, variant: 0, material: 'wood', wallColor: 'base', roofColor: 'black',
        rooms: [
          { id: 'R/H', name: 'Main', notes: [] },
          { id: 'R/H/K', name: 'K', notes: [] },
          { id: 'R/H/Empty', name: 'Empty', notes: [] },
        ],
      }],
    }],
  };
  saveLayout('fp', 'R/H', layout('large'));
  saveLayout('fp', 'R/H/K', layout('small'));
  const { layouts } = buildWorldPayload(world, 'fp', 'notes');
  assert.deepEqual(layouts, { 'R/H': layout('large'), 'R/H/K': layout('small') });
});

test("a visitor's town edits never move the owner's houses or shrink the town", () => {
  const host = { ...emptyTownEdits(), size: [6, 5] as [number, number], houses: { a: [10, 10] as [number, number] } };
  const merged = mergeTown(host, { ...emptyTownEdits(), size: [1, 1], houses: { a: [0, 0] } });
  assert.deepEqual(merged.size, [6, 5]);
  assert.deepEqual(merged.houses, { a: [10, 10] });
});

test("a visitor's house can only go near where it stood, and never onto another", () => {
  const house = (id: string, variant: number) => ({ id, name: id, gx: 0, gy: 0, variant, material: 'wood' as const, wallColor: 'base' as const, roofColor: 'red' as const, rooms: [] });
  const houses = [house('a', 0), house('b', 1)];
  const pins: Record<string, [number, number]> = { a: [20, 20], b: [32, 20] };
  assert.equal(spotAllowed(houses, pins, 'a', 0, [18, 20]), true);
  assert.equal(spotAllowed(houses, pins, 'a', 4, [20, 20]), true);
  assert.equal(spotAllowed(houses, pins, 'a', 4, [24, 20]), false);
  assert.equal(spotAllowed(houses, pins, 'a', 0, [900, 900]), false);
});
