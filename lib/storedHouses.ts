import { loadTownEdits } from './townEdits';
import type { WorldModel } from './types';

// The world without the houses its owner has put away (Build, Clear, Remove). Their folders are left exactly as
// they are, so putting one back is only showing it again.
export function withoutStored(world: WorldModel, fingerprint: string | null): WorldModel {
  const away = new Set(fingerprint ? loadTownEdits(fingerprint).stored.map((h) => h.id) : []);
  if (away.size === 0) return world;
  const regions = world.regions.map((r) => ({ ...r, houses: r.houses.filter((h) => !away.has(h.id)) })).filter((r) => r.houses.length > 0);
  // Never an empty town: with nothing left to stand in it, it's shown as it was.
  return regions.length > 0 ? { ...world, regions } : world;
}
