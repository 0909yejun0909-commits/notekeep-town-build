// Tables and formulas don't wrap the way words do, so one too wide for its page would run over
// the edge. Each is made smaller until it fits; a table that still doesn't may break its words.

const SMALLEST = 0.72;

// The width inside a box. The book's pages are the columns of one wide box: there it's one page's.
function roomIn(box: HTMLElement): number {
  const css = getComputedStyle(box);
  const inside = box.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
  const pages = parseInt(css.columnCount) || 1;
  return (inside - (pages - 1) * (parseFloat(css.columnGap) || 0)) / pages;
}

export function fitPage(root: HTMLElement) {
  for (const table of root.querySelectorAll('table')) {
    table.style.fontSize = '';
    table.classList.remove('note-tight');
    const room = roomIn(table.parentElement as HTMLElement);
    if (!room || table.offsetWidth <= room + 1) continue;
    const size = parseFloat(getComputedStyle(table).fontSize);
    for (const k of [0.94, 0.88, 0.82, 0.77, SMALLEST]) {
      table.style.fontSize = `${size * k}px`;
      if (table.offsetWidth <= room + 1) break;
    }
    if (table.offsetWidth > room + 1) table.classList.add('note-tight');
  }
  // Chrome leaves room beside a square root for the tallest one there is; inner ones first.
  for (const root2 of Array.from(root.querySelectorAll<MathMLElement>('.note-math msqrt')).reverse()) {
    root2.style.marginRight = '';
    const inside = root2.lastElementChild?.getBoundingClientRect();
    const gap = inside?.width ? root2.getBoundingClientRect().right - inside.right : 0;
    if (gap > 0.5) root2.style.marginRight = `${-gap / parseFloat(getComputedStyle(root2).fontSize)}em`;
  }
  for (const span of root.querySelectorAll<HTMLElement>('.note-math')) {
    span.style.fontSize = '';
    const box = span.parentElement?.closest<HTMLElement>('p, li, td, th, h1, h2, h3, h4, summary, .rn-t, .callout');
    // A table cell grows to hold its formula, and the table has been fitted already.
    if (!box || box.matches('td, th')) continue;
    const room = roomIn(box);
    const widest = Math.max(...Array.from(span.querySelectorAll('math'), (m) => m.getBoundingClientRect().width));
    if (room > 0 && widest > room) span.style.fontSize = `${Math.max(0.6, (room / widest) * 0.99)}em`;
  }
}
