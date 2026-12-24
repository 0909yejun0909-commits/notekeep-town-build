'use client';

import { useEffect, useState } from 'react';
import { sfx } from '@/game/audio/sfx';
import { PRESETS, type Preset } from '@/lib/presets/worlds';
import { TOWN_BIOME_LABEL } from '@/lib/biome';
import { presetStarted } from '@/lib/vault/open';
import pixel from './pixelUi.module.css';
import styles from './WorldPicker.module.css';

// The ready-made worlds (lib/presets) on the title screen: what's in each, and starting one
// over once it's been opened.
export default function WorldPicker({ busy, status, onPick, onBack }: {
  busy: boolean;
  status: string | null;
  onPick: (preset: Preset, restart: boolean) => void;
  onBack: () => void;
}) {
  const [cursor, setCursor] = useState(0);
  const [started, setStarted] = useState<string[]>([]);
  // The world whose Start over was clicked once: again throws the player's copy away.
  const [asking, setAsking] = useState<string | null>(null);
  useEffect(() => setStarted(PRESETS.filter(presetStarted).map((p) => p.id)), []);

  const moveTo = (i: number) => {
    if (i === cursor) return;
    sfx('move');
    setCursor(i);
    setAsking(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      const n = PRESETS.length + 1;
      if (busy) return;
      if (k === 'ArrowUp' || k === 'w' || k === 'W') moveTo((cursor + n - 1) % n);
      else if (k === 'ArrowDown' || k === 's' || k === 'S') moveTo((cursor + 1) % n);
      else if (k === 'Escape') onBack();
      else if (k === 'Enter' || k === ' ') {
        // A focused button (Start over) answers for itself.
        if (document.activeElement instanceof HTMLButtonElement) return;
        if (!e.repeat) cursor < PRESETS.length ? onPick(PRESETS[cursor], false) : onBack();
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const keep = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className={`${pixel.parchment} ${styles.panel}`} data-worlds>
      <ul className={styles.list}>
        {PRESETS.map((p, i) => (
          <li key={p.id} className={`${styles.card} ${i === cursor ? styles.on : ''}`} onMouseEnter={() => moveTo(i)}>
            <button className={styles.open} data-world={p.id} disabled={busy} onMouseDown={keep} onClick={() => onPick(p, false)}>
              <span className={styles.head}>
                <span className={`${pixel.cursor} ${i === cursor && !busy ? '' : pixel.cursorIdle}`} />
                <span className={styles.name}>{p.name}</span>
                <span className={styles.size}>
                  {Object.keys(p.houses).length} houses, {TOWN_BIOME_LABEL[p.biome].toLowerCase()}
                </span>
              </span>
              <span className={styles.blurb}>{p.blurb}</span>
              <span className={styles.topics}>{p.topics.join(' · ')}</span>
            </button>
            {started.includes(p.id) && (
              <button
                className={styles.again}
                disabled={busy}
                title="Throws away your copy, with any notes you added, and makes a new one"
                onMouseDown={keep}
                onClick={() => (asking === p.id ? onPick(p, true) : setAsking(p.id))}
              >
                {asking === p.id ? 'Lose your changes?' : 'Start over'}
              </button>
            )}
          </li>
        ))}
      </ul>
      <button
        className={`${pixel.item} ${cursor === PRESETS.length ? pixel.current : ''}`}
        disabled={busy}
        onMouseEnter={() => moveTo(PRESETS.length)}
        onMouseDown={keep}
        onClick={onBack}
      >
        <span className={`${pixel.cursor} ${cursor === PRESETS.length && !busy ? '' : pixel.cursorIdle}`} />
        Back
      </button>
      {status && <p className={styles.status}>{status}</p>}
    </div>
  );
}
