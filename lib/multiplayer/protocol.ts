import type { Direction } from '@/game/gridMovement';
import type { Appearance, InteriorLayout, MaterialId, RoofColor, TownBiome, WallColor, WorldModel } from '@/lib/types';
import { TOWN_BIOMES } from '@/lib/biome';
import { parseTownEdits, type TownEdits } from '@/lib/townEdits';
import { HOUSE_VARIANTS, MATERIALS, ROOF_COLORS, WALL_COLORS } from '@/lib/houseCatalog';
import { BOARD_ID } from '@/lib/coinLedger';
import { CLOTH_COLORS, HAIR_COLORS, HAIR_STYLES } from '@/lib/characterCatalog';
import { SKINS, type SkinId } from '@/lib/rewards';

// Everything peers say to each other, inside the encryption. Every inbound message goes
// through parseAppMessage, because other players' clients are not ours.

export type ShareMode = 'notes' | 'town';
export type SceneId = 'overworld' | `house:${string}`;

export type Presence = {
  name: string;
  scene: SceneId | null; // null while still on the title screen
  gx: number;
  gy: number;
  facing: Direction;
};

export type WorldPayload = {
  world: WorldModel;
  layouts: Record<string, InteriorLayout>;
  share: ShareMode;
  // The host's village edits (lib/townEdits.ts), so guests walk the same town.
  town?: TownEdits;
  // The season or land the host's town is dressed as.
  biome?: TownBiome;
};

export type NoteRequest = { reqId: string; path: string; kind: 'text' | 'binary' };

export type NoteResponse =
  | { t: 'note-res'; reqId: string; ok: true; text?: string; b64?: string; mime?: string }
  | { t: 'note-res'; reqId: string; ok: false; error: string };

// What a host lets one visitor do (lib/multiplayer/visitors.ts). The host checks every request
// against these; a visitor's own copy only decides what its screen offers.
export type Perms = {
  read: boolean; // open notes and read them
  write: boolean; // edit notes and add new ones
  build: boolean; // change the town, its houses and rooms, paying with their own coins
  hostCoins: boolean; // what they buy while building comes out of the host's purse instead
};
export const NO_PERMS: Perms = { read: false, write: false, build: false, hostCoins: false };

// A purse as a visitor spending the host's coins sees it.
export type PurseView = { balance: number; inventory: Record<string, number>; unlocks: string[] };

// Things a visitor asks the host to do. Each is answered with a `res` carrying the same reqId.
export type HostOp =
  | { op: 'note-write'; path: string; text: string }
  | { op: 'note-create'; folder: string; title: string }
  | { op: 'layout'; roomId: string; layout: InteriorLayout }
  | { op: 'exterior'; houseId: string; variant: number; material: MaterialId; wallColor: WallColor; roofColor: RoofColor; at?: [number, number] }
  | { op: 'town'; town: TownEdits }
  | { op: 'buy'; item: string }
  | { op: 'spend'; amount: number }
  | { op: 'unlock'; ids: string[] };

export type HostResult = { ok: true; noteId?: string } | { ok: false; error: string };

// A player's place on another's leaderboard (lib/coinLedger.ts). Absent from an older game.
export type Standing = { id: string; total: number };

// What a player has on, for the fight. Absent from an older game.
export type BattleLook = Appearance & { skin: SkinId | null };
export type BattlePlayer = { id: string; name: string; look?: BattleLook };
export type BattleScore = { id: string; name: string; score: number; right: number; gain: number };
// A quiz battle (lib/multiplayer/battle.ts). Whoever starts it is its quizmaster: they hold the answers, ask
// each question, and keep the score. The others only ever say which choice they picked.
export type BattleMessage =
  | { k: 'invite'; id: string; title: string; count: number }
  | { k: 'join'; id: string; look?: BattleLook }
  | { k: 'leave'; id: string }
  | { k: 'lobby'; id: string; players: BattlePlayer[] }
  | { k: 'ask'; id: string; n: number; of: number; seconds: number; prompt: string; options: string[]; double?: true }
  | { k: 'pick'; id: string; n: number; choice: number; ms: number }
  | { k: 'picked'; id: string; n: number; who: string[] }
  | { k: 'reveal'; id: string; n: number; answer: number; scores: BattleScore[] }
  | { k: 'end'; id: string; scores: BattleScore[] }
  | { k: 'cancel'; id: string };

export type AppMessage =
  | ({ t: 'battle' } & BattleMessage)
  // A visitor introduces itself to the host: who it is, and what's in its own purse.
  | { t: 'hello'; playerId: string; name: string; coins: number | null; board?: Standing }
  | ({ t: 'world' } & WorldPayload)
  | ({ t: 'presence' } & Presence)
  | { t: 'chat'; text: string }
  | ({ t: 'note-req' } & NoteRequest)
  | NoteResponse
  // The host tells a visitor what it may do here, and shows it the host's purse if it may spend from it.
  | { t: 'you'; perms: Perms; hostName: string; purse: PurseView | null; board?: Standing }
  // The host sends a visitor away.
  | { t: 'bye'; reason: 'blocked' | 'sent-home' }
  | ({ t: 'req'; reqId: string } & HostOp)
  | ({ t: 'res'; reqId: string } & HostResult)
  // A visitor's own purse and what it has spent here since it last said, for the host's records.
  | { t: 'status'; coins: number | null; spent: number; board?: Standing };

export const MAX_CHAT = 500;
export const MAX_NAME = 24;
const FACINGS = ['down', 'right', 'up', 'left'];

export function cleanName(name: string): string {
  // Characters nobody sees, some of which turn the text around them backwards, aren't part of a name.
  return name.replace(/[\u0000-\u001f\u007f\u200b\u200e\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME) || 'Guest';
}

const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const coins = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : null);
const board = (v: any): { board?: Standing } => (typeof v?.id === 'string' && BOARD_ID.test(v.id) && coins(v.total) !== null ? { board: { id: v.id, total: coins(v.total)! } } : {});
const PLAYER_ID = /^[A-Za-z0-9_-]{22}$/;
export const MAX_NOTE_BYTES = 4 * 1024 * 1024;

function parsePerms(p: unknown): Perms | null {
  if (!p || typeof p !== 'object') return null;
  const q = p as Record<string, unknown>;
  return { read: q.read === true, write: q.write === true, build: q.build === true, hostCoins: q.hostCoins === true };
}

function parsePurse(p: unknown): PurseView | null {
  if (!p || typeof p !== 'object') return null;
  const q = p as Record<string, unknown>;
  if (typeof q.balance !== 'number' || !q.inventory || typeof q.inventory !== 'object' || !Array.isArray(q.unlocks)) return null;
  const inventory: Record<string, number> = {};
  for (const [k, v] of Object.entries(q.inventory)) if (typeof v === 'number' && v > 0) inventory[k] = Math.floor(v);
  return { balance: Math.max(0, Math.floor(q.balance)), inventory, unlocks: q.unlocks.filter((u): u is string => typeof u === 'string') };
}

function parseOp(m: Record<string, any>): HostOp | null {
  switch (m.op) {
    case 'note-write':
      return typeof m.path === 'string' && typeof m.text === 'string' ? { op: 'note-write', path: m.path, text: m.text } : null;
    case 'note-create':
      return typeof m.folder === 'string' && typeof m.title === 'string' ? { op: 'note-create', folder: m.folder, title: m.title } : null;
    case 'layout': {
      const l = m.layout;
      const ok =
        typeof m.roomId === 'string' && l && typeof l === 'object' &&
        Number.isInteger(l.floorFrame) && Number.isInteger(l.wallTriple) &&
        ['small', 'medium', 'large'].includes(l.roomSize) &&
        l.shelf && Number.isInteger(l.shelf.gx) && Number.isInteger(l.shelf.gy) &&
        (l.shelf.item === undefined || typeof l.shelf.item === 'string') &&
        Array.isArray(l.placements) && l.placements.length <= 400 &&
        l.placements.every(
          (p: any) => p && typeof p.item === 'string' && Number.isInteger(p.gx) && Number.isInteger(p.gy) && [0, 90, 180, 270].includes(p.rotation),
        );
      return ok ? { op: 'layout', roomId: m.roomId, layout: l } : null;
    }
    case 'exterior':
      return typeof m.houseId === 'string' && (HOUSE_VARIANTS as readonly number[]).includes(m.variant) &&
        (MATERIALS as readonly string[]).includes(m.material) && (WALL_COLORS as readonly string[]).includes(m.wallColor) &&
        (ROOF_COLORS as readonly string[]).includes(m.roofColor)
        ? {
            op: 'exterior', houseId: m.houseId, variant: m.variant, material: m.material, wallColor: m.wallColor, roofColor: m.roofColor,
            // Where it stands now, when its new shape had to shift to fit.
            ...(Array.isArray(m.at) && m.at.length === 2 && m.at.every((n: unknown) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < 1000) ? { at: [m.at[0], m.at[1]] as [number, number] } : {}),
          }
        : null;
    case 'town':
      return m.town && typeof m.town === 'object' ? { op: 'town', town: parseTownEdits(m.town) } : null;
    case 'buy':
      return typeof m.item === 'string' ? { op: 'buy', item: m.item } : null;
    case 'spend':
      return Number.isInteger(m.amount) && m.amount > 0 && m.amount <= 100_000 ? { op: 'spend', amount: m.amount } : null;
    case 'unlock':
      return Array.isArray(m.ids) && m.ids.length <= 20 && m.ids.every((i: unknown) => typeof i === 'string') ? { op: 'unlock', ids: m.ids } : null;
    default:
      return null;
  }
}

const MAX_PLAYERS = 16;
const whole = (v: unknown, max: number): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
const short = (v: unknown, max: number): v is string => typeof v === 'string' && v.length <= max;

function parsePlayers(v: unknown): BattlePlayer[] | null {
  if (!Array.isArray(v) || v.length > MAX_PLAYERS || !v.every((p) => p && short(p.id, 40) && typeof p.name === 'string')) return null;
  return v.map((p) => ({ id: p.id, name: cleanName(p.name), ...parseLook(p.look) }));
}

function parseScores(v: unknown): BattleScore[] | null {
  const players = parsePlayers(v);
  if (!players || !(v as any[]).every((p) => whole(p.score, 1e6) && whole(p.right, 100) && whole(p.gain, 1000))) return null;
  return players.map((p, i) => ({ ...p, score: (v as any[])[i].score, right: (v as any[])[i].right, gain: (v as any[])[i].gain }));
}

function parseLook(l: any): { look?: BattleLook } {
  if (!l || !HAIR_STYLES.includes(l.hairStyle) || !HAIR_COLORS.includes(l.hairColor) || ![l.shirtColor, l.pantsColor, l.shoesColor].every((c) => CLOTH_COLORS.includes(c))) return {};
  const { hairStyle, hairColor, shirtColor, pantsColor, shoesColor } = l;
  return { look: { hairStyle, hairColor, shirtColor, pantsColor, shoesColor, skin: SKINS.find((s) => s.id === l.skin)?.id ?? null } };
}

function parseBattle(m: Record<string, any>): BattleMessage | null {
  if (!short(m.id, 40) || !m.id) return null;
  const { id, n } = m;
  switch (m.k) {
    case 'invite':
      return short(m.title, 200) && whole(m.count, 50) ? { k: 'invite', id, title: m.title, count: m.count } : null;
    case 'join':
      return { k: 'join', id, ...parseLook(m.look) };
    case 'leave':
    case 'cancel':
      return { k: m.k, id };
    case 'lobby': {
      const players = parsePlayers(m.players);
      return players && { k: 'lobby', id, players };
    }
    case 'ask':
      return whole(n, 50) && whole(m.of, 50) && whole(m.seconds, 120) && m.seconds > 0 && short(m.prompt, 1000) &&
        Array.isArray(m.options) && m.options.length >= 2 && m.options.length <= 6 && m.options.every((o: unknown) => short(o, 1000))
        ? { k: 'ask', id, n, of: m.of, seconds: m.seconds, prompt: m.prompt, options: m.options, ...(m.double === true ? { double: true as const } : {}) }
        : null;
    case 'pick':
      return whole(n, 50) && whole(m.choice, 5) && whole(m.ms, 600_000) ? { k: 'pick', id, n, choice: m.choice, ms: m.ms } : null;
    case 'picked':
      return whole(n, 50) && Array.isArray(m.who) && m.who.length <= MAX_PLAYERS && m.who.every((w: unknown) => short(w, 40)) ? { k: 'picked', id, n, who: m.who } : null;
    case 'reveal': {
      const scores = parseScores(m.scores);
      return scores && whole(n, 50) && whole(m.answer, 5) ? { k: 'reveal', id, n, answer: m.answer, scores } : null;
    }
    case 'end': {
      const scores = parseScores(m.scores);
      return scores && { k: 'end', id, scores };
    }
    default:
      return null;
  }
}

export function parseAppMessage(raw: string): AppMessage | null {
  let m: Record<string, any>;
  try {
    m = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!m || typeof m !== 'object') return null;

  switch (m.t) {
    case 'hello':
      if (typeof m.playerId !== 'string' || !PLAYER_ID.test(m.playerId)) return null;
      return { t: 'hello', playerId: m.playerId, name: cleanName(str(m.name) ?? ''), coins: coins(m.coins), ...board(m.board) };
    case 'you': {
      const perms = parsePerms(m.perms);
      if (!perms) return null;
      return { t: 'you', perms, hostName: cleanName(str(m.hostName) ?? ''), purse: parsePurse(m.purse), ...board(m.board) };
    }
    case 'bye':
      return { t: 'bye', reason: m.reason === 'blocked' ? 'blocked' : 'sent-home' };
    case 'req': {
      const op = typeof m.reqId === 'string' ? parseOp(m) : null;
      return op ? { t: 'req', reqId: m.reqId, ...op } : null;
    }
    case 'res':
      if (typeof m.reqId !== 'string') return null;
      if (m.ok === true) return { t: 'res', reqId: m.reqId, ok: true, ...(typeof m.noteId === 'string' ? { noteId: m.noteId } : {}) };
      return { t: 'res', reqId: m.reqId, ok: false, error: str(m.error) ?? 'The host said no.' };
    case 'status':
      return { t: 'status', coins: coins(m.coins), spent: coins(m.spent) ?? 0, ...board(m.board) };
    case 'world':
      if (!m.world || !Array.isArray(m.world.regions) || !m.layouts || typeof m.layouts !== 'object') return null;
      return {
        t: 'world',
        world: m.world,
        layouts: m.layouts,
        share: m.share === 'town' ? 'town' : 'notes',
        ...(m.town !== undefined ? { town: parseTownEdits(m.town) } : {}),
        ...((TOWN_BIOMES as readonly unknown[]).includes(m.biome) ? { biome: m.biome } : {}),
      };
    case 'presence': {
      const sceneOk = m.scene === null || m.scene === 'overworld' || (typeof m.scene === 'string' && m.scene.startsWith('house:'));
      if (typeof m.name !== 'string' || !sceneOk || !Number.isInteger(m.gx) || !Number.isInteger(m.gy) || !FACINGS.includes(m.facing)) {
        return null;
      }
      return { t: 'presence', name: cleanName(m.name), scene: m.scene, gx: m.gx, gy: m.gy, facing: m.facing };
    }
    case 'battle': {
      const b = parseBattle(m);
      return b && { t: 'battle', ...b };
    }
    case 'chat': {
      const text = typeof m.text === 'string' ? m.text.trim().slice(0, MAX_CHAT) : '';
      return text ? { t: 'chat', text } : null;
    }
    case 'note-req':
      if (typeof m.reqId !== 'string' || typeof m.path !== 'string' || (m.kind !== 'text' && m.kind !== 'binary')) return null;
      return { t: 'note-req', reqId: m.reqId, path: m.path, kind: m.kind };
    case 'note-res':
      if (typeof m.reqId !== 'string') return null;
      if (m.ok === true) return { t: 'note-res', reqId: m.reqId, ok: true, text: str(m.text), b64: str(m.b64), mime: str(m.mime) };
      return { t: 'note-res', reqId: m.reqId, ok: false, error: str(m.error) ?? 'Request failed.' };
    default:
      return null;
  }
}
