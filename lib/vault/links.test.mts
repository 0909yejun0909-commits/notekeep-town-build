import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeLinkResolver } from './parse.ts';

test('names with # and % in them are found as they are, and links still work', () => {
  const find = makeLinkResolver(['T/C.md', 'T/C#.md', 'T/Unit #1/a.md', 'T/a%20b.md', 'T/my pic.png', 'T/chart #2.png', 'T/50%.md']);
  for (const p of ['T/C.md', 'T/C#.md', 'T/Unit #1/a.md', 'T/a%20b.md', 'T/50%.md']) assert.equal(find(p), p);
  assert.equal(find('C#'), 'T/C#.md');
  assert.equal(find('C#Some heading'), 'T/C.md');
  assert.equal(find('my%20pic.png'), 'T/my pic.png');
  assert.equal(find('chart #2.png'), 'T/chart #2.png');
  assert.equal(find('C|shown'), 'T/C.md');
  assert.equal(find('nope#x'), null);
});
