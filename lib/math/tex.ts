// The part of LaTeX that notes use, read into MathML, which browsers draw themselves.
// Obsidian writes math the same way ($x^2$), so a note's math works in both.

export type MathNode = { tag: string; attrs?: Record<string, string>; kids: MathNode[] } | { tag: string; attrs?: Record<string, string>; text: string };

const el = (tag: string, kids: MathNode[], attrs?: Record<string, string>): MathNode => ({ tag, kids, attrs });
const leaf = (tag: string, text: string, attrs?: Record<string, string>): MathNode => ({ tag, text, attrs });
const row = (kids: MathNode[]): MathNode => (kids.length === 1 ? kids[0] : el('mrow', kids));

const LETTERS: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ',
  lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  infty: '∞', partial: '∂', nabla: '∇', ell: 'ℓ', hbar: 'ℏ', emptyset: '∅', degree: '°', prime: '′', ldots: '…', dots: '…', cdots: '⋯', vdots: '⋮',
};
const UPRIGHT = new Set(['infty', 'degree', 'emptyset', 'ldots', 'dots', 'cdots', 'vdots', 'Gamma', 'Delta', 'Theta', 'Lambda', 'Xi', 'Pi', 'Sigma', 'Phi', 'Psi', 'Omega']);
const RELATIONS: Record<string, string> = {
  le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡', sim: '∼', cong: '≅', propto: '∝', to: '→', rightarrow: '→',
  leftarrow: '←', Rightarrow: '⇒', implies: '⟹', iff: '⟺', leftrightarrow: '↔', rightleftharpoons: '⇌', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆',
  ll: '≪', gg: '≫', perp: '⊥', parallel: '∥', mapsto: '↦',
};
const BINARY: Record<string, string> = { cdot: '⋅', times: '×', div: '÷', pm: '±', mp: '∓', cup: '∪', cap: '∩', circ: '∘', ast: '∗', star: '⋆' };
const FUNCTIONS = new Set([
  'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh', 'ln', 'log', 'exp', 'det', 'dim', 'gcd', 'deg',
]);
const LIMITS = new Set(['lim', 'max', 'min', 'sup', 'inf']);
const BIG: Record<string, string> = { sum: '∑', prod: '∏', int: '∫', iint: '∬', oint: '∮' };
const SPACES: Record<string, string> = { ',': '0.17em', ':': '0.22em', ';': '0.28em', ' ': '0.28em', quad: '1em', qquad: '2em', '!': '-0.17em' };
const FENCES: Record<string, string> = { langle: '⟨', rangle: '⟩', vert: '|', Vert: '‖', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', '{': '{', '}': '}', '|': '‖' };
const ACCENTS: Record<string, string> = { vec: '→', hat: '^', bar: '¯', overline: '¯', dot: '˙', ddot: '¨', tilde: '~' };

type Token = { kind: 'cmd' | 'char' | 'space'; v: string };

function tokens(src: string): Token[] {
  const out: Token[] = [];
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '\\') {
      const word = /^[A-Za-z]+/.exec(src.slice(i + 1))?.[0];
      if (word) {
        out.push({ kind: 'cmd', v: word });
        i += word.length;
      } else out.push({ kind: 'cmd', v: src[++i] ?? '' });
    } else if (/\s/.test(c)) {
      if (out[out.length - 1]?.kind !== 'space') out.push({ kind: 'space', v: ' ' });
    } else {
      const wide = String.fromCodePoint(src.codePointAt(i)!);
      out.push({ kind: 'char', v: wide });
      i += wide.length - 1;
    }
  }
  return out;
}

const relation = (v: string) => leaf('mo', v, { form: 'infix', lspace: '0.28em', rspace: '0.28em' });
const isRelation = (n: MathNode) => n.tag === 'mo' && n.attrs?.lspace === '0.28em';

class Reader {
  private i = 0;
  private t: Token[];
  constructor(t: Token[]) {
    this.t = t;
  }

  private skip() {
    while (this.t[this.i]?.kind === 'space') this.i++;
  }
  private peek(): Token | undefined {
    this.skip();
    return this.t[this.i];
  }
  private is(kind: Token['kind'], v: string) {
    const t = this.peek();
    return t?.kind === kind && t.v === v;
  }

  // One argument: a {group}, or the next single thing.
  private arg(): MathNode {
    if (this.is('char', '{')) {
      this.i++;
      const kids = this.list((t) => t.kind === 'char' && t.v === '}');
      this.i++;
      return row(kids);
    }
    return this.atom() ?? el('mrow', []);
  }

  private words(): string {
    if (!this.is('char', '{')) return '';
    this.i++;
    let out = '';
    for (let depth = 1; this.i < this.t.length; this.i++) {
      const t = this.t[this.i];
      if (t.kind === 'char' && t.v === '{') depth++;
      if (t.kind === 'char' && t.v === '}' && --depth === 0) break;
      out += t.v;
    }
    this.i++;
    return out;
  }

  private fence(): string {
    const t = this.peek();
    if (!t) return '';
    this.i++;
    return t.v === '.' ? '' : t.kind === 'cmd' ? FENCES[t.v] ?? t.v : t.v;
  }

  list(stop: (t: Token) => boolean): MathNode[] {
    const out: MathNode[] = [];
    for (;;) {
      const t = this.peek();
      if (!t || stop(t)) return out;
      const base = this.atom();
      if (!base) continue;
      // A minus with nothing before it to take away from belongs to what follows: x = −1.
      const before = out[out.length - 1];
      if ('text' in base && base.tag === 'mo' && /^[−+±∓]$/.test(base.text) && (!before || ('text' in before && before.tag === 'mo' && !/^[)\]⟩}!′″‴|]$/.test(before.text) && !before.attrs?.largeop))) {
        base.attrs = { ...base.attrs, form: 'prefix', lspace: '0', rspace: '0' };
      }
      out.push(this.scripts(base));
    }
  }

  private scripts(base: MathNode): MathNode {
    let sub: MathNode | null = null;
    let sup: MathNode | null = null;
    let primes = 0;
    for (;;) {
      if (this.is('char', '_') && !sub) {
        this.i++;
        sub = this.arg();
      } else if (this.is('char', '^') && !sup) {
        this.i++;
        sup = this.arg();
      } else if (this.is('char', "'") || this.is('char', '′')) {
        this.i++;
        primes++;
      } else break;
    }
    // Math fonts draw a prime already raised, so it goes beside the letter, not above it.
    if (primes) base = el('mrow', [base, leaf('mo', ['′', '″', '‴'][primes - 1] ?? '′'.repeat(primes), { form: 'postfix', lspace: '0', rspace: '0.06em', 'data-prime': '1' })]);
    if (!sub && !sup) return base;
    const over = base.attrs?.['data-limits'] === '1';
    const kids = [base, ...(sub ? [sub] : []), ...(sup ? [sup] : [])];
    if (over) return el(sub && sup ? 'munderover' : sub ? 'munder' : 'mover', kids);
    return el(sub && sup ? 'msubsup' : sub ? 'msub' : 'msup', kids);
  }

  private atom(): MathNode | null {
    const t = this.peek();
    if (!t) return null;
    this.i++;
    return t.kind === 'cmd' ? this.command(t.v) : this.char(t.v);
  }

  private char(c: string): MathNode {
    if (c === '{') {
      const kids = this.list((t) => t.kind === 'char' && t.v === '}');
      this.i++;
      return row(kids);
    }
    if (/[0-9]/.test(c)) {
      let n = c;
      while (this.t[this.i]?.kind === 'char' && (/[0-9]/.test(this.t[this.i].v) || (/[.,]/.test(this.t[this.i].v) && /[0-9]/.test(this.t[this.i + 1]?.v ?? '')))) n += this.t[this.i++].v;
      return leaf('mn', n);
    }
    if (c === '-' || c === '−') return leaf('mo', '−');
    if (c === '+') return leaf('mo', '+');
    if (c === '*') return leaf('mo', '∗');
    if ('=<>'.includes(c) || Object.values(RELATIONS).includes(c)) return relation(c);
    if ('()[]'.includes(c)) return leaf('mo', c, { stretchy: 'false' });
    if (c === '|') return leaf('mo', '|', { stretchy: 'false', lspace: '0.05em', rspace: '0.05em' });
    if (c === '/') return leaf('mo', '/', { lspace: '0.05em', rspace: '0.05em' });
    if (',;:!?.'.includes(c)) return leaf('mo', c, c === '!' ? { lspace: '0', rspace: '0' } : undefined);
    if (c === '&') return el('mrow', []);
    if (/\p{L}/u.test(c)) return leaf('mi', c);
    return leaf('mo', c);
  }

  private command(name: string): MathNode {
    if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
      const kids = [this.arg(), this.arg()];
      return el('mfrac', kids, name === 'tfrac' ? { displaystyle: 'false', scriptlevel: '0' } : undefined);
    }
    if (name === 'sqrt') {
      if (this.is('char', '[')) {
        this.i++;
        const degree = row(this.list((t) => t.kind === 'char' && t.v === ']'));
        this.i++;
        return el('mroot', [this.arg(), degree]);
      }
      return el('msqrt', [this.arg()]);
    }
    if (name === 'text' || name === 'mathrm' || name === 'operatorname' || name === 'textbf') return leaf('mtext', this.words().replace(/^ | $/g, '\u00a0'));
    if (name === 'mathbf' || name === 'boldsymbol') return el('mstyle', [this.arg()], { style: 'font-weight:bold' });
    if (name === 'left') {
      const open = this.fence();
      const kids = this.list((t) => t.kind === 'cmd' && t.v === 'right');
      this.i++;
      const close = this.fence();
      const side = (v: string, form: string) => (v ? [leaf('mo', v, { stretchy: 'true', form, fence: 'true' })] : []);
      return el('mrow', [...side(open, 'prefix'), ...kids, ...side(close, 'postfix')]);
    }
    if (name === 'begin') return this.table(this.words());
    if (name in ACCENTS) return el('mover', [this.arg(), leaf('mo', ACCENTS[name], { stretchy: name === 'overline' ? 'true' : 'false' })], { accent: 'true' });
    if (name in BIG) return leaf('mo', BIG[name], { largeop: 'true', movablelimits: 'false', ...(name === 'sum' || name === 'prod' ? { 'data-limits': '1' } : {}) });
    if (LIMITS.has(name)) return leaf('mo', name, { form: 'prefix', movablelimits: 'false', lspace: '0', rspace: '0.17em', 'data-limits': '1' });
    if (FUNCTIONS.has(name)) return leaf('mo', name, { form: 'prefix', lspace: '0.12em', rspace: '0.12em' });
    if (name in LETTERS) return leaf('mi', LETTERS[name], UPRIGHT.has(name) ? { mathvariant: 'normal' } : undefined);
    if (name in RELATIONS) return relation(RELATIONS[name]);
    if (name in BINARY) return leaf('mo', BINARY[name], { form: 'infix' });
    if (name in SPACES) return el('mspace', [], { width: SPACES[name] });
    if (name in FENCES) return leaf('mo', FENCES[name], { stretchy: 'false' });
    if (name === '\\') return el('mspace', [], { width: '1em' });
    if ('%$#&_'.includes(name)) return leaf('mi', name, { mathvariant: 'normal' });
    return leaf('mtext', `\\${name}`);
  }

  // \begin{cases}, \begin{aligned}, \begin{pmatrix}...
  private table(name: string): MathNode {
    const rows: MathNode[][] = [[]];
    for (;;) {
      const cell = this.list((t) => (t.kind === 'char' && t.v === '&') || (t.kind === 'cmd' && (t.v === '\\' || t.v === 'end')));
      rows[rows.length - 1].push(el('mtd', cell, { style: `text-align:${name === 'aligned' ? (rows[rows.length - 1].length % 2 ? 'left' : 'right') : name === 'cases' ? 'left' : 'center'}` }));
      const t = this.peek();
      if (!t) break;
      this.i++;
      if (t.v === '\\') rows.push([]);
      else if (t.v === 'end') {
        this.words();
        break;
      }
    }
    const body = el('mtable', rows.filter((r) => r.some((c) => 'kids' in c && c.kids.length)).map((r) => el('mtr', r)));
    const [open, close] = { cases: ['{', ''], pmatrix: ['(', ')'], bmatrix: ['[', ']'], vmatrix: ['|', '|'] }[name] ?? ['', ''];
    return el('mrow', [...(open ? [leaf('mo', open, { stretchy: 'true', form: 'prefix' })] : []), body, ...(close ? [leaf('mo', close, { stretchy: 'true', form: 'postfix' })] : [])]);
  }
}

// How wide it is, very roughly, in characters.
function width(n: MathNode): number {
  if ('text' in n) return n.text.length;
  if (n.tag === 'mfrac' || n.tag === 'munderover' || n.tag === 'munder') return Math.max(1, ...n.kids.map(width));
  return n.kids.reduce((s, k) => s + width(k), 0);
}

// The formula as pieces a line may break between: before each =, < or →, and in a long piece
// before its + and − too. Browsers never break a line inside a formula by themselves.
export function texPieces(src: string): MathNode[][] {
  const nodes = new Reader(tokens(src)).list(() => false);
  const cut = (list: MathNode[], at: (n: MathNode, i: number) => boolean) => {
    const out: MathNode[][] = [[]];
    list.forEach((n, i) => {
      if (at(n, i) && out[out.length - 1].length) out.push([]);
      out[out.length - 1].push(n);
    });
    return out;
  };
  // Never inside brackets: they'd be left open at the end of a line.
  let depth = 0;
  const top = new Map<MathNode, boolean>();
  for (const n of nodes) {
    if ('text' in n && n.tag === 'mo' && '([⟨'.includes(n.text)) depth++;
    top.set(n, depth === 0);
    if ('text' in n && n.tag === 'mo' && ')]⟩'.includes(n.text)) depth--;
  }
  return cut(nodes, (n) => top.get(n)! && isRelation(n)).flatMap((piece) =>
    piece.reduce((s, n) => s + width(n), 0) < 18
      ? [piece]
      : cut(piece, (n, i) => i > 1 && top.get(n)! && 'text' in n && n.tag === 'mo' && (n.text === '+' || n.text === '−') && !isRelation(piece[i - 1])).map((p, i) =>
          i && 'text' in p[0] ? [{ ...p[0], attrs: { ...p[0].attrs, form: 'infix' } }, ...p.slice(1)] : p,
        ),
  );
}

// ---- As plain text, for places that show words only (search, flashcards' matching games) ----

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', n: 'ⁿ', x: 'ˣ', '−': '⁻', '+': '⁺' };
const simple = (s: string) => /^[^\s+−=/]+$/.test(s);
const wrap = (s: string) => (simple(s) || /^\(.*\)$/.test(s) ? s : `(${s})`);

function plain(n: MathNode): string {
  if ('text' in n) return n.attrs?.lspace === '0.28em' || (n.tag === 'mo' && (n.text === '+' || n.text === '−')) ? ` ${n.text} ` : n.attrs?.form === 'prefix' && /^[a-z]/.test(n.text) ? `${n.text} ` : n.text;
  const k = n.kids.map((c) => plain(c).trim());
  switch (n.tag) {
    case 'mfrac':
      return `${wrap(k[0])}/${wrap(k[1])}`;
    case 'msqrt':
      return `√${wrap(k[0])}`;
    case 'mroot':
      return `${k[1]}√${wrap(k[0])}`;
    case 'msup':
      return /^′+$/.test(k[1]) || [...k[1]].every((c) => c in SUP) ? k[0] + [...k[1]].map((c) => SUP[c] ?? c).join('') : `${k[0]}^${wrap(k[1])}`;
    case 'msub':
      return `${k[0]}_${wrap(k[1])}`;
    case 'munder':
      return `${k[0]} ${k[1]} `;
    case 'msubsup':
    case 'munderover':
      return `${k[0]} from ${k[1]} to ${k[2]} `;
    case 'mspace':
      return ' ';
    default:
      return n.kids.map(plain).join('');
  }
}

export const texToPlain = (src: string) => plain(el('mrow', new Reader(tokens(src)).list(() => false))).replace(/\s+/g, ' ').replace(/([([]) /g, '$1').trim();
