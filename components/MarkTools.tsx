'use client';

import { useRef } from 'react';
import { PHOTO_ACCEPT, photosAmong } from '@/lib/notePhotos';
import { HIGHLIGHTS, type HighlightId } from '@/lib/noteMarks';

// The highlight swatches and Bold / Underline / Clear buttons, over a note being read or edited.
// Styled by the .note-tools rules in NoteReader's stylesheet, which is always on the page.
export default function MarkTools({
  onHighlight,
  onBold,
  onUnderline,
  onClear,
  onPhotos,
}: {
  onHighlight: (color: HighlightId) => void;
  onBold: () => void;
  onUnderline: () => void;
  onClear: () => void;
  // Only where photos can be added.
  onPhotos?: (files: File[]) => void;
}) {
  const picker = useRef<HTMLInputElement>(null);
  return (
    // Buttons mustn't take focus or the selection they act on goes away.
    <div className="note-tools" onMouseDown={(e) => e.preventDefault()} onClick={(e) => e.stopPropagation()}>
      {HIGHLIGHTS.map((h) => (
        <button
          key={h.id}
          className="note-swatch"
          style={{ background: h.hex }}
          title={`Highlight ${h.label.toLowerCase()}${h.id === 'yellow' ? ' (⌘⇧H)' : ''}`}
          aria-label={`Highlight ${h.label.toLowerCase()}`}
          onClick={() => onHighlight(h.id)}
        />
      ))}
      <span className="note-tools-sep" />
      <button className="note-tool" title="Bold (⌘B)" aria-label="Bold" onClick={onBold}>
        <span style={{ fontWeight: 700 }}>B</span>
      </button>
      <button className="note-tool" title="Underline (⌘U)" aria-label="Underline" onClick={onUnderline}>
        <span style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>U</span>
      </button>
      <button className="note-tool" title="Clear highlight and underline" aria-label="Clear formatting" onClick={onClear}>
        <span style={{ textDecoration: 'line-through' }}>T</span>
        <span style={{ fontSize: 10, marginLeft: 1 }}>x</span>
      </button>
      {onPhotos && (
        <>
          <span className="note-tools-sep" />
          <button className="note-tool" title="Add a photo (or paste one, or drag it in)" aria-label="Add a photo" onClick={() => picker.current?.click()}>
            <svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden style={{ display: 'block' }}>
              <rect x="1" y="1" width="16" height="14" rx="2" />
              <path d="M1.5 13l4.5-5 3.5 3.5 2.5-2.5 4.5 4" />
              <circle cx="12" cy="5" r="1.3" fill="currentColor" stroke="none" />
            </svg>
          </button>
          <input
            ref={picker}
            type="file"
            accept={PHOTO_ACCEPT}
            multiple
            hidden
            onChange={(e) => {
              const photos = photosAmong(e.target.files);
              e.target.value = '';
              if (photos.length > 0) onPhotos(photos);
            }}
          />
        </>
      )}
    </div>
  );
}
