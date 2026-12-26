import { openMessage, sealMessage } from './crypto.ts';
import { parseAppMessage, type AppMessage } from './protocol.ts';

// One encrypted connection to a relay room. A dropped connection is retried a few times. A host's room
// doesn't outlive its socket, so the host opens it again under the same id, and guests wait for that.

export type EndReason =
  | 'host-left'
  | 'room-not-found'
  | 'room-full'
  | 'too-large'
  | 'too-many-connections'
  | 'room-taken'
  | 'connection-lost'
  | 'relay-unreachable';

export class RoomError extends Error {
  reason: EndReason;
  constructor(reason: EndReason) {
    super(reason);
    this.reason = reason;
  }
}

export type RoomEvent =
  | { kind: 'peer-joined'; peerId: string }
  | { kind: 'peer-left'; peerId: string }
  | { kind: 'message'; from: string; msg: AppMessage }
  | { kind: 'undecryptable'; from: string }
  | { kind: 'dropped' }
  | { kind: 'reconnected'; selfId: string }
  | { kind: 'closed'; reason: EndReason };

type Welcome = { peerId: string; roomId: string; hostId: string };

const MAX_FRAME = 8 * 1024 * 1024 - 1024;
const RECONNECT_DELAYS = [1000, 1000, 1500, 2000, 2000, 2500, 3000, 3000];

function reasonFor(code: number): EndReason {
  if (code === 4001) return 'host-left';
  if (code === 4003) return 'room-full';
  if (code === 4004) return 'room-not-found';
  if (code === 1009) return 'too-large';
  if (code === 4029) return 'too-many-connections';
  if (code === 4009) return 'room-taken';
  return 'connection-lost';
}

const CONNECT_MS = 12_000;

function connect(relayUrl: string, room: string, id?: string): Promise<{ ws: WebSocket; welcome: Welcome }> {
  return new Promise((resolve, reject) => {
    let ws: WebSocket;
    try {
      const url = new URL(relayUrl);
      url.searchParams.set('room', room);
      if (id) url.searchParams.set('id', id);
      ws = new WebSocket(url);
    } catch {
      reject(new RoomError('relay-unreachable'));
      return;
    }
    let opened = false;
    ws.onopen = () => {
      opened = true;
    };
    // A relay that never answers mustn't leave a player looking at the tunnel forever.
    const slow = setTimeout(() => {
      ws.onclose = null;
      ws.close();
      reject(new RoomError('relay-unreachable'));
    }, CONNECT_MS);
    // Not every WebSocket closes after failing to open.
    ws.onerror = () => {
      if (opened) return;
      clearTimeout(slow);
      reject(new RoomError('relay-unreachable'));
    };
    ws.onmessage = (ev) => {
      let msg: { type?: string } & Partial<Welcome>;
      try {
        msg = JSON.parse(String(ev.data));
      } catch {
        return;
      }
      if (msg.type !== 'welcome') return;
      clearTimeout(slow);
      ws.onmessage = null;
      ws.onclose = null;
      ws.onerror = null;
      resolve({ ws, welcome: msg as Welcome });
    };
    ws.onclose = (ev) => {
      clearTimeout(slow);
      reject(new RoomError(opened ? reasonFor(ev.code) : 'relay-unreachable'));
    };
  });
}

export class Room {
  selfId: string;
  readonly roomId: string;
  hostId: string;
  readonly isHost: boolean;
  private relayUrl: string;
  private key: CryptoKey;
  private ws!: WebSocket;
  private listeners = new Set<(e: RoomEvent) => void>();
  private outbox: Promise<unknown> = Promise.resolve();
  private inbox: Promise<unknown> = Promise.resolve();
  private closing = false;
  private peers = new Set<string>();

  // `roomId` asks the relay for that id (a world code's, lib/multiplayer/worldCode.ts), so
  // visitors who know the code find the room; without it the relay makes one up.
  static async create(relayUrl: string, key: CryptoKey, roomId?: string): Promise<Room> {
    const { ws, welcome } = await connect(relayUrl, 'new', roomId);
    return new Room(relayUrl, key, ws, welcome, true);
  }

  static async join(relayUrl: string, roomId: string, key: CryptoKey): Promise<Room> {
    const { ws, welcome } = await connect(relayUrl, roomId);
    return new Room(relayUrl, key, ws, welcome, false);
  }

  private constructor(relayUrl: string, key: CryptoKey, ws: WebSocket, welcome: Welcome, isHost: boolean) {
    this.relayUrl = relayUrl;
    this.key = key;
    this.selfId = welcome.peerId;
    this.roomId = welcome.roomId;
    this.hostId = welcome.hostId;
    this.isHost = isHost;
    this.attach(ws);
  }

  on(listener: (e: RoomEvent) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  send(to: 'all' | 'host' | string, msg: AppMessage): Promise<void> {
    const result = this.outbox.then(async () => {
      const frame = JSON.stringify({ to, data: await sealMessage(this.key, JSON.stringify(msg)) });
      if (frame.length > MAX_FRAME) throw new RoomError('too-large');
      if (this.ws.readyState === WebSocket.OPEN) this.ws.send(frame);
    });
    this.outbox = result.catch(() => {});
    return result;
  }

  close() {
    this.closing = true;
    if (this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ leave: true }));
    this.ws.close(1000);
  }

  // Every event goes through one promise chain so decryption never reorders them.
  private emit(event: RoomEvent | (() => Promise<RoomEvent | null>)) {
    this.inbox = this.inbox.then(async () => {
      const e = typeof event === 'function' ? await event() : event;
      if (e) this.listeners.forEach((l) => l(e));
    });
  }

  private attach(ws: WebSocket) {
    this.ws = ws;
    ws.onmessage = (ev) => {
      let msg: { type?: string; peerId?: string; from?: string; data?: unknown };
      try {
        msg = JSON.parse(String(ev.data));
      } catch {
        return;
      }
      if (msg.type === 'peer-joined' && msg.peerId) this.peers.add(msg.peerId);
      if (msg.type === 'peer-left' && msg.peerId) this.peers.delete(msg.peerId);
      if (msg.type === 'peer-joined' && msg.peerId) this.emit({ kind: 'peer-joined', peerId: msg.peerId });
      else if (msg.type === 'peer-left' && msg.peerId) this.emit({ kind: 'peer-left', peerId: msg.peerId });
      else if (msg.type === 'msg' && msg.from && typeof msg.data === 'string') {
        const from = msg.from;
        const data = msg.data;
        this.emit(async () => {
          let plain: string;
          try {
            plain = await openMessage(this.key, data);
          } catch {
            return { kind: 'undecryptable', from };
          }
          const parsed = parseAppMessage(plain);
          return parsed ? { kind: 'message', from, msg: parsed } : null;
        });
      }
    };
    ws.onclose = (ev) => {
      void this.dropped(ev.code);
    };
  }

  private async dropped(code: number) {
    if (this.closing) return;
    const reason = reasonFor(code);
    if (reason === 'connection-lost') {
      this.emit({ kind: 'dropped' });
      let last: EndReason = reason;
      for (const delay of RECONNECT_DELAYS) {
        await new Promise((r) => setTimeout(r, delay));
        if (this.closing) return;
        try {
          const { ws, welcome } = this.isHost ? await connect(this.relayUrl, 'new', this.roomId) : await connect(this.relayUrl, this.roomId);
          if (this.closing) return ws.close(1000);
          this.selfId = welcome.peerId;
          this.hostId = welcome.hostId;
          // Everyone who was here comes back, if they do, as someone new.
          for (const peerId of this.peers) this.emit({ kind: 'peer-left', peerId });
          this.peers.clear();
          this.attach(ws);
          this.emit({ kind: 'reconnected', selfId: this.selfId });
          return;
        } catch (err) {
          last = err instanceof RoomError ? err.reason : 'connection-lost';
          // The host isn't back yet; or, for the host, the relay hasn't noticed it left.
          const wait = last === 'connection-lost' || last === 'relay-unreachable' || last === (this.isHost ? 'room-taken' : 'room-not-found');
          if (!wait) return this.finish(last);
        }
      }
      if (last === 'room-not-found') return this.finish('host-left');
    }
    this.finish(reason);
  }

  private finish(reason: EndReason) {
    this.closing = true;
    this.emit({ kind: 'closed', reason });
  }
}
