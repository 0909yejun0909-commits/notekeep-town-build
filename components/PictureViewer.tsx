'use client';

import { useEffect, useState } from 'react';
import styles from './PictureViewer.module.css';

// A picture in a note, clicked, fills the screen: diagrams and photos are small on the page.
// Works for every note, in the book and in the notebook view, by listening for the click.
export default function PictureViewer() {
  const [shown, setShown] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const img = e.target as HTMLElement | null;
      if (!(img instanceof HTMLImageElement) || !img.closest('.note-prose') || !img.src) return;
      e.preventDefault();
      setShown({ src: img.src, caption: img.dataset.caption ?? '' });
    };
    // Caught on the way down: the book keeps clicks inside it to itself.
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => {
      if (!['Escape', 'Enter', ' '].includes(e.key)) return;
      // Just the picture: not also the book under it.
      e.preventDefault();
      e.stopImmediatePropagation();
      setShown(null);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [shown]);

  if (!shown) return null;
  return (
    <div className={styles.backdrop} role="dialog" aria-label="Picture" onClick={() => setShown(null)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.picture} src={shown.src} alt={shown.caption} />
      {shown.caption && <p className={styles.caption}>{shown.caption}</p>}
    </div>
  );
}
