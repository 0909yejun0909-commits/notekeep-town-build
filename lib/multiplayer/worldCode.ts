// A world code is all a visitor needs to find a world and read what's said in it. Nobody else
// can: the relay room's id and the encryption key are both worked out from the code, slowly on
// purpose (PBKDF2), and the code itself is never sent anywhere. The relay only ever sees the
// room id and ciphertext, and can't get from the id back to the code or the key.

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I, O, 0 or 1: they read alike
export const CODE_LENGTH = 12;
const ITERATIONS = 210_000;
const SALT = new TextEncoder().encode('notekeep-town/world-code/v1');

export function newWorldCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
  return [...bytes].map((b) => ALPHABET[b % ALPHABET.length]).join('');
}

// As it's shown and typed: XXXX-XXXX-XXXX.
export function formatCode(code: string): string {
  return code.match(/.{1,4}/g)?.join('-') ?? code;
}

// What someone typed or pasted, as a code: any case, with or without dashes and spaces. Null
// when it can't be one.
export function normalizeCode(input: string): string | null {
  const code = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return code.length === CODE_LENGTH && [...code].every((c) => ALPHABET.includes(c)) ? code : null;
}

const base64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// The relay room and the key for a code.
export async function deriveRoom(code: string): Promise<{ roomId: string; key: CryptoKey }> {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: SALT, iterations: ITERATIONS }, material, 48 * 8));
  const key = await crypto.subtle.importKey('raw', bits.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return { roomId: base64url(bits.slice(0, 16)), key };
}

// ---- A town's own code, kept in this browser ----

const storageKey = (fingerprint: string) => `worldcode:${fingerprint}`;

// The town's code: made the first time it's asked for, the same from then on.
export function worldCodeFor(fingerprint: string): string {
  try {
    const saved = normalizeCode(localStorage.getItem(storageKey(fingerprint)) ?? '');
    if (saved) return saved;
    const code = newWorldCode();
    localStorage.setItem(storageKey(fingerprint), code);
    return code;
  } catch {
    return newWorldCode();
  }
}

// A new code for the town: the old one stops working, for everyone who had it.
export function resetWorldCode(fingerprint: string): string {
  const code = newWorldCode();
  try {
    localStorage.setItem(storageKey(fingerprint), code);
  } catch {
    // Storage unavailable: the code lasts until the page reloads.
  }
  return code;
}

// ---- Who a player is, to the worlds they visit ----

const PLAYER_KEY = 'notekeep:playerId';

// A random id made once per browser. A host knows a returning visitor by it, and it's only
// ever sent to a host, inside the encryption.
export function playerId(): string {
  try {
    const saved = localStorage.getItem(PLAYER_KEY);
    if (saved && /^[A-Za-z0-9_-]{22}$/.test(saved)) return saved;
    const id = base64url(crypto.getRandomValues(new Uint8Array(16)));
    localStorage.setItem(PLAYER_KEY, id);
    return id;
  } catch {
    return base64url(crypto.getRandomValues(new Uint8Array(16)));
  }
}
