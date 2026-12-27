// Doorways are one tile wide, and nobody lines up with one exactly: walking at the wall beside a door goes
// in at it. `reach` is how many tiles off still counts. Returns the step to take, or null to walk as usual.
type Is = (dx: number, dy: number) => boolean;

export function doorStep(h: number, v: number, open: Is, door: Is, reach: number, step = false): [number, number] | null {
  // In town a door is entered from its doorstep, in the row in front of the wall. Up against the wall beside it,
  // it's a tile or two to the side.
  if (step && v === -1 && !open(0, -1)) {
    for (const s of h ? [h] : [-1, 1]) if (door(s, 0) && open(s, 0)) return [s, 0];
    for (const s of h ? [h] : [-1, 1]) if (reach >= 2 && door(2 * s, 0) && open(s, 0) && open(2 * s, 0)) return [s, 0];
  }
  // Up and down first: that's how most doors are walked into.
  for (const [fx, fy, turn] of [[0, v, h], [h, 0, v]]) {
    if (fx === 0 && fy === 0) continue;
    const at = (side: number): [number, number] => (fx === 0 ? [side, fy] : [fx, side]);
    const is = (f: Is, side: number) => f(...at(side));
    // Straight ahead, even with a second key held.
    if (is(door, 0) && is(open, 0)) return at(0);
    for (const s of turn ? [turn] : [-1, 1]) {
      // One tile to the side: cut the corner. With only one key held, just when there's a wall ahead.
      if (is(door, s) && is(open, s) && (turn || !is(open, 0))) return at(s);
    }
    for (const s of turn ? [turn] : [-1, 1]) {
      const [sx, sy] = fx === 0 ? [s, 0] : [0, s];
      if (reach >= 2 && is(door, 2 * s) && is(open, 2 * s) && !is(open, 0) && !is(open, s) && open(sx, sy)) return [sx, sy];
    }
  }
  return null;
}
