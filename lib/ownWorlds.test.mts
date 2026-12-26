import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { HOME, MAX_OWN_WORLDS, MAX_WORLD_NAME, addOwnWorld, cleanWorldName, homeName, openedName, renameOwnWorld, setOpenedOwnWorld, ownWorldByCode, ownWorldCode, ownWorlds, removeOwnWorld, worldNameProblem, worldPrice } from './ownWorlds.ts';
import { presetByCode, isHomeCode } from './presets/worlds.ts';
import { normalizeCode } from './multiplayer/worldCode.ts';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
});

test('the first extra world is free, and each after it costs more, up to a limit', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 19].map(worldPrice), [0, 200, 300, 400, 500, 500, 500]);
});

test('worlds are kept in the order they were made, each with its own code', () => {
  const a = addOwnWorld('  History   class ', 1)!;
  const b = addOwnWorld('Recipes', 2)!;
  assert.equal(a.name, 'History class');
  assert.deepEqual(ownWorlds().map((w) => w.name), ['History class', 'Recipes']);
  assert.notEqual(a.id, b.id);
  assert.equal(ownWorldByCode(ownWorldCode(b).toLowerCase())?.name, 'Recipes');
  assert.equal(ownWorldByCode('MY-NOPE1'), undefined);
  removeOwnWorld(a.id);
  assert.deepEqual(ownWorlds().map((w) => w.name), ['Recipes']);
});

test("its code is never a ready-made world's, home's, or a friend's", () => {
  for (let i = 0; i < 15; i++) {
    const code = ownWorldCode(addOwnWorld(`World ${i}`)!);
    assert.equal(presetByCode(code), undefined);
    assert.equal(isHomeCode(code), false);
    assert.equal(normalizeCode(code), null);
  }
});

test('names are needed, tidied and not used twice', () => {
  assert.match(worldNameProblem('   ', [])!, /name/);
  assert.match(worldNameProblem('your TOWN', ['Your town'])!, /already/);
  assert.equal(worldNameProblem('Biology', ['Your town']), null);
  assert.equal(cleanWorldName('x'.repeat(60)).length, MAX_WORLD_NAME);
});

test('there is a limit, and a damaged list is not trusted', () => {
  for (let i = 0; i < MAX_OWN_WORLDS; i++) assert.ok(addOwnWorld(`W${i}`));
  assert.equal(addOwnWorld('One more'), null);
  store.set('notekeep:own-worlds', '[{"id":"../x","name":"bad"},{"id":"abcde","name":"good"},7]');
  assert.deepEqual(ownWorlds().map((w) => w.name), ['good']);
  store.set('notekeep:own-worlds', 'nonsense');
  assert.deepEqual(ownWorlds(), []);
});

test('renaming changes only what a world is called, and the original can be renamed too', () => {
  const a = addOwnWorld('Chem')!;
  renameOwnWorld(a.id, '  AP Chemistry ');
  assert.deepEqual(ownWorlds().map((w) => [w.id, w.name, w.first]), [[a.id, 'AP Chemistry', 'Chem']]);
  assert.equal(homeName(), 'Your town');
  renameOwnWorld(HOME, 'Everything else');
  assert.equal(homeName(), 'Everything else');
  renameOwnWorld(HOME, '   ');
  assert.equal(homeName(), 'Everything else');
  setOpenedOwnWorld(a.id);
  assert.equal(openedName('Chem'), 'AP Chemistry');
  setOpenedOwnWorld(HOME);
  assert.equal(openedName('Your town'), 'Everything else');
  setOpenedOwnWorld(null);
  assert.equal(openedName('AP Biology'), 'AP Biology');
});
