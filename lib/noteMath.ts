import type { ElementContent } from 'hast';
import type { Nodes, Parent } from 'mdast';
import { texPieces, texToPlain, type MathNode } from './math/tex';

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

const hast = (n: MathNode): ElementContent => ({
  type: 'element',
  tagName: n.tag,
  properties: { ...n.attrs },
  children: 'text' in n ? [{ type: 'text', value: n.text }] : n.kids.map(hast),
});

// Fractions, sums and the like stand taller than a line, and need room above and below.
const tall = (n: MathNode): boolean => /^(mfrac|munder|munderover|mtable)$/.test(n.tag) || (n.tag === 'mo' && n.attrs?.largeop === 'true') || ('kids' in n && n.kids.some(tall));

export function mathHast(src: string): ElementContent[] {
  const pieces = texPieces(texOf(src));
  return [
    ...pieces.map((kids): ElementContent => ({ type: 'element', tagName: 'math', properties: { displaystyle: 'true', ...(kids.some(tall) ? { className: ['tall'] } : {}) }, children: kids.map(hast) })),
    // Holds a comma or full stop that follows to the end of the formula.
    { type: 'text', value: '\u2060' },
  ];
}

function walk(node: Nodes) {
  if ((node.type as string) === 'noteMath') {
    const value = (node as unknown as { value: string }).value;
    node.data = {
      hName: 'span',
      hProperties: { className: ['note-math', ...(isBlockMath(value) ? ['note-math-block'] : [])] },
      hChildren: mathHast(value),
    } as Nodes['data'];
  } else if ('children' in node) for (const child of (node as Parent).children) walk(child as Nodes);
}

export function remarkMath(this: unknown) {
  const data = (this as { data(): Record<string, unknown[]> }).data();
  (data.micromarkExtensions ??= []).push(syntax);
  (data.fromMarkdownExtensions ??= []).push(fromMarkdown);
  return (tree: Nodes) => walk(tree);
}

// Text with its math in it, in order: for places that show a line of a note without Markdown.
export const MATH_IN_TEXT = /\$\$(?:[^$\\]|\\.)+\$\$|\$(?![\s$])(?:[^$\\\n]|\\.)*?(?<!\s)\$(?!\d)/g;

export const plainMath = (text: string) => text.replace(MATH_IN_TEXT, (m) => texToPlain(texOf(m)));
