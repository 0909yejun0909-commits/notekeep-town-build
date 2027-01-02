import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pictureOf, resized, splitSize } from './photoSize.ts';
import { parseInline, serializeInline } from './richNote/inline.ts';

test('a size is the last thing after a bar, and a caption stays a caption', () => {
  assert.deepEqual(splitSize(undefined), { caption: '', width: null });
  assert.deepEqual(splitSize('300'), { caption: '', width: 300 });
  assert.deepEqual(splitSize('The cell|300'), { caption: 'The cell', width: 300 });
  assert.deepEqual(splitSize('300x200'), { caption: '', width: 300 });
  assert.deepEqual(splitSize('The Constitution, 1787'), { caption: 'The Constitution, 1787', width: null });
  assert.deepEqual(splitSize('0'), { caption: '0', width: null });
});

test('resizing changes only the size', () => {
  assert.equal(resized('![[a b.png]]', 250.4), '![[a b.png|250]]');
  assert.equal(resized('![[a b.png|250]]', 90), '![[a b.png|90]]');
  assert.equal(resized('![[a.png|The cell]]', 300), '![[a.png|The cell|300]]');
  assert.equal(resized('![[a.png|The cell|300]]', null), '![[a.png|The cell]]');
  assert.equal(resized('![[a.png|300]]', null), '![[a.png]]');
  assert.equal(resized('![The cell](pics/a.png "t")', 300), '![The cell|300](pics/a.png "t")');
  assert.equal(resized('![](https://x.org/a.png)', 120), '![120](https://x.org/a.png)');
  assert.deepEqual(pictureOf('![The cell|300](a.png)'), { target: 'a.png', caption: 'The cell', width: 300 });
});

test('a sized picture reads back as itself', () => {
  for (const src of ['![[a b.png|250]]', '![[a.png|The cell|300]]', '![The cell|300](a.png)']) {
    const runs = parseInline(src)!;
    assert.equal(runs.length, 1);
    assert.equal(serializeInline(runs).md, src);
  }
  assert.equal(parseInline('![[a b.png|250]]')![0].text, 'a b.png');
  assert.equal(parseInline('![[a b.png|Cells|250]]')![0].text, 'Cells');
});
