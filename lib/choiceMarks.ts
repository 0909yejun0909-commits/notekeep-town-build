// Opening the answer under a multiple-choice question marks the right choice on the page: a pencil
// ring around its letter, then a highlighter across it. The marks are drawn on a layer over the
// page, so the note's own text is never touched (the editor keeps the page's DOM to itself).

export type Choice = { letter: string; from: number; to: number };

const LINE = /^[ \t]*(?:[•–-][ \t]*)?([a-eA-E])[).][ \t]*(?=\S)/;

// The lettered choices nearest the end of the text (a, b, c... each on a line of its own).
export function choicesIn(text: string): Choice[] {
  let run: Choice[] = [];
  let best: Choice[] = [];
  let at = 0;
  for (const line of text.split('\n')) {
    const m = line.match(LINE);
    if (m) {
      const from = at + m[0].search(/[a-eA-E]/);
      const letter = m[1].toLowerCase();
      const next = String.fromCharCode(97 + run.length);
      if (letter === 'a') run = [];
      if (letter === 'a' || letter === next) run.push({ letter, from, to: at + line.trimEnd().length });
      else run = [];
      if (run.length >= 2) best = run;
    }
    at += line.length + 1;
  }
  return best;
}

// The letter an answer opens with ("b) mitosis. Because...", "B."), or null when it isn't one
// choice: words, or a set of answers lettered a), b), c).
export function answerLetter(text: string, bold = ''): string | null {
  const lines = text.split('\n').filter((l) => l.trim());
  const m = lines[0]?.match(/^\s*([a-eA-E])[).]{1,2}(?=\s|$)/);
  const letter = m?.[1] ?? (/^[a-eA-E]$/.test(bold.trim()) && lines[0]?.trimStart().match(/^[a-eA-E](?=[,:;]|\s*$)/) ? bold.trim() : null);
  if (!letter || lines.slice(1).some((l) => LINE.test(l))) return null;
  return letter.toLowerCase();
}

// A loop drawn by hand: not quite round, and its end runs past its start.
export function ringPath(w: number, h: number): string {
  const p = (x: number, y: number) => `${(x * w).toFixed(1)} ${(y * h).toFixed(1)}`;
  return `M${p(0.68, 0.07)} C${p(0.34, -0.03)} ${p(0.03, 0.2)} ${p(0.04, 0.53)} C${p(0.05, 0.86)} ${p(0.36, 1.0)} ${p(0.6, 0.95)} C${p(0.88, 0.9)} ${p(1.0, 0.66)} ${p(0.95, 0.4)} C${p(0.9, 0.14)} ${p(0.66, 0.02)} ${p(0.4, 0.1)}`;
}

const BLOCKS = 'p, li, div, tr, blockquote, h1, h2, h3, h4, summary';

type Spot = { node: Text; at: number };

// An element's text with its line breaks, and where each piece of it is on the page.
function readText(els: Element[]): { text: string; spots: Spot[] } {
  let text = '';
  const spots: Spot[] = [];
  const line = () => {
    if (text && !text.endsWith('\n')) text += '\n';
  };
  const walk = (node: Node) => {
    if (node instanceof Text) {
      if (!node.data) return;
      spots.push({ node, at: text.length });
      text += node.data;
      return;
    }
    if (!(node instanceof Element)) return;
    if (node.tagName === 'BR') return void (text += '\n');
    const block = node.matches(BLOCKS);
    if (block) line();
    node.childNodes.forEach(walk);
    if (block) line();
  };
  els.forEach((el) => {
    line();
    walk(el);
  });
  return { text, spots };
}

function rangeOf(spots: Spot[], from: number, to: number): Range {
  const range = document.createRange();
  const at = (offset: number) => {
    let i = spots.length - 1;
    while (i > 0 && spots[i].at > offset) i--;
    return [spots[i].node, Math.min(offset - spots[i].at, spots[i].node.length)] as const;
  };
  range.setStart(...at(from));
  const [end, n] = at(to - 1);
  range.setEnd(end, Math.min(n + 1, end.length));
  return range;
}

// The question an answer belongs to: what's between it and the answer or heading before it.
function questionOf(root: Element, answer: Element): Element[] {
  let el: Element = answer;
  while (el.parentElement && el.parentElement !== root) el = el.parentElement;
  const out: Element[] = [];
  for (let prev = el.previousElementSibling; prev; prev = prev.previousElementSibling) {
    if (prev.matches('details, h1, h2, h3, h4, hr') || prev.querySelector('details, h1, h2, h3, h4, hr')) break;
    out.unshift(prev);
  }
  return out;
}

function rightChoice(root: Element, answer: HTMLElement): { letter: Range; words: Range } | null {
  const body = [...answer.children].filter((c) => c.tagName !== 'SUMMARY');
  const first = body[0]?.firstElementChild;
  const letter = answerLetter(readText(body).text, first?.tagName === 'STRONG' ? (first.textContent ?? '') : '');
  if (!letter) return null;
  const { text, spots } = readText(questionOf(root, answer));
  const choice = choicesIn(text).find((c) => c.letter === letter);
  if (!choice) return null;
  const words = choice.from + 2 + text.slice(choice.from + 2).search(/\S/);
  return { letter: rangeOf(spots, choice.from, choice.from + 2), words: rangeOf(spots, words, choice.to) };
}

type Box = { x: number; y: number; w: number; h: number };

// A range's lines, each as one box.
function linesOf(range: Range): DOMRect[] {
  const out: DOMRect[] = [];
  for (const r of range.getClientRects()) {
    if (r.width < 0.5 || r.height < 4) continue;
    const i = out.findIndex((o) => Math.min(o.bottom, r.bottom) - Math.max(o.top, r.top) > 0.4 * Math.min(o.height, r.height));
    if (i < 0) {
      out.push(r);
      continue;
    }
    const o = out[i];
    const [x, y] = [Math.min(o.left, r.left), Math.min(o.top, r.top)];
    out[i] = new DOMRect(x, y, Math.max(o.right, r.right) - x, Math.max(o.bottom, r.bottom) - y);
  }
  return out.sort((a, b) => a.top - b.top);
}

const SVG = 'http://www.w3.org/2000/svg';

// Watches a page for answers being opened, until the returned function is called.
export function watchChoices(root: HTMLElement): () => void {
  const parent = root.parentElement;
  if (!parent) return () => {};
  const layer = document.createElement('div');
  layer.className = 'choice-marks';
  layer.setAttribute('aria-hidden', 'true');
  const marks = new Map<HTMLElement, HTMLElement>();

  // Marks off the spread being read wait to be drawn until it's turned to.
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) e.target.classList.add('drawn');
  });

  const place = (answer: HTMLElement, mark: HTMLElement) => {
    const right = rightChoice(root, answer);
    mark.replaceChildren();
    if (!right) return;
    const o = layer.getBoundingClientRect();
    const k = o.width / layer.offsetWidth || 1;
    const box = (r: DOMRect): Box => ({ x: (r.left - o.left) / k, y: (r.top - o.top) / k, w: r.width / k, h: r.height / k });
    const letter = linesOf(right.letter)[0];
    if (!letter) return;
    const l = box(letter);
    // Round, and centred on the letter rather than on the letter and its bracket.
    const size = Math.max(l.h, l.w) * 1.28;
    const ring = { x: l.x + l.w * 0.46 - size / 2, y: l.y + l.h / 2 - size / 2 };
    Object.assign(mark.style, { left: `${ring.x}px`, top: `${ring.y}px`, width: `${size}px`, height: `${size}px` });

    linesOf(right.words).forEach((r, i) => {
      const b = box(r);
      const swipe = document.createElement('span');
      swipe.className = 'choice-swipe';
      Object.assign(swipe.style, { left: `${b.x - ring.x - 3}px`, top: `${b.y - ring.y + b.h * 0.06}px`, width: `${b.w + 7}px`, height: `${b.h * 0.9}px`, animationDelay: `${560 + i * 260}ms` });
      mark.appendChild(swipe);
    });
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', ringPath(size, size));
    path.setAttribute('pathLength', '1');
    svg.appendChild(path);
    mark.appendChild(svg);
  };

  const mirror = () => {
    layer.style.transform = root.style.transform;
  };
  let frame = 0;
  const again = () => {
    cancelAnimationFrame(frame);
    // Two frames: the page fits its tables and counts its pages in the first.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        mirror();
        for (const [answer, mark] of marks) {
          if (answer.isConnected && root.contains(answer)) {
            const drawn = mark.classList.contains('drawn');
            place(answer, mark);
            mark.classList.toggle('still', drawn);
          } else {
            seen.unobserve(mark);
            mark.remove();
            marks.delete(answer);
          }
        }
        for (const mark of marks.values()) seen.observe(mark);
      });
    });
  };

  const onToggle = (e: Event) => {
    const answer = e.target as HTMLDetailsElement;
    if (!(answer instanceof HTMLDetailsElement)) return;
    const mark = marks.get(answer);
    if (answer.open && !mark && answer.matches('.callout-answer') && rightChoice(root, answer)) {
      if (!layer.isConnected) {
        if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
        root.after(layer);
      }
      const fresh = document.createElement('div');
      fresh.className = 'choice-mark';
      marks.set(answer, fresh);
      layer.appendChild(fresh);
    } else if (!answer.open && mark) {
      seen.unobserve(mark);
      mark.remove();
      marks.delete(answer);
    }
    if (marks.size > 0) again();
  };
  const moved = () => marks.size > 0 && again();

  root.addEventListener('toggle', onToggle, true);
  root.addEventListener('input', moved);
  const turned = new MutationObserver(() => {
    mirror();
  });
  turned.observe(root, { attributes: true, attributeFilter: ['style'] });
  const resized = new ResizeObserver(moved);
  resized.observe(root);
  return () => {
    cancelAnimationFrame(frame);
    root.removeEventListener('toggle', onToggle, true);
    root.removeEventListener('input', moved);
    turned.disconnect();
    resized.disconnect();
    seen.disconnect();
    layer.remove();
  };
}
