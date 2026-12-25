import type { ElementContent } from 'hast';
import type { Nodes } from 'mdast';
import katex from './katex/katex.mjs';
import { texToPlain } from './math/tex';

// Math in a note, written as Obsidian writes it: $x^2$ in a line, $$x^2$$ on a line of its own.
// Money isn't math: a $ only opens with something right after it, and only closes with something
// right before it and no digit after, so "$5 and $10" stays as it is.

const DOLLAR = 36;
const BACKSLASH = 92;
const isSpace = (c: number | null) => c === null || c < 0 || c === 32 || c === 9 || c === 10;

/* eslint-disable @typescript-eslint/no-explicit-any -- micromark's tokenizer types aren't exported for this */
function tokenizeMath(this: any, effects: any, ok: any, nok: any) {
  let size = 0;
  let last: number | null = null;
  let any = false;

  const open = (code: number | null): any => {
    if (code === DOLLAR && size < 2) {
      size++;
      effects.consume(code);
      return open;
    }
    if (code === DOLLAR || code === null || (size === 1 && isSpace(code))) return nok(code);
    return between(code);
  };
  const between = (code: number | null): any => {
    if (code === null) return nok(code);
    if (code < -2) {
      if (size === 1) return nok(code);
      effects.exit('noteMathText');
      effects.enter('lineEnding');
      effects.consume(code);
      effects.exit('lineEnding');
      effects.enter('noteMathText');
      last = code;
      return between;
    }
    if (code === DOLLAR && any) return size === 2 ? close2(code) : close1(code);
    if (code === DOLLAR) return nok(code);
    effects.consume(code);
    if (!isSpace(code)) any = true;
    last = code;
    return code === BACKSLASH ? escaped : between;
  };
  const escaped = (code: number | null): any => {
    if (code === null || code < -2) return between(code);
    effects.consume(code);
    last = code;
    return between;
  };
  const close1 = (code: number): any => {
    if (isSpace(last)) return nok(code);
    effects.consume(code);
    return after;
  };
  const after = (code: number | null): any => (code !== null && code >= 48 && code <= 57 ? nok(code) : done(code));
  const close2 = (code: number): any => {
    effects.consume(code);
    return (next: number | null): any => {
      if (next !== DOLLAR) return nok(next);
      effects.consume(next);
      return done;
    };
  };
  const done = (code: number | null): any => {
    effects.exit('noteMathText');
    effects.exit('noteMath');
    return ok(code);
  };

  return (code: number): any => {
    effects.enter('noteMath');
    effects.enter('noteMathText');
    return open(code);
  };
}

const syntax = { text: { [DOLLAR]: { name: 'noteMath', tokenize: tokenizeMath } } };
const fromMarkdown = {
  enter: {
    noteMath(this: any, token: any) {
      this.enter({ type: 'noteMath', value: '' }, token);
    },
  },
  exit: {
    noteMath(this: any, token: any) {
      const node = this.stack[this.stack.length - 1];
      node.value = this.sliceSerialize(token);
      this.exit(token);
    },
  },
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export const isBlockMath = (src: string) => src.startsWith('$$');
export const texOf = (src: string) => (isBlockMath(src) ? src.slice(2, -2) : src.slice(1, -1)).trim();

const UNESCAPED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", nbsp: '\u00a0' };
const unescape = (s: string) => s.replace(/&(#?\w+);/g, (m, name: string) => UNESCAPED[name] ?? m);

// KaTeX's HTML as a tree, so React and the page editor can each build it their own way.
function treeOf(html: string): ElementContent[] {
  const top: ElementContent[] = [];
  const open: ElementContent[][] = [top];
  for (const [, close, tag, attrs, self, text] of html.matchAll(/<(\/)?(\w+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/)?>|([^<]+)/g)) {
    const here = open[open.length - 1];
    if (text !== undefined) here.push({ type: 'text', value: unescape(text) });
    else if (close) open.pop();
    else {
      const properties: Record<string, string | string[]> = {};
      for (const [, k, v] of attrs.matchAll(/([\w:-]+)="([^"]*)"/g)) {
        if (k === 'class') properties.className = v.split(' ').filter(Boolean);
        else properties[k === 'aria-hidden' ? 'ariaHidden' : k] = unescape(v);
      }
      const children: ElementContent[] = [];
      here.push({ type: 'element', tagName: tag, properties, children });
      if (!self) open.push(children);
    }
  }
  return top;
}

// A formula as KaTeX sets it, in full size wherever it stands (LaTeX squeezes fractions and
// limits in running text, which is hard to read at a note's size).
export function mathHtml(src: string): string {
  const tex = texOf(src);
  return katex.renderToString(isBlockMath(src) ? tex : `\\displaystyle ${tex}`, { output: 'html', throwOnError: false, strict: false, displayMode: isBlockMath(src) });
}

const drawn = new Map<string, ElementContent[]>();
export function mathHast(src: string): ElementContent[] {
  let tree = drawn.get(src);
  if (!tree) {
    tree = treeOf(mathHtml(src));
    if (drawn.size > 2000) drawn.clear();
    drawn.set(src, tree);
  }
  return tree;
}

type Piece = { type: string; value?: string; children?: Piece[]; position?: { start: { offset?: number }; end: { offset?: number } }; data?: object };
const CLOSERS = /^[.,;:!?)\]”’"']+/;
const OPENERS = /[([“‘"']+$/;

// A comma after a short formula, or a bracket before it, is kept on the formula's line: browsers
// will otherwise break the line between them. The text is cut in two with its places in the note right.
function glue(parent: Piece) {
  const kids = parent.children!;
  for (let i = 0; i < kids.length; i++) {
    const math = kids[i];
    if (math.type !== 'noteMath' || isBlockMath(math.value!) || texToPlain(texOf(math.value!)).length > 24) continue;
    const straight = (n?: Piece) => n?.type === 'text' && n.position?.start.offset !== undefined && n.position.end.offset! - n.position.start.offset === n.value!.length;
    const cut = (n: Piece, from: number, to: number): Piece => ({
      ...n,
      value: n.value!.slice(from, to),
      position: { start: { ...n.position!.start, offset: n.position!.start.offset! + from }, end: { ...n.position!.end, offset: n.position!.start.offset! + to } },
    });
    const [before, after] = [kids[i - 1], kids[i + 1]];
    const open = straight(before) ? OPENERS.exec(before.value!)?.[0].length ?? 0 : 0;
    const close = straight(after) ? CLOSERS.exec(after.value!)?.[0].length ?? 0 : 0;
    if (!open && !close) continue;
    const held: Piece = { type: 'noteMathLine', data: { hName: 'span', hProperties: { className: ['note-math-line'] } }, children: [math] };
    if (open) held.children!.unshift(cut(before, before.value!.length - open, before.value!.length));
    if (close) held.children!.push(cut(after, 0, close));
    kids.splice(i, close ? 2 : 1, held, ...(close && close < after.value!.length ? [cut(after, close, after.value!.length)] : []));
    if (open) {
      if (open < before.value!.length) kids[i - 1] = cut(before, 0, before.value!.length - open);
      else {
        kids.splice(i - 1, 1);
        i--;
      }
    }
  }
}

function walk(node: Piece) {
  if (node.type === 'noteMath') {
    const value = node.value!;
    node.data = {
      hName: 'span',
      hProperties: { className: ['note-math', ...(isBlockMath(value) ? ['note-math-block'] : [])], role: 'img', ariaLabel: texToPlain(texOf(value)) },
      hChildren: structuredClone(mathHast(value)),
    };
  } else if (node.children) {
    if (node.type !== 'noteMathLine') glue(node);
    node.children.forEach(walk);
  }
}

export function remarkMath(this: unknown) {
  const data = (this as { data(): Record<string, unknown[]> }).data();
  (data.micromarkExtensions ??= []).push(syntax);
  (data.fromMarkdownExtensions ??= []).push(fromMarkdown);
  return (tree: Nodes) => walk(tree as Piece);
}

// Text with its math in it, in order: for places that show a line of a note without Markdown.
export const MATH_IN_TEXT = /\$\$(?:[^$\\]|\\.)+\$\$|\$(?![\s$])(?:[^$\\\n]|\\.)*?(?<!\s)\$(?!\d)/g;

export const plainMath = (text: string) => text.replace(MATH_IN_TEXT, (m) => texToPlain(texOf(m)));
