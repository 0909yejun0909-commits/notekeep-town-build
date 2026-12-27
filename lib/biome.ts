import { trackDistinct } from './achievementStore';
import type { TownBiome } from './types';

export const TOWN_BIOMES: readonly TownBiome[] = ['forest', 'snow', 'desert'];
export const TOWN_BIOME_LABEL: Record<TownBiome, string> = { forest: 'Forest', snow: 'Snow', desert: 'Desert' };
export const DEFAULT_TOWN_BIOME: TownBiome = 'forest';
// The ground's own colour, shown until the art to draw it has loaded.
export const BIOME_GROUND: Record<TownBiome, string> = { forest: '#3e8948', snow: '#eef3fa', desert: '#e6c283' };

// A ready-made world keeps a look of its own (lib/vault/open.ts openPreset); every other town
// shares one.
let KEY = 'notekeep-town:biome';
let fallback: TownBiome = DEFAULT_TOWN_BIOME;

export function setBiomeWorld(world: string | null, first: TownBiome = DEFAULT_TOWN_BIOME) {
  KEY = world ? `notekeep-town:biome:${world}` : 'notekeep-town:biome';
  fallback = first;
}

export function loadTownBiome(): TownBiome {
  if (typeof window === 'undefined') return DEFAULT_TOWN_BIOME;
  try {
    const raw = window.localStorage.getItem(KEY);
    return (TOWN_BIOMES as readonly string[]).includes(raw ?? '') ? (raw as TownBiome) : fallback;
  } catch {
    return fallback;
  }
}

export function saveTownBiome(biome: TownBiome): void {
  try {
    window.localStorage.setItem(KEY, biome);
  } catch {
    // Private browsing / storage disabled — the choice just won't persist across reloads.
  }
}

// Changes how the town looks, now and from now on. It's standing state, so it goes through the registry
// (which BootScene seeds) rather than the bus: the town and the title screen redraw on its changedata event.
export function applyTownBiome(next: TownBiome): void {
  trackDistinct('biomesTried', loadTownBiome());
  trackDistinct('biomesTried', next);
  saveTownBiome(next);
  (window as any).__game?.registry.set('townBiome', next);
}
