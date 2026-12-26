// The hero is the same in every world, so what they own is too: clothes ("shirtColor:blue") and
// characters and pets ("skin:knight-iron", "pet:cat") bought with coins, whichever world's coins.

const KEY = 'notekeep-town:hero-owned';

export function heroOwned(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return new Set(Array.isArray(raw) ? raw.filter((id): id is string => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

// False when it couldn't be written down, so nobody pays for something they won't have.
export function giveHero(ids: string[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set([...heroOwned(), ...ids])]));
    return true;
  } catch {
    return false;
  }
}

export function takeFromHero(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...heroOwned()].filter((id) => !ids.includes(id))));
  } catch {
    // Storage unavailable: nothing was given either.
  }
}

// What's saved under every key that starts like this, for looking across all the player's worlds.
export function savedUnder(prefix: string): unknown[] {
  const out: unknown[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      try {
        out.push(JSON.parse(localStorage.getItem(key) ?? 'null'));
      } catch {
        // One damaged save doesn't hide the others.
      }
    }
  } catch {
    // Storage unavailable.
  }
  return out;
}
