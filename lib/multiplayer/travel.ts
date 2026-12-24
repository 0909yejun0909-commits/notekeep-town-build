'use client';

import { useSyncExternalStore } from 'react';
import { bus } from '@/game/bus';
import { saveOpenWork } from '@/lib/displayPrefs';
import { travelUrl } from './guest.ts';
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

// Off to the world with this code. False, and nothing happens, if it isn't a code, or an open
// note couldn't be saved first.
export async function travelTo(input: string): Promise<'ok' | 'bad-code' | 'unsaved'> {
  const code = normalizeCode(input);
  if (!code) return 'bad-code';
  if (state.phase !== 'idle') return 'ok';
  if (!(await saveOpenWork())) return 'unsaved';
  await away(`Travelling to ${formatCode(code)}`);
  endSession(null);
  // Only the part after the # changes, which on its own wouldn't load anything.
  history.replaceState(null, '', travelUrl(code));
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
  if (!sealed) await wait(COVER_MS);
}

// The other world is on screen: the tunnel opens and the player is set down.
export async function arrive() {
  const game = (window as any).__game;
  game?.registry?.set('arriving', true);
  // The town is drawn a moment after its world lands.
  for (let i = 0; i < 80 && !game?.scene?.isActive?.('OverworldScene'); i++) await wait(100);
  await wait(250);
  set({ phase: 'in', label: '' });
  await wait(350);
  bus.emit('teleport-in', undefined);
  await wait(500);
  set(IDLE);
}

export function cancelTravel() {
  set(IDLE);
}
