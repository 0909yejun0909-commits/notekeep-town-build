import type { VaultHandle } from '@/lib/types';

// Two people (or this app and Obsidian) changing one note at once: every line either of them wrote is kept.

// For each line of `a`, the line of `b` it's matched with (longest common subsequence), or -1.
function matches(a: string[], b: string[]): number[] {
  const out = new Array<number>(a.length).fill(-1);
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) out[start] = start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) out[--endA] = --endB;
  const n = endA - start;
  const m = endB - start;
  // Two rewrites of a very long note: taken as one change, rather than stopping the page to compare.
  if (n * m > 4_000_000) return out;
  const table = new Uint32Array((n + 1) * (m + 1));
  const at = (i: number, j: number) => i * (m + 1) + j;
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      table[at(i, j)] = a[start + i] === b[start + j] ? table[at(i + 1, j + 1)] + 1 : Math.max(table[at(i + 1, j)], table[at(i, j + 1)]);
    }
  }
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (a[start + i] === b[start + j]) out[start + i++] = start + j++;
    else if (table[at(i + 1, j)] >= table[at(i, j + 1)]) i++;
    else j++;
  }
  return out;
}

const plain = (s: string) => s.replace(/\r\n?/g, '\n');

// `mine` and `theirs` both began as `base`. Where they changed the same lines, theirs come first and mine after.
export function mergeNotes(base: string, mine: string, theirs: string): string {
  const [b, m, t] = [base, mine, theirs].map((s) => plain(s).split('\n'));
  const toMine = matches(b, m);
  const toTheirs = matches(b, t);
  const out: string[] = [];
  let bi = 0;
  let mi = 0;
  let ti = 0;
  while (bi < b.length || mi < m.length || ti < t.length) {
    // The next line all three still share.
    let next = bi;
    while (next < b.length && (toMine[next] < 0 || toTheirs[next] < 0)) next++;
    const mEnd = next < b.length ? toMine[next] : m.length;
    const tEnd = next < b.length ? toTheirs[next] : t.length;
    const was = b.slice(bi, next).join('\n');
    const ours = m.slice(mi, mEnd);
    const other = t.slice(ti, tEnd);
    const same = (x: string[], n: number) => x.length === n && x.join('\n') === was;
    if (same(ours, next - bi) || ours.join('\n') === other.join('\n')) out.push(...other);
    else if (same(other, next - bi)) out.push(...ours);
    else out.push(...other, ...ours);
    if (next < b.length) out.push(b[next]);
    bi = next + 1;
    mi = mEnd + 1;
    ti = tEnd + 1;
  }
  return out.join('\n');
}

// Writes a note that was `base` when it was opened. Changed by someone else since, it's saved with both
// sets of changes. The text that was written.
export async function saveNote(vault: VaultHandle, id: string, base: string, mine: string): Promise<string> {
  let now = base;
  try {
    now = await vault.readNote(id);
  } catch {
    // Gone, or can't be read: written as it is.
  }
  const text = plain(now) === plain(base) || plain(now) === plain(mine) ? mine : mergeNotes(base, mine, now);
  await vault.writeNote!(id, text);
  return text;
}
