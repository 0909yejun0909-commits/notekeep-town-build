import type { Blockquote, Paragraph, PhrasingContent, RootContent } from 'mdast';

// Obsidian's callouts: a quote whose first line is `[!type] Title`. With a `-` after the bracket it's
// folded shut until its title is clicked (`+`: folds, but starts open), which is how a lesson keeps an
// answer out of sight until you've tried it.
const HEAD = /^\[!([\w-]+)\]([+-]?)[ \t]*/;

const TITLES: Record<string, string> = { question: 'Your turn', hint: 'Hint', answer: 'Show the answer', mistake: 'Find the mistake', why: 'Why?', tip: 'Tip', warning: 'Careful', example: 'Example' };
const nice = (type: string) => TITLES[type] ?? type[0].toUpperCase() + type.slice(1).replace(/-/g, ' ');

type Parent = { children: RootContent[] };

function convert(quote: Blockquote) {
  const first = quote.children[0];
  if (first?.type !== 'paragraph' || first.children[0]?.type !== 'text') return;
  const text = first.children[0];
  const m = text.value.match(HEAD);
  if (!m) return;
  // Highlights are kept by where words are in the note, so what's left of the text moves up with it.
  text.value = text.value.slice(m[0].length);
  if (text.position?.start.offset !== undefined) text.position.start.offset += m[0].length;

  // The rest of that line is the title; whatever follows it belongs to the box.
  const title: PhrasingContent[] = [];
  const rest: PhrasingContent[] = [];
  let inTitle = true;
  for (const node of first.children) {
    const cut = inTitle && node.type === 'text' ? node.value.indexOf('\n') : -1;
    if (cut < 0 || node.type !== 'text') {
      (inTitle ? title : rest).push(node);
      continue;
    }
    inTitle = false;
    const at = node.position?.start.offset;
    const after = { ...node, value: node.value.slice(cut + 1).trimStart() };
    if (node.position && at !== undefined) {
      // Counted from the end: the source has the quote's `> ` at the start of the line.
      const end = node.position.end;
      after.position = { start: { ...end, offset: end.offset! - after.value.length }, end };
      node.position = { ...node.position, end: { ...node.position.end, offset: at + cut } };
    }
    node.value = node.value.slice(0, cut);
    if (node.value) title.push(node);
    if (after.value) rest.push(after);
  }

  const type = m[1].toLowerCase();
  const folds = m[2] !== '';
  const shown = title.some((n) => n.type !== 'text' || n.value.trim());
  const head: Paragraph = {
    type: 'paragraph',
    children: shown ? title : [{ type: 'text', value: nice(type) }],
    data: { hName: folds ? 'summary' : 'div', hProperties: { className: ['callout-title'] } },
  };
  quote.children = [head, ...(rest.length > 0 ? [{ ...first, children: rest }] : []), ...quote.children.slice(1)];
  quote.data = {
    ...quote.data,
    hName: folds ? 'details' : 'div',
    hProperties: { className: ['callout', `callout-${type}`], ...(m[2] === '+' ? { open: true } : {}) },
  };
}

export function remarkCallouts() {
  const walk = (node: Parent) => {
    for (const child of node.children) {
      if (child.type === 'blockquote') convert(child);
      if ('children' in child) walk(child as unknown as Parent);
    }
  };
  return (tree: { children: RootContent[] }) => walk(tree);
}
