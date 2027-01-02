// A picture's size in a note is written as Obsidian does it, its width after a last bar: ![[photo.png|300]], or
// ![[photo.png|The caption|300]], or ![The caption|300](photo.png).

export const MIN_PHOTO = 60;
const SIZE = /^\s*(\d{1,4})(?:x\d{1,4})?\s*$/;

// What's after a picture's name: its caption ('' for none) and its width (null: as big as it fits).
export function splitSize(words: string | undefined): { caption: string; width: number | null } {
  const parts = (words ?? '').split('|');
  const size = SIZE.exec(parts[parts.length - 1]);
  if (!size || Number(size[1]) === 0) return { caption: words ?? '', width: null };
  return { caption: parts.slice(0, -1).join('|'), width: Number(size[1]) };
}

// A picture as written in the note, its name, its words and what puts them back together.
function partsOf(src: string): { words: string; join: (words: string) => string; target: string } | null {
  const wiki = /^!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]$/.exec(src);
  if (wiki) return { target: wiki[1], words: wiki[2] ?? '', join: (w) => `![[${wiki[1]}${w ? `|${w}` : ''}]]` };
  const plain = /^!\[([^\]]*)\]\(([^)\s]+)([^)]*)\)$/.exec(src);
  return plain && { target: plain[2], words: plain[1], join: (w) => `![${w}](${plain[2]}${plain[3]})` };
}

export function pictureOf(src: string): { target: string; caption: string; width: number | null } | null {
  const p = partsOf(src);
  return p && { target: p.target, ...splitSize(p.words) };
}

// The same picture at another width; null is back to as big as it fits.
export function resized(src: string, width: number | null): string {
  const p = partsOf(src);
  if (!p) return src;
  const { caption } = splitSize(p.words);
  return p.join([caption, width === null ? '' : String(Math.round(width))].filter(Boolean).join('|'));
}
