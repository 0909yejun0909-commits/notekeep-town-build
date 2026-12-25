import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { mathHast, mathHtml, plainMath, remarkMath } from './noteMath.ts';
import { readFileSync, readdirSync } from 'node:fs';
import katex from './katex/katex.mjs';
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

test('a formula drawn as a tree has everything KaTeX drew', () => {
  const html = (nodes: any[]): string => nodes.map((n) => (n.type === 'text' ? n.value : `<${n.tagName}>${html(n.children)}</${n.tagName}>`)).join('');
  for (const src of ['$\\frac{\\sqrt{x}}{2} < 3$', '$\\int_0^1 x\\,dx$', '$$\\left[\\frac{a}{b}\\right]$$']) {
    const bare = mathHtml(src).replace(/<(\w+)[^>]*?\/>/g, '<$1></$1>').replace(/<(\w+)[^>]*>/g, '<$1>').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    assert.equal(html(mathHast(src)), bare);
  }
});

test('a comma stays on the line of its formula, and every letter keeps its place in the note', () => {
  const md = 'So ($x^2$), then "$y$" and $z$.';
  const tree: any = unified().use(remarkParse).use(remarkGfm).use(remarkMath).runSync(unified().use(remarkParse).use(remarkGfm).use(remarkMath).parse(md));
  const seen: string[] = [];
  const walk = (n: any) => {
    if (n.type === 'text') assert.equal(md.slice(n.position.start.offset, n.position.end.offset), n.value);
    if (n.type === 'noteMathLine') seen.push(n.children.map((c: any) => c.value).join(''));
    n.children?.forEach(walk);
  };
  walk(tree);
  assert.deepEqual(seen, ['($x^2$),', '"$y$"', '$z$.']);
});

test('every formula in the ready-made worlds is good LaTeX', () => {
  const root = new URL('../public/worlds/', import.meta.url);
  for (const id of readdirSync(root)) {
    for (const src of math(readFileSync(new URL(`${id}/world.md`, root), 'utf8'))) assert.doesNotThrow(() => katex.renderToString(src.replace(/^\$+|\$+$/g, ''), { strict: false }), `${id}: ${src}`);
  }
});

test('the page editor keeps math exactly as written', () => {
  const md = 'So $\\frac{a_1}{b}$ is **$x^2$**, fine';
  assert.deepEqual(serializeInline(parseInline(md)!), { md, ok: true });
});
