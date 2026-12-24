import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CODE_LENGTH, deriveRoom, formatCode, newWorldCode, normalizeCode } from './worldCode.ts';
import { openMessage, sealMessage } from './crypto.ts';

test('a new code is twelve unambiguous characters and reads back from how it is shown', () => {
  const code = newWorldCode();
  assert.equal(code.length, CODE_LENGTH);
  assert.match(code, /^[A-HJ-NP-Z2-9]+$/);
  assert.match(formatCode(code), /^.{4}-.{4}-.{4}$/);
  assert.equal(normalizeCode(formatCode(code)), code);
  assert.equal(normalizeCode(` ${formatCode(code).toLowerCase()} `), code);
});

test('what cannot be a code is refused', () => {
  assert.equal(normalizeCode(''), null);
  assert.equal(normalizeCode('ABCD-EFGH'), null);
  assert.equal(normalizeCode('ABCD-EFGH-JKLM-NPQR'), null);
});

test('the same code always finds the same room and key; another code finds neither', async () => {
  const a1 = await deriveRoom('ABCDEFGHJKLM');
  const a2 = await deriveRoom('ABCDEFGHJKLM');
  const b = await deriveRoom('ABCDEFGHJKLN');
  assert.equal(a1.roomId, a2.roomId);
  assert.match(a1.roomId, /^[A-Za-z0-9_-]{22}$/);
  assert.notEqual(a1.roomId, b.roomId);
  const sealed = await sealMessage(a1.key, 'hello');
  assert.equal(await openMessage(a2.key, sealed), 'hello');
  await assert.rejects(openMessage(b.key, sealed));
});
