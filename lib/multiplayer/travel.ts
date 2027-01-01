'use client';

import { useSyncExternalStore } from 'react';
import { bus } from '@/game/bus';
import { saveOpenWork } from '@/lib/displayPrefs';
import { TEST_MODE } from '@/lib/testMode';
import { loadTownBiome } from '@/lib/biome';
import { endTutorial } from '@/lib/tutorial';
import { stopAll } from '@/game/audio/chill';
import { closeTown, townWithCode } from '@/lib/vault/open';
import type { VaultHandle } from '@/lib/types';
import { townUrl, travelUrl } from './guest.ts';
import { endSession, getSession } from './session.ts';
import { formatCode, normalizeCode } from './worldCode.ts';

// Travelling between worlds. The player is beamed up (game/teleport.ts), a tunnel of stars
// covers the screen (components/TeleportOverlay.tsx) while the page reloads into the other
// world, and it opens again on them being set down there. A reload, so nothing of the one world
// is left behind in the other; between a player's own towns (home and the ready-made worlds),
// with nobody visiting, the game keeps running and only the town is changed, which is quicker.
//
//   idle -> out (beam) -> tunnel (covering, reload, joining) -> in (opening) -> idle

// `sealed`: the tunnel starts already closed (it was, before the page reloaded).
export type Travel = { phase: 'idle' | 'out' | 'tunnel' | 'in'; label: string; sealed?: boolean };
const IDLE: Travel = { phase: 'idle', label: '' };
const BEAM_MS = 220;
const COVER_MS = 300;
const ARRIVE_MS = 60_000;

let state: Travel = IDLE;
const listeners = new Set<() => void>();

function set(next: Travel) {
  state = next;
  listeners.forEach((l) => l());
}

export function useTravel(): Travel {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    () => state,
    () => IDLE,
  );
}

// Puts another town on screen in place of the one that's open: app/page.tsx starts everything
// that's drawn over the game anew for it. (Null: the title screen.)
let showTown: ((v: VaultHandle | null) => void) | null = null;
export function onTownChange(show: ((v: VaultHandle | null) => void) | null) {
  showTown = show;
}

// What the old town left where every scene can see it.
const TOWN_KEYS = ['world', 'vaultFingerprint', 'player', 'isWalkable', 'houseDoors', 'returnTile', 'resumeBuilding', 'revealPlot', 'npcPlaces', 'role', 'sessionLayouts', 'sessionTown'];

async function changeTown(town: NonNullable<ReturnType<typeof townWithCode>>, restart: boolean): Promise<boolean> {
  const game = (window as any).__game;
  if (!showTown || !game?.registry?.get('world') || getSession().status === 'live') return false;
  try {
    game.scene.stop('InteriorScene');
    game.scene.stop('OverworldScene');
    for (const key of TOWN_KEYS) game.registry.remove(key);
    game.registry.set('minView', null);
    game.registry.set('arriving', true);
    const vault = await town.open(restart);
    if (!vault) return false;
    showTown(vault);
    game.scene.start('OverworldScene');
    void arrive();
    return true;
  } catch {
    // Reloading into it says what went wrong, on the title screen.
    return false;
  }
}

// The title screen opens on the page where the player picks one of their worlds. Kept for the tab, as
// getting there may take a reload.
const PICKER_KEY = 'notekeep:pick-world';
function askForPicker() {
  try {
    sessionStorage.setItem(PICKER_KEY, '1');
  } catch {
    // Storage unavailable: the title screen opens on its menu.
  }
}
export function takePicker(): boolean {
  try {
    const asked = sessionStorage.getItem(PICKER_KEY) === '1';
    sessionStorage.removeItem(PICKER_KEY);
    return asked;
  } catch {
    return false;
  }
}

// To that page, from any world.
export async function toWorldPicker(hosting: boolean) {
  if (getSession().role !== 'guest') return toTitle(hosting, true);
  askForPicker();
  return travelHome();
}

// Back to the title screen. The game keeps running, so its street is there at once: reloading
// would load all the art again first. A world with visitors in it, or open to them, is left by
// reloading, which closes it cleanly and has it open again next time.
export async function toTitle(hosting: boolean, picker = false) {
  const game = (window as any).__game;
  const reload = () => {
    if (picker) askForPicker();
    window.location.assign(window.location.pathname);
  };
  if (state.phase !== 'idle') return;
  if (TEST_MODE || hosting || !showTown || !game?.registry?.get('world') || getSession().status === 'live') {
    if (!(await saveOpenWork())) return;
    endTutorial();
    // Visitors are told at once, instead of waiting for a host whose line seems to have dropped.
    if (hosting) endSession(null);
    return reload();
  }
  if (!(await saveOpenWork())) return;
  if (picker) askForPicker();
  endTutorial();
  game.scene.stop('InteriorScene');
  game.scene.stop('OverworldScene');
  for (const key of [...TOWN_KEYS, 'arriving']) game.registry.remove(key);
  game.registry.set('minView', null);
  closeTown();
  stopAll();
  game.registry.set('townBiome', loadTownBiome());
  history.replaceState(null, '', window.location.pathname);
  showTown(null);
  game.scene.start('TitleScene');
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function away(label: string) {
  set({ phase: 'out', label });
  bus.emit('teleport-out', undefined);
  await wait(BEAM_MS);
  set({ phase: 'tunnel', label });
  await wait(COVER_MS);
}

// Off to the world with this code: another player's, a ready-made one, or home. Nothing happens
// if it isn't a code, or an open note couldn't be saved first.
// `restart` throws away the player's copy of a ready-made world for a new one.
export async function travelTo(input: string, restart = false): Promise<'ok' | 'bad-code' | 'unsaved'> {
  const town = townWithCode(input);
  const code = town ? input.trim() : normalizeCode(input);
  if (!code) return 'bad-code';
  if (state.phase !== 'idle') return 'ok';
  if (!(await saveOpenWork())) return 'unsaved';
  await away(`Travelling to ${town ? town.name : formatCode(code)}`);
  if (town && (await changeTown(town, restart))) return 'ok';
  endSession(null);
  // Only the part after the # changes, which on its own wouldn't load anything.
  history.replaceState(null, '', town ? townUrl(code, restart) : travelUrl(code));
  location.reload();
  return 'ok';
}

export async function travelHome() {
  if (state.phase !== 'idle') return;
  await away('Heading home');
  endSession(null);
  location.assign(location.pathname + location.search);
}

// The tunnel, with no beam before it: joining from the title screen, or just reloaded into.
export async function enterTunnel(label: string, sealed = false) {
  if (state.phase === 'tunnel') return;
  set({ phase: 'tunnel', label, sealed });
  expectArrival();
  if (!sealed) await wait(COVER_MS);
}

// Tells the town, before it's first drawn, to keep the player out of sight for their beam.
function expectArrival() {
  const mark = () => {
    const registry = (window as any).__game?.registry;
    if (registry && !registry.get('world')) registry.set('arriving', true);
    else if (!registry && state.phase === 'tunnel') requestAnimationFrame(mark);
  };
  mark();
}

// ---- Friends' worlds this player has been to, for the travel menu ----

export type VisitedWorld = { code: string; name: string };
const VISITED_KEY = 'notekeep:visited-worlds';
const MAX_VISITED = 20;

export function visitedWorlds(): VisitedWorld[] {
  try {
    const raw = JSON.parse(localStorage.getItem(VISITED_KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((w) => typeof w?.name === 'string' && normalizeCode(String(w?.code))) : [];
  } catch {
    return [];
  }
}

function saveVisited(list: VisitedWorld[]) {
  try {
    localStorage.setItem(VISITED_KEY, JSON.stringify(list.slice(0, MAX_VISITED)));
  } catch {
    // Storage unavailable: it just isn't listed.
  }
}

export function rememberWorld(code: string, name: string) {
  const clean = normalizeCode(code);
  if (clean) saveVisited([{ code: clean, name }, ...visitedWorlds().filter((w) => w.code !== clean)]);
}

export function forgetWorld(code: string) {
  saveVisited(visitedWorlds().filter((w) => w.code !== code));
}

// Straight into a ready-made world or home, after travelling or typing its code when joining: the
// tunnel closes, the town opens behind it, and the player is set down. False if it couldn't be.
export async function enterTown(code: string, onVault: (v: VaultHandle) => void, { restart = false, sealed = false } = {}): Promise<void> {
  const town = townWithCode(code);
  if (!town) throw new Error(`There's no world called "${code.slice(0, 24)}". Open Travel in your town to see the ones there are.`);
  await enterTunnel(`Travelling to ${town.name}`, sealed);
  try {
    const vault = await town.open(restart);
    if (!vault) throw new Error('No town');
    onVault(vault);
    void arrive();
  } catch (err) {
    cancelTravel();
    throw err;
  }
}

// The other world is on screen: the tunnel opens and the player is set down.
export async function arrive() {
  const game = (window as any).__game;
  if (!game?.scene?.isActive?.('OverworldScene')) game?.registry?.set('arriving', true);
  // The town is drawn a moment after its world lands, or a good while if the art is slow to load: the tunnel stays
  // shut until then.
  const ready = () => (window as any).__game?.scene?.isActive?.('OverworldScene');
  const until = performance.now() + ARRIVE_MS;
  while (performance.now() < until && !ready()) await wait(16);
  await wait(50);
  set({ phase: 'in', label: '' });
  await wait(120);
  // A town that's redrawing just then wouldn't hear this, and its player would stay out of sight: it's said until
  // the town has taken it in.
  do {
    if (ready()) bus.emit('teleport-in', undefined);
    await wait(180);
    if (state.phase === 'in') set(IDLE);
  } while (state.phase === 'idle' && registryOf()?.get('arriving'));
}
const registryOf = () => (window as any).__game?.registry;

export function cancelTravel() {
  (window as any).__game?.registry?.remove('arriving');
  set(IDLE);
}
