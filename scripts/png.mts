import { deflateSync, inflateSync } from 'node:zlib';

// Just enough PNG to redraw a sprite sheet: up to 8 bits a channel, not interlaced, in and out as RGBA.

export type Pixels = { width: number; height: number; data: Uint8Array };
const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const CHANNELS: Record<number, number> = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };

export function decodePng(file: Buffer): Pixels {
  if (!file.subarray(0, 8).equals(SIGNATURE)) throw new Error('not a PNG');
  let width = 0, height = 0, type = 0, bits = 8;
  let palette = new Uint8Array(), alpha = new Uint8Array();
  const parts: Buffer[] = [];
  for (let at = 8; at < file.length; ) {
    const size = file.readUInt32BE(at);
    const name = file.toString('latin1', at + 4, at + 8);
    const body = file.subarray(at + 8, at + 8 + size);
    if (name === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      type = body[9];
      bits = body[8];
      if (bits > 8 || body[12] !== 0 || !CHANNELS[type]) throw new Error('only PNGs of up to 8 bits that are not interlaced');
    } else if (name === 'PLTE') palette = new Uint8Array(body);
    else if (name === 'tRNS') alpha = new Uint8Array(body);
    else if (name === 'IDAT') parts.push(body);
    at += size + 12;
  }
  const n = CHANNELS[type];
  const line = Math.ceil((width * n * bits) / 8);
  const raw = inflateSync(Buffer.concat(parts));
  const rows = Buffer.alloc(line * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (line + 1)];
    for (let i = 0; i < line; i++) {
      const left = i >= n ? rows[y * line + i - n] : 0;
      const up = y > 0 ? rows[(y - 1) * line + i] : 0;
      const corner = i >= n && y > 0 ? rows[(y - 1) * line + i - n] : 0;
      const p = left + up - corner;
      const near = [left, up, corner].reduce((a, b) => (Math.abs(p - b) < Math.abs(p - a) ? b : a));
      const guess = [0, left, up, (left + up) >> 1, near][filter] ?? 0;
      rows[y * line + i] = raw[y * (line + 1) + 1 + i] + guess;
    }
  }
  // Fewer than 8 bits: several pixels share a byte.
  let px = rows;
  if (bits < 8) {
    px = Buffer.alloc(width * height);
    const most = (1 << bits) - 1;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const v = (rows[y * line + ((x * bits) >> 3)] >> (8 - bits - ((x * bits) & 7))) & most;
      px[y * width + x] = type === 3 ? v : Math.round((v * 255) / most);
    }
  }
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const c = px.subarray(i * n, i * n + n);
    if (type === 3) data.set([palette[c[0] * 3], palette[c[0] * 3 + 1], palette[c[0] * 3 + 2], alpha[c[0]] ?? 255], i * 4);
    else if (n >= 3) data.set([c[0], c[1], c[2], c[3] ?? 255], i * 4);
    else data.set([c[0], c[0], c[0], c[1] ?? 255], i * 4);
  }
  return { width, height, data };
}

const TABLE = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
const crc = (b: Buffer) => {
  let c = 0xffffffff;
  for (const x of b) c = TABLE[(c ^ x) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function chunk(name: string, body: Buffer): Buffer {
  const out = Buffer.alloc(body.length + 12);
  out.writeUInt32BE(body.length, 0);
  out.write(name, 4, 'latin1');
  body.copy(out, 8);
  out.writeUInt32BE(crc(out.subarray(4, 8 + body.length)), 8 + body.length);
  return out;
}

export function encodePng({ width, height, data }: Pixels): Buffer {
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 6, 0, 0, 0], 8);
  const raw = Buffer.alloc(height * (width * 4 + 1));
  for (let y = 0; y < height; y++) raw.set(data.subarray(y * width * 4, (y + 1) * width * 4), y * (width * 4 + 1) + 1);
  return Buffer.concat([SIGNATURE, chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
