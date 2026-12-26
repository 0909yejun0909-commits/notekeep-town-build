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

// A loop the way a quick hand draws one: it leans, wobbles, goes round once and a bit (or nearly
// twice), misses its own start and flicks away at the end. The same seed always draws the same loop.
export function ringPath(w: number, h: number, seed = 1): string {
  let s = (seed * 2654435761) >>> 0 || 1;
  const rnd = (lo: number, hi: number) => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return lo + (s / 4294967296) * (hi - lo);
  };
  for (let i = 0; i < 4; i++) rnd(0, 1);
  const turns = rnd(0, 1) < 0.55 ? rnd(1.12, 1.3) : rnd(1.75, 2.05);
  const lean = rnd(-0.42, -0.08);
  const start = rnd(-1.5, -0.7);
  const [p2, p3] = [rnd(0, 6.28), rnd(0, 6.28)];
  const [a2, a3] = [rnd(0.05, 0.1), rnd(0.025, 0.055)];
  const [driftX, driftY] = [rnd(-0.07, 0.07), rnd(-0.06, 0.08)];
  const grow = rnd(0.1, 0.2);
  const n = Math.round(turns * 9);
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const angle = start - t * turns * 2 * Math.PI;
    const flick = i === n ? 0.13 : 0;
    const r = 0.92 - grow / 2 + grow * t + flick + a2 * Math.sin(2 * angle + p2) + a3 * Math.sin(3 * angle + p3 + 2 * t) + rnd(-0.022, 0.022);
    const [x, y] = [Math.cos(angle) * r, Math.sin(angle) * r * 0.94];
    return [
      w * (0.5 + 0.5 * (x * Math.cos(lean) - y * Math.sin(lean) + driftX * (t - 0.5) * 2)),
      h * (0.5 + 0.5 * (x * Math.sin(lean) + y * Math.cos(lean) + driftY * (t - 0.5) * 2)),
    ];
  });
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(n, i + 2)]];
    d += ` C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d;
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

function rightChoice(root: Element, answer: HTMLElement): { letter: Range; words: Range; seed: number } | null {
  const body = [...answer.children].filter((c) => c.tagName !== 'SUMMARY');
  const first = body[0]?.firstElementChild;
  const letter = answerLetter(readText(body).text, first?.tagName === 'STRONG' ? (first.textContent ?? '') : '');
  if (!letter) return null;
  const { text, spots } = readText(questionOf(root, answer));
  const choice = choicesIn(text).find((c) => c.letter === letter);
  if (!choice) return null;
  const words = choice.from + 2 + text.slice(choice.from + 2).search(/\S/);
  let seed = 7;
  for (const c of text) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  return { letter: rangeOf(spots, choice.from, choice.from + 1), words: rangeOf(spots, words, choice.to), seed };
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

// Where a letter's ink is, up and down: an "a" sits lower in its line than a "b".
let ruler: CanvasRenderingContext2D | null = null;
function inkMiddle(range: Range, r: DOMRect, k: number): number {
  const el = range.startContainer.parentElement;
  ruler ??= document.createElement('canvas').getContext('2d');
  if (!el || !ruler) return r.top + r.height / 2;
  const css = getComputedStyle(el);
  ruler.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
  const m = ruler.measureText(range.toString());
  const [up, down] = [m.fontBoundingBoxAscent * k, m.fontBoundingBoxDescent * k];
  const baseline = r.top + (r.height - up - down) / 2 + up;
  return baseline - ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * k;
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
    // Around the letter alone; its bracket is left outside.
    const size = l.h * 0.86;
    const ring = { x: l.x + l.w / 2 - size / 2, y: (inkMiddle(right.letter, letter, k) - o.top) / k - size / 2 };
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
    path.setAttribute('d', ringPath(size, size, right.seed));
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
