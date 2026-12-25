import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { remarkCallouts } from './noteCallouts.ts';
import { remarkMarks } from './noteMarks.ts';

const render = (md: string) => renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm, remarkCallouts, remarkMarks] }, md));
const plain = (html: string) => html.replace(/<\/?span[^>]*>/g, "").replace(/ data-b[se]="\d+"/g, "");

test('a folded callout is shut, with its title to click and everything else inside', () => {
  const html = plain(render('> [!answer]- Show it\n> It is **6**.\n>\n> - because\n'));
  assert.match(html, /^<details class="callout callout-answer">\s*<summary class="callout-title">Show it<\/summary>/);
  assert.match(html, /<p>It is <strong>6<\/strong>\.<\/p>/);
  assert.match(html, /<li>because<\/li>/);
  assert.doesNotMatch(html, /open/);
});

test('+ starts open, and one that does not fold is a plain box', () => {
  assert.match(render('> [!tip]+ A\n> b'), /<details class="callout callout-tip" open="">/);
  assert.match(plain(render('> [!question]\n> What is 2 + 2?')), /<div class="callout callout-question">\s*<div class="callout-title">Your turn<\/div>\s*<p>What is 2 \+ 2\?<\/p>/);
});

test('an ordinary quote is left alone', () => {
  assert.match(plain(render('> just words [!note] here')), /<blockquote>\s*<p>just words \[!note\] here<\/p>/);
});

test('words in a callout still know where they are in the note', () => {
  const md = 'Hi\n\n> [!answer]- See\n> alpha **beta** gamma';
  const spots = [...render(md).matchAll(/data-s="(\d+)" data-e="(\d+)"[^>]*>([^<]*)</g)];
  assert.ok(spots.length >= 4);
  for (const [, s, e, words] of spots) assert.equal(md.slice(+s, +e), words);
});
