'use client';

import { useSyncExternalStore } from 'react';
import { bus } from '@/game/bus';
import { saveOpenWork } from '@/lib/displayPrefs';
import { townWithCode } from '@/lib/vault/open';
import type { VaultHandle } from '@/lib/types';
import { townUrl, travelUrl } from './guest.ts';
import { endSession } from './session.ts';
import { formatCode, normalizeCode } from './worldCode.ts';

// Travelling between worlds. The player is beamed up (game/teleport.ts), a tunnel of stars
// covers the screen (components/TeleportOverlay.tsx) while the page reloads into the other
// world, and it opens again on them being set down there. A reload, like going home, so
// nothing of the one world is left behind in the other.
//
//   idle -> out (beam) -> tunnel (covering, reload, joining) -> in (opening) -> idle

// `sealed`: the tunnel starts already closed (it was, before the page reloaded).
export type Travel = { phase: 'idle' | 'out' | 'tunnel' | 'in'; label: string; sealed?: boolean };
const IDLE: Travel = { phase: 'idle', label: '' };
const BEAM_MS = 700;
const COVER_MS = 650;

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
  if (!town) return;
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
  // The town is drawn a moment after its world lands.
  for (let i = 0; i < 80 && !(window as any).__game?.scene?.isActive?.('OverworldScene'); i++) await wait(100);
  await wait(250);
  set({ phase: 'in', label: '' });
  await wait(350);
  bus.emit('teleport-in', undefined);
  await wait(500);
  set(IDLE);
}

export function cancelTravel() {
  (window as any).__game?.registry?.remove('arriving');
  set(IDLE);
}
