// Study cards pulled out of a note's own structure: `term :: definition` lines, Q:/A: pairs,
// `- term: definition` bullets, ==highlights== (fill in the blank), and a heading with no other
// cards under it paired with the first sentence of its paragraph. No AI.

import { MATH_IN_TEXT, plainMath } from './noteMath';

export type Card = {
  id: string;
  noteId: string;
  noteTitle: string;
  roomId: string;
  kind: 'pair' | 'cloze';
  front: string;
  back: string;
  // A heading with the first sentence under it: something to read back, but seldom a term and its meaning.
  loose?: boolean;
  // Written as a term on purpose: in bold, or as "term :: meaning". The best thing to be quizzed on.
  term?: boolean;
  // Written as a card on purpose: "term :: meaning", or Q: and A:.
  typed?: boolean;
  // A question from the world's own bank (lib/questionBank.ts): the answers that aren't right.
  wrong?: string[];
};

export type CardSource = { id: string; title: string; roomId: string };

export const MAX_FRONT = 80;
const MAX_HEADING_BACK = 160;

const LIST = /^(?:[-*+]|\d+[.)])\s+/;
const TASK = /^(?:[-*+]|\d+[.)])\s+\[.\]/;
const URL_RE = /\bhttps?:\/\//i;

function body(md: string): string[] {
  const text = md
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .replace(/^---\n[\s\S]*?\n(?:---|\.\.\.)(?:\n|$)/, '')
    .replace(/%%[\s\S]*?(?:%%|$)/g, '')
    .replace(/<!--[\s\S]*?(?:-->|$)/g, '');
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*(```|~~~)/);
    if (m) {
      fence = fence === null ? m[1] : fence === m[1] ? null : fence;
      out.push('');
    } else out.push(fence === null ? line : '');
  }
  return out;
}

// A note's formulas, set aside while it's taken apart: a minus sign, colon, * or _ in one means nothing here.
let math: string[] = [];
const setAside = (text: string) => text.replace(MATH_IN_TEXT, (m) => `\u0001${math.push(m) - 1}\u0001`);

function clean(text: string): string {
  return setAside(text)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/!\[\[[^\]]*\]\]/g, '')
    .replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, '$2')
    .replace(/\[\[([^\]]*)\]\]/g, (_, l: string) => l.split('#').pop()!)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/==([^=]+)==/g, '$1')
    .replace(/(\*\*|__|~~)(.+?)\1/g, '$2')
    .replace(/(^|[^\w*])[*_]([^*_]+)[*_](?=[^\w*]|$)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\u0001(\d+)\u0001/g, (_, n: string) => math[+n]);
}

function firstSentence(para: string): string {
  const s = para.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? para;
  return s.length <= MAX_HEADING_BACK ? s : `${s.slice(0, MAX_HEADING_BACK - 1).trimEnd()}…`;
}

function pairOf(front: string, back: string): [string, string] | null {
  const f = clean(front);
  const b = clean(back);
  if (!f || !b || plainMath(f).length > MAX_FRONT || f.toLowerCase() === b.toLowerCase() || /^https?:\/\/\S+$/i.test(b)) return null;
  return [f, b];
}

// Labels in a list that aren't terms to learn.
const LABEL = /^(answer|why|why it.?s remembered|works well|could be better|check|note|tip|hint|example|for example|start|end|after|before|then|first|second|third|next|finally|step \d+|part [a-d]|source|sources|remember|warning|common mistakes?|yes|no|true|false|so|up|down|left|right|top|bottom|middle|here|there|inside|outside|[a-e]|\d+)$/i;

// Headings that only say what part of a page this is.
const PART = /^(solutions?|answers?( key)?|examples?|practice|warm.?up|(unit |mixed |practice )*(test|quiz)|(quiz|(unit |mixed )?(practice )?test|free response|multiple choice|short answer|long essay)\b.*\b(points?|questions?|minutes)|mixed practice( test)?|step \d.*|try (it|this|these).*)$/i;

const BOLD_TERM = /^(\*\*|__)[^*_]+(:\1|\1:)\s/;

function bulletPair(line: string): [string, string] | null {
  if (!LIST.test(line) || TASK.test(line)) return null;
  // "**Term:** meaning" is the same as "**Term**: meaning".
  const item = line.replace(LIST, '').replace(/^(\*\*|__)([^*_]+?):\1\s+/, '$1$2$1: ');
  const m = item.match(/^(.+?)(?::\s+|\s[-–—]\s)(.+)$/);
  if (!m || URL_RE.test(m[1]) || /^https?$/i.test(m[1].trim()) || LABEL.test(m[1].replace(/[*_]/g, '').trim())) return null;
  // The dash was in the middle of something in bold: not a term and its meaning.
  if ((m[1].split('**').length - 1) % 2) return null;
  return pairOf(m[1], m[2]);
}

function clozes(line: string): Array<[string, string]> {
  const text = line.replace(LIST, '');
  const out: Array<[string, string]> = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    const answers = [...sentence.matchAll(/==([^=]+)==/g)].map((m) => clean(m[1]));
    if (answers.length === 0 || answers.some((a) => !a)) continue;
    const front = clean(sentence.replace(/==([^=]+)==/g, '\u0000')).replace(/\u0000/g, '____');
    if (front.replace(/____/g, '').trim()) out.push([front, answers.join(', ')]);
  }
  return out;
}

export function extractCards(src: CardSource, md: string): Card[] {
  const found: Array<['pair' | 'cloze', string, string, ('loose' | 'term')?, boolean?]> = [];
  math = [];
  const lines = body(md).map(setAside);
  let section: { heading: string; cards: number; para: string[]; paraDone: boolean } | null = null;

  const closeSection = () => {
    if (section && section.cards === 0 && section.para.length > 0 && !PART.test(clean(section.heading))) {
      const sentence = firstSentence(clean(section.para.join(' ')));
      // "Order of tests to try:" only introduces the list below it.
      const pair = sentence.endsWith(':') || sentence.length < 8 ? null : pairOf(section.heading, sentence);
      if (pair) found.push(['pair', ...pair, 'loose']);
    }
  };
  const add = (kind: 'pair' | 'cloze', pair: [string, string] | null, term = false, typed = false) => {
    if (!pair) return false;
    found.push([kind, ...pair, term ? 'term' : undefined, typed]);
    if (section) section.cards++;
    return true;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const heading = line.match(/^#{1,6}\s+(.+)$/);
    if (heading) {
      closeSection();
      section = { heading: heading[1], cards: 0, para: [], paraDone: false };
      continue;
    }
    if (!line) {
      if (section && section.para.length > 0) section.paraDone = true;
      continue;
    }
    if (section && section.para.length > 0 && !section.paraDone && !LIST.test(line)) {
      section.para.push(line);
    }

    const colon = line.replace(LIST, '').match(/^(.+?)\s*::\s*(.+)$/);
    if (colon && add('pair', pairOf(colon[1], colon[2]), true, true)) continue;

    const q = line.replace(LIST, '').match(/^Q:\s*(.+)$/i);
    const a = lines[i + 1]?.trim().replace(LIST, '').match(/^A:\s*(.+)$/i);
    if (q && a && add('pair', pairOf(q[1], a[1]), false, true)) {
      i++;
      continue;
    }

    if (add('pair', bulletPair(line), BOLD_TERM.test(line.replace(LIST, '')))) continue;

    const cl = clozes(line);
    if (cl.length > 0) {
      for (const c of cl) add('cloze', c);
      continue;
    }

    if (section && section.para.length === 0 && !section.paraDone && !LIST.test(line) && !line.startsWith('>') && !line.startsWith('|')) {
      section.para.push(line);
    }
  }
  closeSection();
  // The page's own title only stands in for a term when the note has little else to ask.
  if (found.length > 3) {
    const own = found.findIndex(([, front]) => front.toLowerCase() === src.title.toLowerCase());
    if (own >= 0) found.splice(own, 1);
  }

  const seen = new Set<string>();
  const cards: Card[] = [];
  for (const [kind, front, back, how] of found) {
    const key = front.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cards.push({ id: `${src.id}#${cards.length}`, noteId: src.id, noteTitle: src.title, roomId: src.roomId, kind, front, back, ...(how ? { [how]: true } : {}) });
  }
  return cards;
}
