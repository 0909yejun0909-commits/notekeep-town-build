'use client';

import { useEffect, useState } from 'react';
import { sfx } from '@/game/audio/sfx';
import { PRESETS, type Preset } from '@/lib/presets/worlds';
import { presetStarted } from '@/lib/vault/open';
import pixel from './pixelUi.module.css';
import styles from './WorldPicker.module.css';

const GROUPS: [Preset['group'], string][] = [['activity', 'Activities'], ['course', 'AP courses']];
const ORDER = GROUPS.flatMap(([g]) => PRESETS.filter((p) => p.group === g));
const COLUMNS = 4;

// The ready-made worlds (lib/presets) on the title screen: each one's name and code, what's in
// the one picked, and starting it over once it's been opened.
export default function WorldPicker({ busy, status, onPick, onBack }: {
  busy: boolean;
  status: string | null;
  onPick: (preset: Preset, restart: boolean) => void;
  onBack: () => void;
}) {
  const [cursor, setCursor] = useState(0);
  const [started, setStarted] = useState<string[]>([]);
  // Start over was clicked once: again throws the player's copy away.
  const [asking, setAsking] = useState(false);
  useEffect(() => setStarted(PRESETS.filter(presetStarted).map((p) => p.id)), []);

  const moveTo = (i: number) => {
    if (i === cursor || i < 0 || i >= ORDER.length) return;
    sfx('move');
    setCursor(i);
    setAsking(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy) return;
      const step: Record<string, number> = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1, ArrowUp: -COLUMNS, w: -COLUMNS, ArrowDown: COLUMNS, s: COLUMNS };
      if (e.key in step) moveTo(cursor + step[e.key]);
      else if (e.key === 'Escape') onBack();
      else if (e.key === 'Enter' || e.key === ' ') {
        // A focused button (Start over, Back) answers for itself.
        if (document.activeElement instanceof HTMLButtonElement) return;
        if (!e.repeat) onPick(ORDER[cursor], false);
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const keep = (e: React.MouseEvent) => e.preventDefault();
  const picked = ORDER[cursor];
  return (
    <div className={`${pixel.parchment} ${styles.panel}`} data-worlds>
      {GROUPS.map(([group, label]) => (
        <section key={group}>
          <h2 className={styles.group}>{label}</h2>
          <div className={styles.grid}>
            {ORDER.map((p, i) => p.group === group && (
              <button
                key={p.id}
                className={`${styles.card} ${i === cursor ? styles.on : ''}`}
                data-world={p.id}
                disabled={busy}
                onMouseEnter={() => moveTo(i)}
                onMouseDown={keep}
                onClick={() => onPick(p, false)}
              >
                <span className={styles.name}>{p.name}</span>
                <span className={styles.code}>{p.code}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <div className={styles.foot}>
        <p className={styles.blurb} role="status">{status ?? picked.blurb}</p>
        <button className={styles.small} disabled={busy} onMouseDown={keep} onClick={onBack}>
          Back
        </button>
        {started.includes(picked.id) && (
          <button
            className={styles.small}
            disabled={busy}
            title="Throws away your copy, with any notes you added, and makes a new one"
            onMouseDown={keep}
            onClick={() => (asking ? onPick(picked, true) : setAsking(true))}
          >
            {asking ? 'Lose your changes?' : 'Start over'}
          </button>
        )}
      </div>
    </div>
  );
}
