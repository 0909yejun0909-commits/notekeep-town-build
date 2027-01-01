import { test } from 'node:test';
import assert from 'node:assert/strict';
import { photoTitle } from './photoNames.ts';
import { newPicturePath } from './vault/paths.ts';
import { parseInline } from './richNote/inline.ts';

test('a pasted photo is named after its note, and one with a name keeps it', () => {
  assert.equal(photoTitle('image.png', 'Mitosis'), 'Mitosis photo');
  assert.equal(photoTitle('', 'Mitosis'), 'Mitosis photo');
  assert.equal(photoTitle('Lab setup.JPG', 'Mitosis'), 'Lab setup');
  assert.equal(photoTitle('IMG_2041.heic', 'Mitosis'), 'IMG_2041');
});

test('a photo is saved beside its note under a name no other file has', () => {
  assert.equal(newPicturePath('R/H', 'Lab', 'png', []), 'R/H/Lab.png');
  assert.equal(newPicturePath('', 'Lab', 'png', []), 'Lab.png');
  assert.equal(newPicturePath('R/H', 'Lab', 'png', ['R/Other/lab.PNG', 'R/H/Lab 2.png']), 'R/H/Lab 3.png');
  assert.equal(newPicturePath('R/H', '..[[a|b]]#^', 'png', []), 'R/H/ab.png');
  assert.equal(newPicturePath('R/H', '???', 'jpg', []), 'R/H/Photo.jpg');
  assert.ok(newPicturePath('R/H', 'x'.repeat(300), 'jpg', []).length < 80);
});

test('the name reads back as one picture, whatever is in it', () => {
  for (const name of ['Lab.png', 'my_photo *1* (2).jpg', '天母國小 photo.webp', 'a & b <c>.png', '$5 and $6.png']) {
    const file = newPicturePath('', name.replace(/\.\w+$/, ''), name.split('.').pop()!, []);
    const runs = parseInline(`![[${file}]]`);
    assert.equal(runs?.length, 1, file);
    assert.equal((runs![0] as { atom?: string }).atom, `![[${file}]]`);
  }
});
