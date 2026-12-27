import { test } from 'node:test';
import assert from 'node:assert/strict';
import { doorStep } from './doorAssist.ts';

// The wall is the row above the player (dy -1), with a doorway in it `at` tiles to the side.
const wall = (at: number) => {
  const door = (dx: number, dy: number) => dy === -1 && dx === at;
  return [(dx: number, dy: number) => dy === 0 || dy === 1 || door(dx, dy), door] as const;
};

test('a doorway is walked into from straight below, a tile to either side, or diagonally', () => {
  assert.deepEqual(doorStep(0, -1, ...wall(0), 2), [0, -1]);
  for (const s of [-1, 1]) {
    assert.deepEqual(doorStep(0, -1, ...wall(s), 2), [s, -1]);
    assert.deepEqual(doorStep(s, -1, ...wall(s), 2), [s, -1]);
    // A second key held doesn't slide you past it.
    assert.deepEqual(doorStep(s, -1, ...wall(0), 2), [0, -1]);
    // Heading the other way isn't heading for the door.
    assert.equal(doorStep(-s, -1, ...wall(s), 2), null);
  }
});

test('two tiles off, it steps across to it, outdoors only', () => {
  assert.deepEqual(doorStep(0, -1, ...wall(2), 2), [1, 0]);
  assert.deepEqual(doorStep(0, -1, ...wall(-2), 2), [-1, 0]);
  assert.equal(doorStep(0, -1, ...wall(2), 1), null);
  assert.equal(doorStep(0, -1, ...wall(3), 2), null);
});

test('walking past a door, or away from it, is just walking', () => {
  assert.equal(doorStep(1, 0, ...wall(0), 2), null);
  assert.equal(doorStep(0, 1, ...wall(0), 2), null);
  assert.equal(doorStep(1, 1, ...wall(1), 2), null);
});

test('a doorway in a side wall works the same', () => {
  const door = (dx: number, dy: number) => dx === 1 && dy === 1;
  const open = (dx: number, dy: number) => dx <= 0 || door(dx, dy);
  assert.deepEqual(doorStep(1, 0, open, door, 1), [1, 1]);
  assert.deepEqual(doorStep(1, 1, open, door, 1), [1, 1]);
});

test('in town, up against the wall beside a doorstep, Up goes in', () => {
  const beside = (at: number) => {
    const door = (dx: number, dy: number) => dy === 0 && dx === at;
    return [(_: number, dy: number) => dy >= 0, door] as const;
  };
  for (const s of [-1, 1]) {
    assert.deepEqual(doorStep(0, -1, ...beside(s), 2, true), [s, 0]);
    assert.deepEqual(doorStep(0, -1, ...beside(2 * s), 2, true), [s, 0]);
    assert.deepEqual(doorStep(s, -1, ...beside(s), 2, true), [s, 0]);
    assert.equal(doorStep(-s, -1, ...beside(s), 2, true), null);
    assert.equal(doorStep(0, 1, ...beside(s), 2, true), null);
    // Indoors a doorway beside you is in another wall.
    assert.equal(doorStep(0, -1, ...beside(s), 1), null);
  }
});
