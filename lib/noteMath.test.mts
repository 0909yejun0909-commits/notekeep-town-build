import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { plainMath, remarkMath } from './noteMath.ts';
import { texPieces } from './math/tex.ts';
import { parseInline, serializeInline } from './richNote/inline.ts';

const math = (md: string) => {
  const found: string[] = [];
  const walk = (n: any) => {
    if (n.type === 'noteMath') found.push(n.value);
    n.children?.forEach(walk);
  };
  walk(unified().use(remarkParse).use(remarkGfm).use(remarkMath).parse(md));
  return found;
};

test('math is found, whatever Markdown it would otherwise be', () => {
  assert.deepEqual(math('Let $x_1 * y_1 * z$ and $\\{a, b\\}$, then **$\\frac{1}{2}$**.'), ['$x_1 * y_1 * z$', '$\\{a, b\\}$', '$\\frac{1}{2}$']);
  assert.deepEqual(math('| a |\n|---|\n| $x^2$ |'), ['$x^2$']);
  assert.deepEqual(math('> [!key] Rule\n> $$\n> a = b\n> $$').length, 1);
});

test('money and stray dollars are not math', () => {
  for (const md of ['It costs $5 and $10.', '$5', 'a $ b $ c', '\\$x$', '`$x$`', '$20-$30', 'US$ and A$']) assert.deepEqual(math(md), [], md);
});

test('formulas read back as words', () => {
  assert.equal(plainMath('so $\\frac{x^2+1}{x} = 3$ and $\\int_0^3 x^2\\,dx$'), 'so (x² + 1)/x = 3 and ∫ from 0 to 3 x² dx');
  assert.equal(plainMath('It costs $5 and $10.'), 'It costs $5 and $10.');
});

test('a line can break before =, but never inside brackets', () => {
  assert.equal(texPieces('f(x = 2) = 3 = 4').length, 3);
  assert.equal(texPieces('x').length, 1);
});

test('the page editor keeps math exactly as written', () => {
  const md = 'So $\\frac{a_1}{b}$ is **$x^2$**, fine';
  assert.deepEqual(serializeInline(parseInline(md)!), { md, ok: true });
});
