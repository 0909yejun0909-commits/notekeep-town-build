import { createElement, type ReactNode } from 'react';
import type { ElementContent } from 'hast';
import { MATH_IN_TEXT, mathHast } from '@/lib/noteMath';

const draw = (n: ElementContent, key: number): ReactNode =>
  n.type === 'element' ? createElement(n.tagName, { ...n.properties, className: (n.properties.className as string[] | undefined)?.join(' '), key, style: undefined }, ...n.children.map(draw)) : n.type === 'text' ? n.value : null;

// A line of plain text with any $formulas$ in it drawn.
export default function MathText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(MATH_IN_TEXT)) {
    out.push(text.slice(last, m.index), <span key={m.index} className="note-math">{mathHast(m[0]).map(draw)}</span>);
    last = m.index + m[0].length;
  }
  return <>{out}{text.slice(last)}</>;
}
