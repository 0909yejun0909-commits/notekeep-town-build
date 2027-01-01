import { plainMath } from '@/lib/noteMath';
import type { House, NoteRef, Region, Room, WorldModel } from '@/lib/types';
import { BIOMES, FOOTPRINT, FURNITURE, hash } from '@/lib/types';
import {
  HOUSE_FOOTPRINT,
  REGION_MARGIN,
  HOUSE_GAP,
  DEFAULT_MATERIAL,
  DEFAULT_WALL_COLOR,
  ROOF_COLORS,
  STARTER_HOUSE_VARIANT,
} from '@/lib/houseCatalog';
import { foldersOf } from '@/lib/vault/paths';

export const ROOT_ID = '.';
const MAIN = 'Main';
const ROOM_CLEAR_ROWS = 3;
const NOTE_EXT = /\.md$/i;
const SKIP_NOTE = /\.excalidraw\.md$/i;

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

function baseName(path: string) {
  return path.slice(path.lastIndexOf('/') + 1);
}

function titleOf(path: string) {
  return baseName(path).replace(NOTE_EXT, '');
}

// Locale-independent so the same vault builds the same town on every machine.
function comparePaths(a: string, b: string) {
  const al = a.toLowerCase(), bl = b.toLowerCase();
  if (al !== bl) return al < bl ? -1 : 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

// The hidden file a house made in town carries, so its folder is a house while still empty.
export const HOUSE_MARKER = '.notekeep-house';

// A house of sources comes after the ones it's for.
export const REFERENCES = 'References';

export function isNotePath(path: string): boolean {
  if (!NOTE_EXT.test(path) || SKIP_NOTE.test(path)) return false;
  return !path.split('/').some((seg) => seg.startsWith('.'));
}

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
};

export function plainPreview(md: string): string {
  let s = md.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  s = s.replace(/\\([\\`*_{}[\]()#+\-.!|>~=$%])/g, (_m, c: string) => `\uE000${String.fromCharCode(0xe100 + c.charCodeAt(0))}`);
  s = s.replace(/^---\n[\s\S]*?\n(---|\.\.\.)\n?/, '');
  s = s.replace(/%%[\s\S]*?(%%|$)/g, ' ');
  s = s.replace(/<!--[\s\S]*?(-->|$)/g, ' ');
  s = s.replace(/^(```|~~~)[^\n]*\n[\s\S]*?(^\1[^\n]*$|$(?![\s\S]))/gm, ' ');
  s = s.replace(/\$\$[\s\S]*?\$\$/g, ' ');
  s = s.replace(/(^|[^\\$])\$(?!\s)[^$\n]*?[^\s\\$]\$(?!\d)/g, '$1 ');
  s = s.replace(/!\[\[[^\]]*\]\]/g, ' ');
  s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  s = s.replace(/\[\[([^\]|#]*)(#[^\]|]*)?(\|([^\]]*))?\]\]/g, (_m, target: string, _h, _p, alias?: string) =>
    (alias ?? target).trim() || target.trim());
  s = s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  s = s.replace(/\[\^[^\]]*\]:?/g, '');
  s = s.replace(/<[^>\n]+>/g, ' ');
  s = s.replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (m) => ENTITIES[m] ?? ' ');
  s = s.replace(/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/gm, ' ');
  s = s.replace(/^\s{0,3}>\s*\[![\w-]+\][+-]?\s*/gm, '');
  s = s.replace(/^\s{0,3}(#{1,6}\s+|>\s?|[-*+]\s+(\[[ xX/-]\]\s*)?|\d+[.)]\s+|[-*_]{3,}\s*$)/gm, '');
  s = s.replace(/\s\^[\w-]+$/gm, '');
  s = s.replace(/==([^=\n]+)==/g, '$1');
  s = s.replace(/[|]/g, ' ');
  s = s.replace(/(\*{1,3}|_{1,3}|~~|`{1,3})(?=\S)([^*_~`\n]*?)(?<=\S)\1/g, '$2');
  s = s.replace(/[*_~`]+/g, '');
  s = s.replace(/\uE000([\uE100-\uE1FF])/g, (_m, c: string) => String.fromCharCode(c.charCodeAt(0) - 0xe100));
  s = s.replace(/\s+/g, ' ').trim();
  return s.slice(0, 200).replace(/\uFFFD+$/, '').trimEnd();
}

// Layout contract shared with Track C:
//   roomSize(room) = [cols, rows] of the whole room. Column 0, column cols-1,
//   row 0 and row rows-1 are the wall ring; the exit door sits on row rows-1 and
//   doors to sibling rooms sit on row 0.
//   note.gx/gy = 0-indexed top-left of the piece's FOOTPRINT. Furniture never
//   touches the ring, never uses row 1 (so row-0 doors stay reachable), and the
//   two floor rows above the exit door are always clear.
const ROOM_LEFT = 1;
const ROOM_TOP = 2;

function layoutRoom(notes: NoteRef[]): { cols: number; rows: number; pos: [number, number][] } {
  let area = 0;
  for (const n of notes) {
    const [w, h] = FOOTPRINT[n.furniture];
    area += (w + 1) * (h + 1);
  }
  const inner = clamp(Math.ceil(Math.sqrt(area * 1.6)), 8, 22);
  const cols = inner + 2;
  const pos: [number, number][] = [];
  let x = ROOM_LEFT, y = ROOM_TOP, rowH = 0;
  for (const n of notes) {
    const [w, h] = FOOTPRINT[n.furniture];
    if (x + w > cols - 1 && x > ROOM_LEFT) {
      x = ROOM_LEFT;
      y += rowH + 1;
      rowH = 0;
    }
    pos.push([x, y]);
    x += w + 1;
    rowH = Math.max(rowH, h);
  }
  const rows = Math.max(8, y + rowH + ROOM_CLEAR_ROWS);
  return { cols, rows, pos };
}

export function roomSize(room: Room): [number, number] {
  const l = layoutRoom(room.notes);
  let cols = l.cols, rows = l.rows;
  for (const n of room.notes) {
    const [w, h] = FOOTPRINT[n.furniture];
    cols = Math.max(cols, n.gx + w + 1);
    rows = Math.max(rows, n.gy + h + ROOM_CLEAR_ROWS);
  }
  return [cols, rows];
}

// Layout contract shared with Track B:
//   regionSize(region) = [cols, rows] of the region in tiles.
//   house.gx/gy = 0-indexed top-left of the house sprite (HOUSE_FOOTPRINT[variant]).
//   Houses are separated by HOUSE_GAP walkable tiles and REGION_MARGIN tiles from the edge.
function layoutRegion(houses: House[]): { cols: number; rows: number; pos: [number, number][] } {
  let area = 0;
  for (const h of houses) {
    const [w, hh] = HOUSE_FOOTPRINT[h.variant];
    area += (w + HOUSE_GAP) * (hh + HOUSE_GAP);
  }
  const cols = clamp(Math.ceil(Math.sqrt(area * 1.5)) + REGION_MARGIN * 2, 24, 64);
  const pos: [number, number][] = [];
  let x = REGION_MARGIN, y = REGION_MARGIN, rowH = 0;
  for (const h of houses) {
    const [w, hh] = HOUSE_FOOTPRINT[h.variant];
    if (x + w > cols - REGION_MARGIN && x > REGION_MARGIN) {
      x = REGION_MARGIN;
      y += rowH + HOUSE_GAP;
      rowH = 0;
    }
    pos.push([x, y]);
    x += w + HOUSE_GAP;
    rowH = Math.max(rowH, hh);
  }
  const rows = Math.max(16, y + rowH + REGION_MARGIN + 1);
  return { cols, rows, pos };
}

export function regionSize(region: Region): [number, number] {
  const l = layoutRegion(region.houses);
  let cols = l.cols, rows = l.rows;
  for (const h of region.houses) {
    const [w, hh] = HOUSE_FOOTPRINT[h.variant];
    cols = Math.max(cols, h.gx + w + REGION_MARGIN);
    rows = Math.max(rows, h.gy + hh + REGION_MARGIN + 1);
  }
  return [cols, rows];
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return out;
}

// Obsidian-style link resolution: exact vault path first, then by file name
// (with or without .md), preferring the candidate whose path ends with the link
// and, among ties, the shortest path — the same rule Obsidian uses.
export type LinkResolver = (link: string) => string | null;

export function makeLinkResolver(paths: string[]): LinkResolver {
  const exact = new Set(paths);
  const byBase = new Map<string, string[]>();
  const byStem = new Map<string, string[]>();
  const push = (m: Map<string, string[]>, k: string, p: string) => {
    const arr = m.get(k);
    if (arr) arr.push(p); else m.set(k, [p]);
  };
  for (const p of paths) {
    const base = baseName(p).toLowerCase();
    push(byBase, base, p);
    if (NOTE_EXT.test(base)) push(byStem, base.replace(NOTE_EXT, ''), p);
  }
  const shortest = (arr: string[]) =>
    arr.slice().sort((a, b) => a.length - b.length || comparePaths(a, b))[0];

  const find = (raw: string): string | null => {
    const target = raw.replace(/\\/g, '/').replace(/^\.?\//, '').replace(/\/+$/, '');
    if (!target) return null;
    if (exact.has(target)) return target;
    if (exact.has(`${target}.md`)) return `${target}.md`;
    const lower = target.toLowerCase();
    const base = lower.slice(lower.lastIndexOf('/') + 1);
    const cands = byBase.get(base) ?? byStem.get(base) ?? [];
    if (cands.length === 0) return null;
    const suffix = cands.filter((p) => {
      const pl = p.toLowerCase();
      return pl === lower || pl.endsWith(`/${lower}`) || pl === `${lower}.md` || pl.endsWith(`/${lower}.md`);
    });
    return shortest(suffix.length ? suffix : cands);
  };

  return (link) => {
    // A file's own name comes first: "C#.md" and "50%20off.md" are names too, and reading them as links
    // found another note, or none.
    if (exact.has(link)) return link;
    const name = link.split('|')[0].trim();
    const whole = /[#%]/.test(name) ? find(name) : null;
    if (whole) return whole;
    let target = name.split('#')[0].trim();
    try { target = decodeURIComponent(target); } catch { /* keep raw */ }
    return find(target);
  };
}

// Folder → world mapping:
//   depth 1 folder -> Region, depth 2 -> House, depth 3+ -> Room (deeper flattens),
//   loose .md at depth 2 -> room "Main"; loose .md above that -> house/region "Main".
//   Every house's rooms[0] is its entrance (id === house.id, "Main", the house folder's
//   loose notes, possibly none). A depth-3 folder with no files at all is an empty room;
//   one holding only non-notes (attachments) is not. Empty folders never make a house.
export async function parseVault(
  name: string,
  paths: string[],
  readHead: (path: string) => Promise<string>,
  folders: string[] = [],
  houses: string[] = [],
): Promise<WorldModel> {
  const notePaths = paths.filter(isNotePath).sort(comparePaths);
  const heads = await mapLimit(notePaths, 16, async (p) => {
    try { return await readHead(p); } catch { return ''; }
  });

  type RoomAcc = { id: string; name: string; notes: NoteRef[] };
  type HouseAcc = { id: string; name: string; rooms: Map<string, RoomAcc> };
  type RegionAcc = { id: string; name: string; houses: Map<string, HouseAcc> };
  const regions = new Map<string, RegionAcc>();

  notePaths.forEach((path, i) => {
    const segs = path.split('/');
    const regionId = segs.length >= 2 ? segs[0] : ROOT_ID;
    const regionName = segs.length >= 2 ? segs[0] : name;
    const houseId = segs.length >= 3 ? segs.slice(0, 2).join('/') : regionId;
    const houseName = segs.length >= 3 ? segs[1] : MAIN;
    const roomId = segs.length >= 4 ? segs.slice(0, 3).join('/') : houseId;
    const roomName = segs.length >= 4 ? segs[2] : MAIN;

    let region = regions.get(regionId);
    if (!region) regions.set(regionId, (region = { id: regionId, name: regionName, houses: new Map() }));
    let house = region.houses.get(houseId);
    if (!house) region.houses.set(houseId, (house = { id: houseId, name: houseName, rooms: new Map() }));
    let room = house.rooms.get(roomId);
    if (!room) house.rooms.set(roomId, (room = { id: roomId, name: roomName, notes: [] }));

    room.notes.push({
      id: path,
      title: titleOf(path),
      furniture: FURNITURE[hash(path) % FURNITURE.length],
      gx: 0, gy: 0,
      preview: plainPreview(plainMath(heads[i])),
    });
  });

  const withFiles = new Set(foldersOf(paths));
  // A house added in town (`houses`, marked with HOUSE_MARKER) is a house before it has any
  // notes, so it can be walked into and written in. Other empty folders stay out of town.
  for (const folder of [...houses].sort(comparePaths)) {
    const segs = folder.split('/');
    if (segs.length !== 2 || segs.some((s) => s.startsWith('.'))) continue;
    let region = regions.get(segs[0]);
    if (!region) regions.set(segs[0], (region = { id: segs[0], name: segs[0], houses: new Map() }));
    if (!region.houses.has(folder)) region.houses.set(folder, { id: folder, name: segs[1], rooms: new Map() });
  }
  for (const folder of folders) {
    const segs = folder.split('/');
    if (segs.length !== 3 || withFiles.has(folder) || segs.some((s) => s.startsWith('.'))) continue;
    const house = regions.get(segs[0])?.houses.get(`${segs[0]}/${segs[1]}`);
    if (house && !house.rooms.has(folder)) house.rooms.set(folder, { id: folder, name: segs[2], notes: [] });
  }

  const world: WorldModel = { name, regions: [] };
  for (const r of regions.values()) {
    const houses: House[] = [];
    const inOrder = [...r.houses.values()].sort((a, b) => Number(a.name === REFERENCES) - Number(b.name === REFERENCES));
    for (const h of inOrder) {
      const entrance = h.rooms.get(h.id) ?? { id: h.id, name: MAIN, notes: [] };
      const others = [...h.rooms.values()].filter((rm) => rm.id !== h.id).sort((a, b) => comparePaths(a.id, b.id));
      const rooms: Room[] = [entrance, ...others];
      for (const room of rooms) {
        const { pos } = layoutRoom(room.notes);
        room.notes.forEach((n, i) => { n.gx = pos[i][0]; n.gy = pos[i][1]; });
      }
      // Every house starts as the plain wood cottage; the other shapes and materials are
      // upgrades bought with coins. Only the roof colour varies, so houses tell apart.
      const variant = STARTER_HOUSE_VARIANT;
      houses.push({
        id: h.id, name: h.name, gx: 0, gy: 0, variant,
        material: DEFAULT_MATERIAL[variant],
        wallColor: DEFAULT_WALL_COLOR[variant],
        roofColor: ROOF_COLORS[hash(h.name) % ROOF_COLORS.length],
        rooms,
      });
    }
    const { pos } = layoutRegion(houses);
    houses.forEach((h, i) => { h.gx = pos[i][0]; h.gy = pos[i][1]; });
    world.regions.push({ id: r.id, name: r.name, biome: BIOMES[hash(r.name) % BIOMES.length], houses });
  }
  return world;
}
