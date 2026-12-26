import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeNotes, saveNote } from './noteMerge.ts';
import type { VaultHandle } from './types.ts';

test('changes in different places are both made', () => {
  assert.equal(mergeNotes('a\nb\nc\nd', 'a!\nb\nc\nd', 'a\nb\nc\nd\ne'), 'a!\nb\nc\nd\ne');
  assert.equal(mergeNotes('a\nb\nc', 'b\nc', 'a\nb\nx\nc'), 'b\nx\nc');
});

test('changes to the same line keep both', () => {
  assert.equal(mergeNotes('one\ntwo', 'one\ntwo MINE', 'one\ntwo THEIRS'), 'one\ntwo THEIRS\ntwo MINE');
});

test('one side unchanged gives the other', () => {
  for (const [b, x] of [['', 'new'], ['a\nb', 'a'], ['a', ''], ['a\n', 'a\n\nb\n']]) {
    assert.equal(mergeNotes(b, x, b), x);
    assert.equal(mergeNotes(b, b, x), x);
    assert.equal(mergeNotes(b, x, x), x);
  }
});

test('every new line of either side survives, whatever the edits', () => {
  let s = 7;
  const rnd = (n: number) => ((s = (s * 48271) % 2147483647), s % n);
  for (let k = 0; k < 400; k++) {
    const base = Array.from({ length: rnd(12) }, () => 'l' + rnd(5));
    const edit = (tag: string) => {
      const out = [...base];
      const added: string[] = [];
      for (let i = 0; i < 1 + rnd(4); i++) {
        if (rnd(3) === 0 && out.length) out.splice(rnd(out.length), 1);
        else { const w = `${tag}${k}-${i}`; added.push(w); out.splice(rnd(out.length + 1), 0, w); }
      }
      return { text: out.join('\n'), added: added.filter((w) => out.includes(w)) };
    };
    const mine = edit('m');
    const theirs = edit('t');
    const merged = mergeNotes(base.join('\n'), mine.text, theirs.text).split('\n');
    for (const w of [...mine.added, ...theirs.added]) assert.ok(merged.includes(w), `${w} lost`);
  }
});

test('saving over a note changed meanwhile keeps both; one deleted meanwhile is written again', async () => {
  let disk: string | null = 'a\r\nb\r\n';
  const vault = { world: { name: '', regions: [] }, readBinary: async () => new Blob(), readNote: async () => { if (disk === null) throw new Error('gone'); return disk; }, writeNote: async (_: string, t: string) => { disk = t; } } as VaultHandle;
  assert.equal(await saveNote(vault, 'n', 'a\nb\n', 'a\nb\nc\n'), 'a\nb\nc\n');
  disk = 'z\na\nb\nc\n';
  assert.equal(await saveNote(vault, 'n', 'a\nb\nc\n', 'a\nb\nc\nd\n'), 'z\na\nb\nc\nd\n');
  disk = null;
  assert.equal(await saveNote(vault, 'n', 'a', 'a b'), 'a b');
  assert.equal(disk, 'a b');
});
