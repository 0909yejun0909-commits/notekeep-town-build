import type { ReactNode } from 'react';
import '@/lib/katex/katex.css';
import { MATH_IN_TEXT, mathHtml, plainMath } from '@/lib/noteMath';

// A line of plain text with any $formulas$ in it drawn.
export default function MathText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(MATH_IN_TEXT)) {
    out.push(
      text.slice(last, m.index),
      <span key={m.index} className="note-math" role="img" aria-label={plainMath(m[0])} dangerouslySetInnerHTML={{ __html: mathHtml(m[0]) }} />,
    );
    last = m.index + m[0].length;
  }
  return <>{out}{text.slice(last)}</>;
}
