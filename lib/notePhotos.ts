'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { VaultHandle } from './types';
import { extOfPhoto, photoTitle } from './photoNames';

// Photos put into notes: pasted, dropped in or picked. Each is saved as a file beside its note and shown there
// with ![[name]], as Obsidian does.

export const PHOTO_ACCEPT = 'image/*,.heic,.heif';
const MAX_SIDE = 2000;
const KEEP_BYTES = 1.5 * 1024 * 1024;
const MAX_BYTES = 50 * 1024 * 1024;
// Kept as they are: drawn again, one would stop moving and the other would blur.
const AS_IS: Record<string, string> = { 'image/gif': 'gif', 'image/svg+xml': 'svg' };
const MAX_AS_IS = 10 * 1024 * 1024;

const isPhoto = (f: File) => f.type.startsWith('image/') || extOfPhoto(f.name) !== '';
export const photosAmong = (files: Iterable<File> | null | undefined): File[] => [...(files ?? [])].filter(isPhoto);

// Made a sensible size for a note: a phone's photos are far bigger than a page. Drawing it again also leaves out
// what a camera writes in the file, like where it was taken.
async function preparePhoto(file: File): Promise<{ data: Blob; ext: string }> {
  if (file.size > MAX_BYTES) throw new Error(`"${file.name}" is too big. Photos can be up to 50 MB.`);
  const asIs = AS_IS[file.type];
  if (asIs) {
    if (file.size > MAX_AS_IS) throw new Error(`"${file.name}" is too big. This kind of picture can be up to 10 MB.`);
    return { data: file, ext: asIs };
  }
  const picture = await createImageBitmap(file).catch(() => null);
  if (!picture) {
    throw new Error(
      /^hei[cf]$/.test(extOfPhoto(file.name)) || /hei[cf]/.test(file.type)
        ? "This browser can't open HEIC photos from an iPhone. Save it as a JPG first, or paste a screenshot of it."
        : `"${file.name}" couldn't be opened as a photo.`,
    );
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
  const jpeg = file.type === 'image/jpeg';
  if (scale === 1 && file.size <= KEEP_BYTES && (file.type === 'image/png' || file.type === 'image/webp')) {
    picture.close();
    return { data: file, ext: file.type.slice(6) };
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  const data = await new Promise<Blob | null>((done) => canvas.toBlob(done, jpeg ? 'image/jpeg' : 'image/webp', 0.9));
  if (!data) throw new Error(`"${file.name}" couldn't be opened as a photo.`);
  return { data, ext: data.type === 'image/jpeg' ? 'jpg' : data.type.slice(6) };
}

// Saves photos beside a note, one after another. `say` is for the page to show: what's being done, or what went
// wrong (null: nothing to say). `save` gives the names of those that were saved.
export function usePhotoSaver(vault: VaultHandle | null, note: { id: string; title: string } | null) {
  const [say, setSay] = useState<string | null>(null);
  const now = useRef({ vault, note });
  now.current = { vault, note };
  useEffect(() => {
    if (!say || say.startsWith('Adding')) return;
    const t = setTimeout(() => setSay(null), 7000);
    return () => clearTimeout(t);
  }, [say]);
  const save = useCallback(async (files: File[]): Promise<string[]> => {
    const { vault, note } = now.current;
    if (!note || files.length === 0) return [];
    if (!vault?.addPicture) {
      setSay(vault?.writeNote ? "Photos can only be added by the town's owner." : "This note can't be changed here.");
      return [];
    }
    const names: string[] = [];
    let problem: string | null = null;
    setSay(files.length === 1 ? 'Adding your photo...' : `Adding ${files.length} photos...`);
    for (const file of files) {
      try {
        const { data, ext } = await preparePhoto(file);
        names.push(await vault.addPicture(note.id, photoTitle(file.name, note.title), ext, data));
      } catch (err) {
        problem = (err as DOMException)?.name === 'QuotaExceededError' ? 'This browser is out of room for more photos.' : err instanceof Error ? err.message : "That photo couldn't be added.";
      }
    }
    setSay(problem);
    return names;
  }, []);
  return { say, save };
}

// Photos pasted, or dropped from the computer, anywhere on the page while a note is open. Without this, dropping
// one would leave the town to show the photo.
export function usePhotoInput(onPhotos: ((files: File[], at: DragEvent | null) => void) | null) {
  const live = useRef(onPhotos);
  live.current = onPhotos;
  const on = onPhotos !== null;
  useEffect(() => {
    if (!on) return;
    const elsewhere = (e: Event) => !!(e.target as HTMLElement | null)?.closest?.('input');
    const hasFiles = (e: DragEvent) => !!e.dataTransfer?.types.includes('Files');
    const onPaste = (e: ClipboardEvent) => {
      const photos = photosAmong(e.clipboardData?.files);
      // Copied from a document, the words come with a picture of themselves: the words are what's wanted.
      if (photos.length === 0 || elsewhere(e) || e.clipboardData?.getData('text/plain').trim()) return;
      e.preventDefault();
      e.stopPropagation();
      live.current?.(photos, null);
    };
    const onOver = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      e.dataTransfer!.dropEffect = 'copy';
    };
    const onDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      const photos = photosAmong(e.dataTransfer?.files);
      if (photos.length > 0) live.current?.(photos, e);
    };
    window.addEventListener('paste', onPaste, true);
    window.addEventListener('dragover', onOver, true);
    window.addEventListener('drop', onDrop, true);
    return () => {
      window.removeEventListener('paste', onPaste, true);
      window.removeEventListener('dragover', onOver, true);
      window.removeEventListener('drop', onDrop, true);
    };
  }, [on]);
}
