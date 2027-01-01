const PHOTO_EXT = /\.(png|jpe?g|gif|webp|svg|bmp|avif|heic|heif)$/i;

export const extOfPhoto = (name: string): string => PHOTO_EXT.exec(name)?.[1].toLowerCase() ?? '';

// What a photo is called: its own name, or the note's where it only has the one a browser gives to
// anything pasted.
export function photoTitle(fileName: string, noteTitle: string): string {
  const own = fileName.replace(/\.[^.]*$/, '').trim();
  return !own || /^(image|img|blob|unnamed|download|photo|picture)$/i.test(own) ? `${noteTitle} photo` : own;
}
