'use client';

import { testReset } from '@/lib/testMode';
import { createContext, createElement, useContext, useState, type ReactNode } from 'react';
import type { InteriorLayout, NoteRef, Room, TownBiome, VaultHandle, WorldModel } from '@/lib/types';
import { HOUSE_MARKER, isNotePath, makeLinkResolver, parseVault, ROOT_ID } from '@/lib/vault/parse';
import { foldersOf, movedPath, newHousePath, newNotePath, newPicturePath, newRoomPath, renamedNotePath } from '@/lib/vault/paths';
import { DEMO_FILES, DEMO_VAULT_NAME } from '@/lib/vault/demo';
import { saveLayout, vaultFingerprint } from '@/lib/interiorStore';
import { loadAppearance } from '@/lib/appearance';
import { giveUnlocks, notesAdded, notesMoved, startWallet, stopWallet, walletNow } from '@/lib/walletStore';
import { bus } from '@/game/bus';
import { HEAD_BYTES, STARTER_GRANT, TOWN_GRANT, biomeUnlockId, unlockId } from '@/lib/wallet';
import { loadTownBiome, setBiomeWorld } from '@/lib/biome';
import { saveExteriorOverride } from '@/lib/exteriorStore';
import { markUndecorated } from '@/lib/townEdits';
import { WORLDS_VERSION, isHomeCode, lookOf, notesOf, picturesOf, presetByCode, unitsOf, worldFile, type Preset } from '@/lib/presets/worlds';
import { themedRoom } from '@/lib/presets/rooms';
import { startAchievements, stopAchievements } from '@/lib/achievementStore';
import type { TownEdits } from '@/lib/townEdits';
import { withoutStored } from '@/lib/storedHouses';
import { moveHouseSaves } from '@/lib/houseRename';
import { HOME, TOWN_NAME, homeName, ownWorldByCode, setOpenedOwnWorld, townKey, type OwnWorld } from '@/lib/ownWorlds';


export function publishWorld(
  world: WorldModel,
  fingerprint: string | null,
  guest?: { layouts: Record<string, InteriorLayout>; town?: TownEdits; biome?: TownBiome },
) {
  const attempt = () => {
    const game = (window as any).__game;
    if (!game?.registry) return false;
    if (guest) {
      // A visitor's own coins (or the host's purse, shown to them) stay as they are while the
      // host's world is sent again.
      if (walletNow().source === 'own') stopWallet();
      stopAchievements();
      // No fingerprint: a guest's own saved customizations must never repaint the host's town.
      game.registry.set('role', 'guest');
      game.registry.set('sessionLayouts', guest.layouts);
      game.registry.set('sessionTown', guest.town ?? null);
      // Not saved: the player's own town keeps its own look.
      if (guest.biome && guest.biome !== game.registry.get('townBiome')) game.registry.set('townBiome', guest.biome);
      game.registry.remove('vaultFingerprint');
    } else {
      game.registry.remove('role');
      game.registry.remove('sessionLayouts');
      game.registry.remove('sessionTown');
      game.registry.set('vaultFingerprint', fingerprint);
      const biome = loadTownBiome();
      if (game.registry.get('townBiome') !== biome) game.registry.set('townBiome', biome);
    }
    // Read fresh (not cached at module load) so a change made in the picker seconds before
    // clicking "Open your vault" / "Tutorial" is never missed.
    game.registry.set('appearance', loadAppearance());
    // Last: TitleScene starts the overworld the moment this lands.
    game.registry.set('world', world);
    return true;
  };
  if (attempt()) return;
  const timer = setInterval(() => { if (attempt()) clearInterval(timer); }, 100);
}

// For a world re-parsed mid-session (a note was added). Scenes read it the next time they
// start; exterior overrides are re-applied by OverworldScene.create() as usual.
export function replaceWorld(world: WorldModel) {
  (window as any).__game?.registry.set('world', world);
  bus.emit('world-replaced', undefined);
}

function findNote(world: WorldModel, id: string): NoteRef {
  for (const region of world.regions) {
    for (const house of region.houses) {
      for (const room of house.rooms) {
        const note = room.notes.find((n) => n.id === id);
        if (note) return note;
      }
    }
  }
  throw new Error('The new note did not make it into the town.');
}

function findRoom(world: WorldModel, id: string): Room {
  for (const region of world.regions) {
    for (const house of region.houses) {
      const room = house.rooms.find((r) => r.id === id);
      if (room) return room;
    }
  }
  throw new Error('The new room did not make it into the town.');
}

type PermissionHandle = FileSystemHandle & {
  queryPermission?: (o: { mode: 'readwrite' }) => Promise<PermissionState>;
  requestPermission?: (o: { mode: 'readwrite' }) => Promise<PermissionState>;
};

async function ensureWritable(handle: FileSystemHandle) {
  const h = handle as PermissionHandle;
  if (h.queryPermission && (await h.queryPermission({ mode: 'readwrite' })) !== 'granted') {
    const state = await h.requestPermission?.({ mode: 'readwrite' });
    if (state !== 'granted') throw new Error('Write permission denied');
  }
}

export async function walk(
  dir: FileSystemDirectoryHandle,
  prefix: string,
  out: Map<string, FileSystemFileHandle>,
  folders?: string[],
  unreadable?: string[],
  hidden?: string[],
  houses?: string[],
) {
  try {
    for await (const [name, handle] of (dir as any).entries() as AsyncIterable<[string, FileSystemHandle]>) {
      if (name.startsWith('.')) {
        if (name === HOUSE_MARKER && prefix) houses?.push(prefix);
        else hidden?.push(name);
        continue;
      }
      const path = prefix ? `${prefix}/${name}` : name;
      if (handle.kind === 'directory') {
        folders?.push(path);
        await walk(handle as FileSystemDirectoryHandle, path, out, folders, unreadable, hidden, houses);
      } else out.set(path, handle as FileSystemFileHandle);
    }
  } catch {
    // A folder the browser cannot list (cloud placeholder, permission) is skipped, not fatal.
    unreadable?.push(prefix || dir.name);
  }
}

// Thrown when the picked folder gives the town nothing to build from; the title menu shows
// the message instead of opening an empty, black town.
export class VaultError extends Error {}

function noNotesMessage(name: string, files: number, unreadable: number, hidden: number): string {
  if (unreadable > 0) {
    return `Couldn't open ${unreadable === 1 ? 'a folder' : `${unreadable} folders`} in "${name}", and found no notes. ` +
      'If it syncs with OneDrive, iCloud or Google Drive, make the files available offline, then try again.';
  }
  if (files === 0 && hidden > 0) {
    return `"${name}" only has hidden files and folders (names starting with a dot), which the town ` +
      'leaves out. Pick the folder that holds your Obsidian notes.';
  }
  if (files > 0) {
    return `No notes in "${name}". The town is built from .md files, and this folder has ${files} other ` +
      `${files === 1 ? 'file' : 'files'}. Pick the folder that holds your Obsidian notes.`;
  }
  return `"${name}" is empty. Pick the folder that holds your Obsidian notes (.md files).`;
}

export async function openVault(): Promise<VaultHandle | null> {
  const picker = (window as any).showDirectoryPicker as
    | ((opts?: { mode?: 'read' | 'readwrite' }) => Promise<FileSystemDirectoryHandle>)
    | undefined;
  if (!picker) {
    alert('Opening a vault needs the File System Access API. Use Chrome or Edge, or try the tutorial.');
    return null;
  }

  let dir: FileSystemDirectoryHandle;
  try {
    // readwrite so notes can be edited in the book; fall back to read-only if the browser refuses.
    dir = await picker.call(window, { mode: 'readwrite' });
  } catch (err) {
    if ((err as DOMException)?.name === 'AbortError') return null;
    try {
      dir = await picker.call(window, { mode: 'read' });
    } catch {
      return null;
    }
  }
  return openFolder(dir, { name: dir.name, key: dir.name, grant: STARTER_GRANT });
}

// "Your town": a vault kept in the browser's own private storage, so anyone can start writing
// without picking a folder. It starts as one house with a welcome note in it.
const TOWN_REGION = 'My Town';
const WELCOME = `# Welcome home

This is your first house. Every note you write here is a book on its shelf, and it's saved in this browser.

- Type / in a note for headings, lists, to-dos and more
- A new note of 30 words earns 10 coins, and every 100 words more earns 10 again
- Press Build in town to add houses, bring in a folder of notes, decorate and buy land
`;

export const openTown = () => openOwnWorld(null);

// "Your town", or another world the player made for themselves (lib/ownWorlds.ts).
export async function openOwnWorld(world: OwnWorld | null): Promise<VaultHandle | null> {
  await testReset;
  const storage = navigator.storage as StorageManager & { getDirectory?: () => Promise<FileSystemDirectoryHandle> };
  if (!storage?.getDirectory) {
    throw new VaultError("This browser can't keep a town. Try Chrome, Edge or Firefox, or open a folder of notes.");
  }
  // Ask the browser not to clear it when space runs low; it may say no, which is fine.
  void storage.persist?.();
  const root = await storage.getDirectory();
  const name = world?.first ?? TOWN_NAME;
  const dir = escapedDir(await root.getDirectoryHandle(world ? `my-world-${world.id}` : 'your-town', { create: true }), name);
  let empty = true;
  for await (const _ of (dir as any).entries()) {
    empty = false;
    break;
  }
  if (empty) {
    const home = await (await dir.getDirectoryHandle(TOWN_REGION, { create: true })).getDirectoryHandle('Home', { create: true });
    await home.getFileHandle(HOUSE_MARKER, { create: true });
    await writeFile(await home.getFileHandle('Welcome.md', { create: true }), WELCOME);
  }
  // It may be come home to from a ready-made world, with its own look.
  setBiomeWorld(world ? `my-world-${world.id}` : null);
  opened = null;
  setOpenedOwnWorld(world?.id ?? HOME);
  return openFolder(dir, { name, key: townKey(world?.id ?? HOME), grant: TOWN_GRANT, another: !!world });
}

// ---- Ready-made worlds (lib/presets) ----

const presetDir = (preset: Preset) => `world-${preset.id}`;
const presetKey = (preset: Preset) => `notekeep:world-${preset.id}`;
// Written last, so a copy cut short (the tab closed) is made again from the start.
const COPIED = '.notekeep-copied';

// Whether this world has been opened before, so there's a copy with the player's changes.
export function presetStarted(preset: Preset): boolean {
  try {
    return localStorage.getItem(`fingerprint:${presetKey(preset)}`) !== null;
  } catch {
    return false;
  }
}

const versionKey = (preset: Preset) => `notekeep:world-version:${preset.id}`;

// Whether the player's copy was made before the world's notes were last rewritten.
export function presetOutdated(preset: Preset): boolean {
  try {
    return presetStarted(preset) && Number(localStorage.getItem(versionKey(preset)) ?? 0) < WORLDS_VERSION;
  } catch {
    return false;
  }
}

// A file of a ready-made world, from the site.
async function fetchWorldFile(preset: Preset, name: string): Promise<Response> {
  const res = await fetch(worldFile(preset, name)).catch(() => null);
  if (!res?.ok) throw new VaultError(`Couldn't download ${preset.name}. Check your connection and try again.`);
  return res;
}

// Forgets the player's copy: its notes, looks, coins and achievements. The next open is a new one.
async function forgetPreset(preset: Preset, root: FileSystemDirectoryHandle) {
  await root.removeEntry(presetDir(preset), { recursive: true }).catch(() => {});
  try {
    const key = presetKey(preset);
    const fp = localStorage.getItem(`fingerprint:${key}`);
    for (const k of Object.keys(localStorage)) {
      const mine = k === `fingerprint:${key}` || k === `wallet:${key}` || k === `achievements:${key}` || k === `notekeep-town:biome:${preset.id}`;
      if (mine || (fp && (k === `town:${fp}` || k.startsWith(`interior:${fp}:`) || k.startsWith(`exterior:${fp}:`)))) localStorage.removeItem(k);
    }
  } catch {
    // Storage unavailable: nothing was kept.
  }
}

// Everything in a player's copy, by path, and when each was last written.
async function filesIn(dir: FileSystemDirectoryHandle, prefix = '', out = new Map<string, number>()): Promise<Map<string, number>> {
  for await (const [name, handle] of (dir as any).entries() as AsyncIterable<[string, FileSystemHandle]>) {
    const path = prefix ? `${prefix}/${name}` : name;
    if (handle.kind === 'directory') await filesIn(handle as FileSystemDirectoryHandle, path, out);
    else out.set(path, (await (handle as FileSystemFileHandle).getFile()).lastModified);
  }
  return out;
}

const OLD_NOTES = 'My Earlier Notes';

// Brings a copy made before the notes were rewritten up to date. A note the player never touched
// is replaced; one they changed or added is theirs, and stays as it is. Theirs are the files written
// after the copy was made, and those an earlier update already found (listed in its marker).
// Returns the units that are new to them.
async function updatePreset(preset: Preset, stored: FileSystemDirectoryHandle, files: Record<string, string>, put: (path: string, data: string | Blob) => Promise<void>, pictures: (readonly [string, Blob | null])[]): Promise<string[]> {
  const dir = escapedDir(stored, preset.name);
  const marker = await (await stored.getFileHandle(COPIED)).getFile();
  const kept = new Set<string>(((await marker.text()) || '').split('\n').filter(Boolean));
  const had = await filesIn(dir);
  had.delete(COPIED);
  const mine = [...had.keys()].filter((path) => baseName(path) !== HOUSE_MARKER && (kept.has(path) || had.get(path)! > marker.lastModified));
  const next = new Map<string, string | Blob>(Object.entries(files));
  for (const [path, blob] of pictures) if (blob) next.set(path, blob);
  const units = unitsOf(files);
  // A house whose name was changed in the rewrite is the same house, under its new name.
  const now = (path: string) => {
    for (const [from, to] of Object.entries(preset.renamed ?? {})) path = movedPath(path, `${preset.name}/${from}`, `${preset.name}/${to}`);
    return path;
  };
  const before = new Set([...had.keys()].map((path) => now(parentOf(path))));

  const read = async (path: string) => {
    let at = dir;
    for (const seg of parentOf(path).split('/').filter(Boolean)) at = await at.getDirectoryHandle(seg);
    return (await at.getFileHandle(baseName(path))).getFile();
  };
  // The player's own notes in a house that's gone get a house of their own.
  const saved = new Map<string, Blob>();
  for (const path of mine) saved.set(units.includes(now(parentOf(path))) || !before.has(now(parentOf(path))) ? now(path) : `${preset.name}/${OLD_NOTES}/${baseName(path)}`, new Blob([await (await read(path)).arrayBuffer()]));

  // New files first and the old ones after, so stopping halfway never loses anything.
  for (const [path, data] of saved) await put(path, data);
  for (const [path, data] of next) if (!saved.has(path)) await put(path, data);
  for (const id of new Set([...units, ...[...saved.keys()].map(parentOf)])) await put(`${id}/${HOUSE_MARKER}`, '');
  const wanted = new Set([...units, ...[...saved.keys()].map(parentOf)]);
  for (const path of had.keys()) {
    if (wanted.has(parentOf(path)) && (next.has(path) || saved.has(path) || baseName(path) === HOUSE_MARKER)) continue;
    let at = dir;
    for (const seg of parentOf(path).split('/').filter(Boolean)) at = await at.getDirectoryHandle(seg);
    await at.removeEntry(baseName(path));
  }
  // Folders left with nothing in them, deepest first.
  const folders = new Set([...had.keys()].map(parentOf).flatMap((p) => p.split('/').map((_, i, all) => all.slice(0, i + 1).join('/'))));
  for (const folder of [...folders].sort((x, y) => y.length - x.length)) {
    if (!folder || [...wanted].some((w) => w === folder || w.startsWith(`${folder}/`))) continue;
    let at = dir;
    for (const seg of parentOf(folder).split('/').filter(Boolean)) at = await at.getDirectoryHandle(seg);
    await at.removeEntry(baseName(folder)).catch(() => {});
  }
  await writeFile(await stored.getFileHandle(COPIED, { create: true }), [...saved.keys()].join('\n'));
  return [...wanted].filter((id) => !before.has(id));
}

// Opens a ready-made world: a copy kept in the browser like "Your town", so notes can be edited
// and added, and what's built stays. `restart` throws that copy away for a new one. A copy made
// before the notes were rewritten is brought up to date as it opens.
export async function openPreset(preset: Preset, restart = false): Promise<VaultHandle | null> {
  await testReset;
  const storage = navigator.storage as StorageManager & { getDirectory?: () => Promise<FileSystemDirectoryHandle> };
  if (!storage?.getDirectory) throw new VaultError("This browser can't keep a town. Try Chrome, Edge or Firefox.");
  const root = await storage.getDirectory();
  const copied = async () => {
    try {
      await (await root.getDirectoryHandle(presetDir(preset))).getFileHandle(COPIED);
      return true;
    } catch {
      return false;
    }
  };
  const fresh = restart || !(await copied());
  const update = !fresh && presetOutdated(preset);
  // Downloaded before the old copy goes, so losing the connection never costs the player theirs.
  const files: Record<string, string> = fresh
    ? notesOf(preset, await (await fetchWorldFile(preset, 'world.md')).text())
    : update
      ? // With no connection the copy just opens as it is, and is updated another time.
        await fetchWorldFile(preset, 'world.md').then(async (res): Promise<Record<string, string>> => notesOf(preset, await res.text()), () => ({}))
      : {};
  const pictures = await Promise.all(
    [...picturesOf(files)].map(async ([path, name]) => [path, await fetchWorldFile(preset, name).then((r) => r.blob(), () => null)] as const),
  );
  // A picture that won't load is left out, along with the line that shows it.
  const missing = pictures.filter(([, blob]) => !blob).map(([path]) => baseName(path));
  if (missing.length > 0) {
    for (const [path, text] of Object.entries(files)) files[path] = text.split('\n').filter((line) => !missing.some((name) => line.startsWith(`![[${name}`))).join('\n');
  }
  if (fresh) await forgetPreset(preset, root);
  const stored = await root.getDirectoryHandle(presetDir(preset), { create: true });
  const dir = escapedDir(stored, preset.name);
  const units = unitsOf(files);
  let furnished = units;
  const folder = async (path: string) => {
    let at = dir;
    for (const seg of path.split('/')) at = await at.getDirectoryHandle(seg, { create: true });
    return at;
  };
  if (update && units.length > 0) {
    const put = async (path: string, data: string | Blob) => writeFile(await (await folder(parentOf(path))).getFileHandle(baseName(path), { create: true }), data);
    furnished = await updatePreset(preset, stored, files, put, pictures);
    const fingerprint = localStorage.getItem(`fingerprint:${presetKey(preset)}`);
    for (const [from, to] of Object.entries(preset.renamed ?? {})) if (fingerprint) moveHouseSaves(fingerprint, `${preset.name}/${from}`, `${preset.name}/${to}`);
    try {
      localStorage.setItem(versionKey(preset), String(WORLDS_VERSION));
    } catch {
      // Storage unavailable: it's brought up to date again next time.
    }
  }
  if (fresh) {
    // The house marker lets a house be renamed, like one built in town.
    for (const id of units) await (await folder(id)).getFileHandle(HOUSE_MARKER, { create: true });
    await Promise.all(
      Object.entries(files).map(async ([path, text]) =>
        writeFile(await (await folder(parentOf(path))).getFileHandle(baseName(path), { create: true }), text)),
    );
    await Promise.all(
      pictures.map(async ([path, blob]) => blob && writeFile(await (await folder(parentOf(path))).getFileHandle(baseName(path), { create: true }), blob)),
    );
    await stored.getFileHandle(COPIED, { create: true });
    try {
      localStorage.setItem(versionKey(preset), String(WORLDS_VERSION));
    } catch {
      // Storage unavailable: it's just offered again.
    }
  }
  setBiomeWorld(preset.id, preset.biome);
  setOpenedOwnWorld(null);
  const looks = units.map((_, n) => lookOf(preset, n));
  const vault = await openFolder(dir, {
    name: preset.name,
    key: presetKey(preset),
    grant: TOWN_GRANT,
    preset: {
      fresh: fresh || (update && furnished.length > 0),
      furnish: (fingerprint) => {
        units.forEach((id, n) => {
          if (!furnished.includes(id)) return;
          const l = looks[n];
          saveExteriorOverride(fingerprint, id, l.variant, l.material, l.wall, l.roof);
          saveLayout(fingerprint, id, themedRoom(preset.rooms[n % preset.rooms.length]));
        });
        // New houses in an older copy find room in the town as it is (OverworldScene placeNewHouses).
        if (!update) markUndecorated(fingerprint);
      },
      unlocks: [
        biomeUnlockId(preset.biome), unlockId('roomSize', 'medium'), unlockId('roomSize', 'large'),
        ...looks.flatMap((l) => [unlockId('shape', l.variant), unlockId('material', l.material), unlockId('wall', l.wall), unlockId('roof', l.roof)]),
      ],
    },
  });
  opened = preset;
  return vault;
}

// The ready-made world open now, for the settings panel; null in any other town.
let opened: Preset | null = null;
export const openedPreset = () => opened;

// Back on the title screen, no town is open: its purse and achievements are put away (saved
// already), and the look goes back to the player's own.
export function closeTown() {
  stopWallet();
  stopAchievements();
  setBiomeWorld(null);
  opened = null;
  setOpenedOwnWorld(null);
}

// The town a code that isn't another player's leads to: a ready-made world, one of the player's
// own, or home. Null for
// any other code.
export function townWithCode(code: string): { name: string; open: (restart?: boolean) => Promise<VaultHandle | null> } | null {
  if (isHomeCode(code)) return { name: homeName() === TOWN_NAME ? TOWN_NAME.toLowerCase() : homeName(), open: () => openTown() };
  const own = ownWorldByCode(code);
  if (own) return { name: own.name, open: () => openOwnWorld(own) };
  const preset = presetByCode(code);
  return preset ? { name: preset.name, open: (restart = false) => openPreset(preset, restart) } : null;
}

async function writeFile(handle: FileSystemFileHandle, data: string | Blob) {
  const writable = await handle.createWritable();
  await writable.write(data);
  await writable.close();
}

// Copies everything in `src` into `dst` (the house marker too), collecting the new file
// handles by their path under `prefix`.
async function copyDir(src: FileSystemDirectoryHandle, dst: FileSystemDirectoryHandle, prefix: string, out: Map<string, FileSystemFileHandle>) {
  for await (const [name, handle] of (src as any).entries() as AsyncIterable<[string, FileSystemHandle]>) {
    const path = `${prefix}/${name}`;
    if (handle.kind === 'directory') {
      await copyDir(handle as FileSystemDirectoryHandle, await dst.getDirectoryHandle(name, { create: true }), path, out);
    } else {
      const target = await dst.getFileHandle(name, { create: true });
      await writeFile(target, await (handle as FileSystemFileHandle).getFile());
      out.set(path, target);
    }
  }
}

const parentOf = (path: string) => path.slice(0, Math.max(0, path.lastIndexOf('/')));
const baseName = (path: string) => path.slice(path.lastIndexOf('/') + 1);

// The path a house is renamed to: its region, the new name, and no clash with any other
// folder or note (its own old name doesn't count).
function renamedHousePath(houseId: string, name: string, paths: string[], folders: string[]): string {
  const outside = (p: string) => movedPath(p, houseId, '') === p;
  return newHousePath(parentOf(houseId), name, paths.filter(outside), folders.filter(outside));
}

// Browser storage can refuse names outside plain ASCII, so names are stored escaped
// (encodeURIComponent) and shown as typed. Only what this file's vault code uses is wrapped.
function escapedDir(dir: FileSystemDirectoryHandle, name: string): FileSystemDirectoryHandle {
  const unescape = (n: string) => {
    try {
      return decodeURIComponent(n);
    } catch {
      return n;
    }
  };
  const wrapped = {
    kind: 'directory',
    name,
    async *entries() {
      for await (const [n, h] of (dir as any).entries() as AsyncIterable<[string, FileSystemHandle]>) {
        const shown = unescape(n);
        yield [shown, h.kind === 'directory' ? escapedDir(h as FileSystemDirectoryHandle, shown) : escapedFile(h as FileSystemFileHandle, shown)];
      }
    },
    getDirectoryHandle: async (n: string, o?: FileSystemGetDirectoryOptions) =>
      escapedDir(await dir.getDirectoryHandle(encodeURIComponent(n), o), n),
    getFileHandle: async (n: string, o?: FileSystemGetFileOptions) =>
      escapedFile(await dir.getFileHandle(encodeURIComponent(n), o), n),
    removeEntry: (n: string, o?: FileSystemRemoveOptions) => dir.removeEntry(encodeURIComponent(n), o),
  };
  return wrapped as unknown as FileSystemDirectoryHandle;
}

function escapedFile(file: FileSystemFileHandle, name: string): FileSystemFileHandle {
  const wrapped = {
    kind: 'file',
    name,
    getFile: async () => {
      const f = await file.getFile();
      return new File([f], name, { type: f.type, lastModified: f.lastModified });
    },
    createWritable: (o?: FileSystemCreateWritableOptions) => file.createWritable(o),
  };
  return wrapped as unknown as FileSystemFileHandle;
}

// Files picked to bring into town as a house, by their path inside the picked folder.
export type ImportFile = { path: string; file: File };
const MAX_IMPORT_BYTES = 20 * 1024 * 1024;

// The region a new house goes in: the one asked for if it's a folder, else the first region
// that is one, else a new "Houses" region (a vault whose notes are all loose in its root).
function houseRegion(world: WorldModel, regionId: string): string {
  if (regionId && regionId !== ROOT_ID && !regionId.includes('/')) return regionId;
  return world.regions.find((r) => r.id !== ROOT_ID)?.id ?? 'Houses';
}

// What the town's saved looks (room layouts, house exteriors, village edits) are kept under.
// The fingerprint is made from the house list, so it's pinned the first time a vault opens:
// a house added later, in town or in Obsidian, must not make the town forget them.
function stableFingerprint(key: string, houseIds: string[]): string {
  const pin = `fingerprint:${key}`;
  try {
    const saved = localStorage.getItem(pin);
    if (saved) return saved;
    const fp = vaultFingerprint(key, houseIds);
    localStorage.setItem(pin, fp);
    return fp;
  } catch {
    return vaultFingerprint(key, houseIds);
  }
}

async function openFolder(
  dir: FileSystemDirectoryHandle,
  // `another`: a world besides the first, whose starting coins aren't counted as earned.
  { name, key, grant, preset, another }: { name: string; key: string; grant: number; another?: boolean; preset?: { fresh: boolean; furnish: (fingerprint: string) => void; unlocks: string[] } },
): Promise<VaultHandle> {
  const files = new Map<string, FileSystemFileHandle>();
  const folders: string[] = [];
  const unreadable: string[] = [];
  const hidden: string[] = [];
  const houses: string[] = [];
  await walk(dir, '', files, folders, unreadable, hidden, houses);
  const paths = [...files.keys()];
  if (!paths.some(isNotePath) && houses.length === 0) {
    throw new VaultError(noNotesMessage(name, paths.length, unreadable.length, hidden.length));
  }
  let resolve = makeLinkResolver(paths);

  // Accepts a vault path or an Obsidian link target ("Note", "Note#Heading|alias", "img.png").
  const getHandle = (link: string) => {
    const path = resolve(link);
    const handle = path ? files.get(path) : undefined;
    if (!handle) throw new Error(`No such file in vault: ${link}`);
    return handle;
  };
  const getFile = (link: string) => getHandle(link).getFile();
  const dirAt = async (path: string, create = false) => {
    let target = dir;
    for (const seg of path.split('/').filter(Boolean)) target = await target.getDirectoryHandle(seg, { create });
    return target;
  };
  const addFolder = (path: string) => {
    const segs = path.split('/');
    for (let i = 1; i <= segs.length; i++) {
      const f = segs.slice(0, i).join('/');
      if (!folders.includes(f)) folders.push(f);
    }
  };

  // Kept so a note added later re-parses the town without re-reading every file.
  const heads = new Map<string, string>();
  let current = await parseVault(name, paths, async (p) => {
    const head = await (await getFile(p)).slice(0, HEAD_BYTES).text();
    heads.set(p, head);
    return head;
  }, folders, houses);
  // `current` is every house there is; the town is shown without the ones put away.
  const show = () => withoutStored(current, fingerprint);
  const reparse = async () => {
    current = await parseVault(name, paths, async (p) => heads.get(p) ?? '', folders, houses);
    return show();
  };
  const houseIds = current.regions.flatMap((r) => r.houses.map((h) => h.id));
  startAchievements(key, true);
  startWallet(key, true, heads, grant, !preset && !another);
  const fingerprint = stableFingerprint(key, houseIds);
  if (preset?.fresh) {
    preset.furnish(fingerprint);
    giveUnlocks(preset.unlocks);
  }
  publishWorld(show(), fingerprint);

  const createHouse = async (regionId: string, houseName: string) => {
    const path = newHousePath(houseRegion(current, regionId), houseName, paths, folders);
    await ensureWritable(dir);
    const house = await dirAt(path, true);
    await house.getFileHandle(HOUSE_MARKER, { create: true });
    addFolder(path);
    houses.push(path);
    return path;
  };

  // Folders can't be renamed in place, so a move is a copy, then the old one deleted; nothing
  // is deleted unless the copy finished.
  const moveFolder = async (from: string, to: string) => {
    const copied = new Map<string, FileSystemFileHandle>();
    await copyDir(await dirAt(from), await dirAt(to, true), to, copied);
    await (await dirAt(parentOf(from))).removeEntry(baseName(from), { recursive: true });
    return copied;
  };

  return {
    world: show(),
    reload: reparse,
    readNote: async (id) => (await getFile(id)).text(),
    readBinary: (path) => getFile(path),
    writeNote: async (id, content) => {
      const handle = getHandle(id);
      await ensureWritable(handle);
      await writeFile(handle, content);
      const path = resolve(id);
      if (path) heads.set(path, content.slice(0, HEAD_BYTES));
    },
    addPicture: async (noteId, title, ext, data) => {
      const note = resolve(noteId);
      if (!note) throw new Error(`No such file in vault: ${noteId}`);
      const folder = parentOf(note);
      const path = newPicturePath(folder, title, ext, paths);
      await ensureWritable(dir);
      const target = await dirAt(folder);
      const handle = await target.getFileHandle(baseName(path), { create: true });
      try {
        await writeFile(handle, data);
      } catch (err) {
        await target.removeEntry(baseName(path)).catch(() => {});
        throw err;
      }
      files.set(path, handle);
      paths.push(path);
      resolve = makeLinkResolver(paths);
      return baseName(path);
    },
    createNote: async (folder, title) => {
      const path = newNotePath(folder, title, paths);
      await ensureWritable(dir);
      const target = await dirAt(folder);
      const handle = await target.getFileHandle(path.slice(path.lastIndexOf('/') + 1), { create: true });
      files.set(path, handle);
      paths.push(path);
      resolve = makeLinkResolver(paths);
      heads.set(path, '');
      const next = await reparse();
      return { world: next, note: findNote(next, path) };
    },
    createRoom: async (houseId, roomName) => {
      const path = newRoomPath(houseId, roomName, paths, folders);
      await ensureWritable(dir);
      await dirAt(path, true);
      folders.push(path);
      const next = await reparse();
      return { world: next, room: findRoom(next, path) };
    },
    createHouse: async (regionId, houseName) => {
      const houseId = await createHouse(regionId, houseName);
      return { world: await reparse(), houseId };
    },
    importHouse: async (regionId, houseName, picked) => {
      const houseId = await createHouse(regionId, houseName);
      const added = new Map<string, string>();
      const missed: string[] = [];
      for (const { path: rel, file } of picked) {
        const segs = rel.split('/').filter(Boolean);
        if (segs.length === 0 || segs.some((seg) => seg.startsWith('.'))) continue;
        if (file.size > MAX_IMPORT_BYTES) {
          missed.push(rel);
          continue;
        }
        const folder = [houseId, ...segs.slice(0, -1)].join('/');
        const path = `${folder}/${segs[segs.length - 1]}`;
        if (files.has(path)) continue;
        // One that can't be read (kept online only, moved since) mustn't stop the rest. It's read first,
        // so it doesn't leave an empty note behind.
        try {
          const data = new Blob([await file.arrayBuffer()]);
          const handle = await (await dirAt(folder, true)).getFileHandle(segs[segs.length - 1], { create: true });
          await writeFile(handle, data);
          files.set(path, handle);
          paths.push(path);
          addFolder(folder);
          if (isNotePath(path)) {
            const head = await data.slice(0, HEAD_BYTES).text();
            heads.set(path, head);
            added.set(path, head);
          }
        } catch {
          missed.push(rel);
        }
      }
      resolve = makeLinkResolver(paths);
      // Bringing notes in isn't writing them: they count as already paid for.
      notesAdded(added);
      return { world: await reparse(), houseId, missed };
    },
    // Only houses made in town: renaming a folder of the player's own would change it in
    // Obsidian too.
    canRenameHouse: (houseId) => houses.includes(houseId),
    renameHouse: async (houseId, houseName) => {
      if (!houses.includes(houseId)) throw new Error("This house is a folder of your own, so it can't be renamed here.");
      const to = renamedHousePath(houseId, houseName, paths, folders);
      if (to === houseId) return { world: show(), houseId };
      await ensureWritable(dir);
      // A name that only changes case would be the same folder on most computers: go by way
      // of a temporary one.
      const copied = to.toLowerCase() === houseId.toLowerCase()
        ? await moveFolder(houseId, `${to} (renaming)`).then(() => moveFolder(`${to} (renaming)`, to))
        : await moveFolder(houseId, to);
      const move = (p: string) => movedPath(p, houseId, to);
      for (const p of paths) {
        const next = move(p);
        if (next === p) continue;
        files.delete(p);
        const handle = copied.get(next);
        if (handle) files.set(next, handle);
        const head = heads.get(p);
        heads.delete(p);
        if (head !== undefined) heads.set(next, head);
      }
      paths.splice(0, paths.length, ...paths.map(move));
      folders.splice(0, folders.length, ...folders.map(move));
      houses.splice(0, houses.length, ...houses.map(move));
      resolve = makeLinkResolver(paths);
      notesMoved(houseId, to);
      return { world: await reparse(), houseId: to };
    },
    // A file can't be renamed in place: it's written under its new name, then the old one goes.
    renameNote: async (id, title) => {
      const from = resolve(id);
      const old = from ? files.get(from) : undefined;
      if (!from || !old) throw new Error(`No such file in vault: ${id}`);
      const to = renamedNotePath(from, title, paths);
      if (to === from) return { world: current, note: findNote(current, from) };
      await ensureWritable(dir);
      const target = await dirAt(parentOf(from));
      const blob = await old.getFile();
      const write = async (name: string) => {
        const handle = await target.getFileHandle(name, { create: true });
        await writeFile(handle, blob);
        return handle;
      };
      let handle: FileSystemFileHandle;
      if (to.toLowerCase() === from.toLowerCase()) {
        // Only the case changes: most computers would call that the same file.
        const temp = `${baseName(to)}.renaming`;
        await write(temp);
        await target.removeEntry(baseName(from));
        handle = await write(baseName(to));
        await target.removeEntry(temp);
      } else {
        handle = await write(baseName(to));
        await target.removeEntry(baseName(from));
      }
      files.delete(from);
      files.set(to, handle);
      paths.splice(paths.indexOf(from), 1, to);
      const head = heads.get(from);
      heads.delete(from);
      if (head !== undefined) heads.set(to, head);
      resolve = makeLinkResolver(paths);
      notesMoved(from, to);
      const next = await reparse();
      return { world: next, note: findNote(next, to) };
    },
  };
}

export async function openDemoVault(): Promise<VaultHandle | null> {
  // Own copy so edits made in the book stick for this session without touching the module constant.
  const files: Record<string, string> = { ...DEMO_FILES };
  const paths = Object.keys(files);
  // Photos added to notes, for as long as the town's open.
  const pictures = new Map<string, Blob>();
  const folders = foldersOf(paths);
  let resolve = makeLinkResolver(paths);
  const getPath = (link: string) => {
    const path = resolve(link);
    if (!path || files[path] === undefined) throw new Error(`No such file in vault: ${link}`);
    return path;
  };
  const getText = (link: string) => files[getPath(link)];

  const head = async (p: string) => getText(p).slice(0, HEAD_BYTES);
  const houses: string[] = [];
  let current = await parseVault(DEMO_VAULT_NAME, paths, head, folders, houses);
  const world = current;
  const reparse = async () => (current = await parseVault(DEMO_VAULT_NAME, paths, head, folders, houses));
  const addFolder = (path: string) => {
    const segs = path.split('/');
    for (let i = 1; i <= segs.length; i++) {
      const f = segs.slice(0, i).join('/');
      if (!folders.includes(f)) folders.push(f);
    }
  };
  const createHouse = (regionId: string, houseName: string) => {
    const path = newHousePath(houseRegion(current, regionId), houseName, paths, folders);
    addFolder(path);
    houses.push(path);
    return path;
  };
  const houseIds = world.regions.flatMap((r) => r.houses.map((h) => h.id));
  setOpenedOwnWorld(null);
  startAchievements(DEMO_VAULT_NAME, false);
  startWallet(DEMO_VAULT_NAME, false, new Map(paths.filter(isNotePath).map((p) => [p, files[p]])));
  publishWorld(world, vaultFingerprint(DEMO_VAULT_NAME, houseIds));

  return {
    world,
    readNote: async (id) => getText(id),
    readBinary: async (path) => pictures.get(resolve(path) ?? '') ?? new Blob([getText(path)], { type: 'text/markdown' }),
    addPicture: async (noteId, title, ext, data) => {
      const path = newPicturePath(parentOf(getPath(noteId)), title, ext, paths);
      pictures.set(path, data);
      paths.push(path);
      resolve = makeLinkResolver(paths);
      return baseName(path);
    },
    writeNote: async (id, content) => {
      files[getPath(id)] = content;
    },
    createNote: async (folder, title) => {
      const path = newNotePath(folder, title, paths);
      files[path] = '';
      paths.push(path);
      resolve = makeLinkResolver(paths);
      const next = await reparse();
      return { world: next, note: findNote(next, path) };
    },
    createRoom: async (houseId, name) => {
      const path = newRoomPath(houseId, name, paths, folders);
      folders.push(path);
      const next = await reparse();
      return { world: next, room: findRoom(next, path) };
    },
    createHouse: async (regionId, houseName) => {
      const houseId = createHouse(regionId, houseName);
      return { world: await reparse(), houseId };
    },
    // The tutorial's town lives in memory: it keeps the notes, and leaves pictures out.
    importHouse: async (regionId, houseName, picked) => {
      const houseId = createHouse(regionId, houseName);
      const added = new Map<string, string>();
      const missed: string[] = [];
      for (const { path: rel, file } of picked) {
        const segs = rel.split('/').filter(Boolean);
        const path = [houseId, ...segs].join('/');
        if (!isNotePath(path) || files[path] !== undefined || segs.some((seg) => seg.startsWith('.'))) continue;
        const text = await file.text().catch(() => null);
        if (text === null) {
          missed.push(rel);
          continue;
        }
        files[path] = text;
        paths.push(path);
        addFolder(path.slice(0, path.lastIndexOf('/')));
        added.set(path, files[path]);
      }
      resolve = makeLinkResolver(paths);
      notesAdded(added);
      return { world: await reparse(), houseId, missed };
    },
    canRenameHouse: (houseId) => houseId.split('/').length === 2 && folders.includes(houseId),
    renameHouse: async (houseId, houseName) => {
      const to = renamedHousePath(houseId, houseName, paths, folders);
      if (to === houseId) return { world: current, houseId };
      const move = (p: string) => movedPath(p, houseId, to);
      for (const p of paths) {
        if (move(p) === p) continue;
        const picture = pictures.get(p);
        if (picture) {
          pictures.delete(p);
          pictures.set(move(p), picture);
          continue;
        }
        files[move(p)] = files[p];
        delete files[p];
      }
      paths.splice(0, paths.length, ...paths.map(move));
      folders.splice(0, folders.length, ...folders.map(move));
      houses.splice(0, houses.length, ...houses.map(move));
      resolve = makeLinkResolver(paths);
      notesMoved(houseId, to);
      return { world: await reparse(), houseId: to };
    },
    renameNote: async (id, title) => {
      const from = getPath(id);
      const to = renamedNotePath(from, title, paths);
      if (to === from) return { world: current, note: findNote(current, from) };
      files[to] = files[from];
      delete files[from];
      paths.splice(paths.indexOf(from), 1, to);
      resolve = makeLinkResolver(paths);
      notesMoved(from, to);
      const next = await reparse();
      return { world: next, note: findNote(next, to) };
    },
  };
}

type VaultContextValue = {
  vault: VaultHandle | null;
  setVault: (v: VaultHandle | null) => void;
};

const VaultContext = createContext<VaultContextValue | null>(null);

export function VaultProvider({ children }: { children: ReactNode }) {
  const [vault, setVault] = useState<VaultHandle | null>(null);
  return createElement(VaultContext.Provider, { value: { vault, setVault } }, children);
}

export function useVault(): VaultContextValue {
  const ctx = useContext(VaultContext);
  if (!ctx) throw new Error('useVault must be used within VaultProvider');
  return ctx;
}
