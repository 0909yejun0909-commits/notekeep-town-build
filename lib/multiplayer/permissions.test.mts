import { after, afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createRelay } from '../../relay/server.mts';
import type { VaultHandle, WorldModel } from '@/lib/types';
import type { AppMessage, HostOp } from './protocol.ts';
import type { Room as RoomType } from './room.ts';

// The owner's game against a visitor's client that asks for whatever it likes, whatever its
// own screen offers.
const registry = new Map<string, unknown>([['vaultFingerprint', 'fp']]);
const store = new Map<string, string>();
Object.assign(globalThis, {
  window: globalThis,
  localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
  __game: { registry: { set: (k: string, v: unknown) => registry.set(k, v), get: (k: string) => registry.get(k), remove: (k: string) => registry.delete(k) } },
});

const relay = await createRelay({ port: 0 });
const url = `ws://127.0.0.1:${relay.port}`;
process.env.NEXT_PUBLIC_RELAY_URL = url;
const { closeWorld, folderInTown, mergeTown, openWorld, sendHome, showWorldCode } = await import('./host.ts');
const { deriveRoom } = await import('./worldCode.ts');
const { Room } = await import('./room.ts');
const { emptyTownEdits, loadTownEdits } = await import('@/lib/townEdits');
const { getExteriorOverride } = await import('@/lib/exteriorStore');
const { forgetVisitor, setVisitorBlocked, setVisitorPerm, visitor } = await import('./visitors.ts');

const world: WorldModel = {
  name: 'V',
  regions: [{ id: 'Study', name: 'Study', biome: 'meadow', houses: [{
    id: 'Study/Bio', name: 'Bio', gx: 0, gy: 0, variant: 0, material: 'wood', wallColor: 'base', roofColor: 'red',
    rooms: [{ id: 'r', name: 'Main', notes: [{ id: 'Study/Bio/cells.md', title: 'cells', furniture: 'desk', gx: 0, gy: 0, preview: 'secret' }] }],
  }] }],
};
const files: Record<string, string> = {};
const vault: VaultHandle = {
  world,
  readNote: async (id: string) => files[id],
  readBinary: async () => new Blob([]),
  writeNote: async (id: string, text: string) => void (files[id] = text),
  createNote: async (folder: string, title: string) => ({ world, note: { id: `${folder}/${title}.md`, title, furniture: 'desk', gx: 0, gy: 0, preview: '' } }),
} as unknown as VaultHandle;

const ID = 'A'.repeat(22);
type Got<T extends AppMessage['t']> = Extract<AppMessage, { t: T }>;
const rooms: RoomType[] = [];

async function visit(playerId = ID) {
  files['Study/Bio/cells.md'] = 'original';
  await openWorld(vault, () => {});
  const { roomId, key } = await deriveRoom(showWorldCode()!);
  const room = await Room.join(url, roomId, key);
  rooms.push(room);
  const inbox: AppMessage[] = [];
  const waiting: { t: string; ok: (m: any) => void }[] = [];
  room.on((e) => {
    if (e.kind !== 'message') return;
    const i = waiting.findIndex((w) => w.t === e.msg.t);
    if (i >= 0) waiting.splice(i, 1)[0].ok(e.msg);
    else inbox.push(e.msg);
  });
  const next = <T extends AppMessage['t']>(t: T): Promise<Got<T>> => {
    const i = inbox.findIndex((m) => m.t === t);
    if (i >= 0) return Promise.resolve(inbox.splice(i, 1)[0] as Got<T>);
    return new Promise((ok) => waiting.push({ t, ok }));
  };
  const say = (msg: AppMessage) => room.send(room.hostId, msg);
  let n = 0;
  const ask = async (op: HostOp) => {
    await say({ t: 'req', reqId: `q${n++}`, ...op } as AppMessage);
    return next('res');
  };
  return { room, next, say, ask, hello: () => say({ t: 'hello', playerId, name: 'Bo', coins: 5 }) };
}

afterEach(() => {
  closeWorld();
  rooms.splice(0).forEach((r) => r.close());
  forgetVisitor(ID);
});
after(() => relay.close());

const HOUSE: HostOp = { op: 'exterior', houseId: 'Study/Bio', variant: 0, material: 'wood', wallColor: 'green', roofColor: 'blue' };

test('a new visitor may only read, whatever their client asks for', async () => {
  const v = await visit();
  await v.hello();
  assert.deepEqual((await v.next('you')).perms, { read: true, write: false, build: false, hostCoins: false });
  const asks: HostOp[] = [
    { op: 'note-write', path: 'Study/Bio/cells.md', text: 'mine now' },
    { op: 'note-create', folder: 'Study/Bio', title: 'x' },
    HOUSE,
    { op: 'town', town: { ...emptyTownEdits(), plots: ['1,0'] } },
    { op: 'spend', amount: 1 },
  ];
  for (const op of asks) assert.equal((await v.ask(op)).ok, false, op.op);
  assert.equal(files['Study/Bio/cells.md'], 'original');
  assert.equal(getExteriorOverride('fp', 'Study/Bio') ?? null, null);
  assert.deepEqual(loadTownEdits('fp').plots, []);
});

test('each permission allows its own thing and no more, from the moment it is given', async () => {
  const v = await visit();
  await v.hello();
  await v.next('you');
  setVisitorPerm(ID, 'write', true);
  assert.equal((await v.next('you')).perms.write, true);
  assert.equal((await v.ask({ op: 'note-write', path: 'Study/Bio/cells.md', text: 'edited' })).ok, true);
  assert.equal(files['Study/Bio/cells.md'], 'edited');
  assert.equal((await v.ask({ op: 'note-write', path: '../outside.md', text: 'x' })).ok, false);
  assert.equal((await v.ask({ op: 'note-create', folder: 'Study/.obsidian', title: 'x' })).ok, false);
  assert.equal((await v.ask(HOUSE)).ok, false);
  setVisitorPerm(ID, 'build', true);
  assert.equal((await v.ask(HOUSE)).ok, true);
  assert.equal(getExteriorOverride('fp', 'Study/Bio')?.wallColor, 'green');
  assert.equal((await v.ask({ op: 'spend', amount: 1 })).ok, false, "the owner's coins are their own permission");
  setVisitorPerm(ID, 'write', false);
  assert.equal((await v.ask({ op: 'note-write', path: 'Study/Bio/cells.md', text: 'again' })).ok, false);
  assert.equal(visitor(ID)?.notesEdited, 1);
});

test('without reading allowed, notes and their previews stay home', async () => {
  const v = await visit();
  await v.hello();
  await v.next('world');
  setVisitorPerm(ID, 'read', false);
  assert.equal((await v.next('world')).world.regions[0].houses[0].rooms[0].notes[0].preview, '');
  await v.say({ t: 'note-req', reqId: 'n', kind: 'text', path: 'Study/Bio/cells.md' } as AppMessage);
  assert.equal((await v.next('note-res')).ok, false);
});

test('nothing is done for someone who has not said who they are, is blocked, or was sent home', async () => {
  const v = await visit();
  let answered = false;
  void v.ask({ op: 'spend', amount: 1 }).then(() => (answered = true));
  await v.hello();
  await v.next('you');
  assert.equal(answered, false);
  setVisitorPerm(ID, 'write', true);
  sendHome(ID);
  assert.equal((await v.next('bye')).reason, 'sent-home');
  await v.say({ t: 'req', reqId: 'z', op: 'note-write', path: 'Study/Bio/cells.md', text: 'late' } as AppMessage);
  await v.hello();
  await v.next('world');
  assert.equal(files['Study/Bio/cells.md'], 'original');
  setVisitorBlocked(ID, true);
  assert.equal((await v.next('bye')).reason, 'blocked');
  await v.hello();
  assert.equal((await v.next('bye')).reason, 'blocked');
});

test("a visitor's town keeps the owner's land, cut trees and houses", () => {
  const host = { ...emptyTownEdits(), plots: ['1,0'], cut: ['4,4'], houses: { 'Study/Bio': [3, 3] as [number, number] } };
  const merged = mergeTown(host, { ...emptyTownEdits(), plots: ['0,1'], houses: { 'Study/Bio': [9, 9] }, ground: { '2,2': 'path' } });
  assert.deepEqual([merged.plots, merged.cut, merged.houses, merged.ground], [['1,0', '0,1'], ['4,4'], { 'Study/Bio': [3, 3] }, { '2,2': 'path' }]);
});

test('notes can only be added inside a house', () => {
  assert.deepEqual(['Study/Bio', 'Study/Bio/Deep', 'Study', 'Study/Biology', 'Study/Bio/../..', ''].map((f) => folderInTown(world, f)), [true, true, false, false, false, false]);
});
