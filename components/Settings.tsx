'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  getMusicVolume, getVolume, isMusicMuted, isMuted, setMusicVolume, setVolume, subscribeMute, toggleMusic, toggleMute,
} from '@/game/audio/engine';
import { setViewMode } from '@/lib/displayPrefs';
import { useNotebook } from './NotebookMode';
import WorldSettings from './WorldSettings';
import { useTravel } from '@/lib/multiplayer/travel';
import styles from './Settings.module.css';

// 9x9 pixel gear.
const GEAR = ['...O.O...', '..OOOOO..', '.OOO.OOO.', 'OOO...OOO', '.O.....O.', 'OOO...OOO', '.OOO.OOO.', '..OOOOO..', '...O.O...'];
const STEP = 0.05;
// Keys for playing with, and for the travel menu: pressed, they mean the town and not this panel.
const WALK = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
function isForTown(e: KeyboardEvent): boolean {
  const el = e.target as HTMLElement;
  if (el.closest?.('input, textarea, select, [contenteditable]')) return false;
  if (e.ctrlKey || e.metaKey) return e.code === 'KeyK';
  // Reached with Tab, a slider or a switch is worked from the keyboard.
  if (el.closest?.('[role=slider], button')) return e.code.startsWith('Key') && WALK.includes(e.code);
  return !e.altKey && (WALK.includes(e.code) || e.code === 'Space' || e.code === 'KeyT');
}

// A switch with a slider under it. `under`: switched off from above, so it can't be heard whatever it says.
function Level({ name, on, level, under, title, onToggle, onLevel }: {
  name: string; on: boolean; level: number; under?: boolean; title: string; onToggle: () => void; onLevel: (v: number) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const pct = Math.round(level * 100);
  const heard = on && !under;
  const setFrom = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (r) onLevel(Math.round((clientX - r.left) / r.width / STEP) * STEP);
  };
  return (
    <div className={styles.section}>
      <div className={styles.head}>
        <span>{name}</span>
        <button role="switch" aria-checked={on} aria-label={name} className={`${styles.switch} ${on ? styles.on : ''} ${under ? styles.under : ''}`} title={title} onClick={onToggle}>
          <span className={styles.knobDot} />
        </button>
      </div>
      <div className={styles.volume}>
        <div
          ref={track}
          className={`${styles.track} ${heard ? '' : styles.dim}`}
          role="slider"
          tabIndex={0}
          aria-label={`${name} volume`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-valuetext={heard ? `${pct}%` : `${pct}%, off`}
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            setFrom(e.clientX);
          }}
          onPointerMove={(e) => dragging && setFrom(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={(e) => {
            const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? STEP : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -STEP : 0;
            if (!d) return;
            e.preventDefault();
            onLevel(level + d);
          }}
        >
          <span className={styles.fill} style={{ width: `${pct}%` }} />
          <span className={styles.knob} style={{ left: `${pct}%` }} />
        </div>
        <span className={styles.value}>{on ? pct : 'Off'}</span>
      </div>
    </div>
  );
}

// The gear in the bottom right: sound, music, the notebook view and shared worlds, in one panel.
// The same gear sits over the notebook view, drawn to match it.
export default function Settings({ onVisitors }: { onVisitors: () => void }) {
  const muted = useSyncExternalStore(subscribeMute, isMuted, () => false);
  const volume = useSyncExternalStore(subscribeMute, getVolume, () => 1);
  const musicMuted = useSyncExternalStore(subscribeMute, isMusicMuted, () => false);
  const musicVolume = useSyncExternalStore(subscribeMute, getMusicVolume, () => 1);
  const notebook = useNotebook();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'general' | 'worlds'>('general');
  // Off to another world: the panel gets out of the way of the beam.
  const travelling = useTravel().phase !== 'idle';
  useEffect(() => {
    if (travelling) setOpen(false);
  }, [travelling]);
  const [switching, setSwitching] = useState(false);
  const [failed, setFailed] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      // Off to do something: the panel's gone, and the key goes on to the town.
      if (!notebook.on && isForTown(e)) return setOpen(false);
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setOpen(false);
    };
    window.addEventListener('pointerdown', away, true);
    window.addEventListener('keydown', esc, true);
    return () => {
      window.removeEventListener('pointerdown', away, true);
      window.removeEventListener('keydown', esc, true);
    };
  }, [open, notebook.on]);

  const flipNotebook = async () => {
    if (!notebook.available || switching) return;
    setSwitching(true);
    const ok = await setViewMode(notebook.on ? 'game' : 'notebook');
    setSwitching(false);
    setFailed(!ok);
  };

  return (
    <div ref={box} className={`${styles.dock} ${open ? styles.raised : ''} ${notebook.on ? styles.plain : ''}`} data-hud>
      {open && (
        <div className={styles.panel} role="dialog" aria-label="Settings"
          // Clicking a control doesn't take the keys from the town; only a box to type in does.
          onMouseDown={(e) => { if (!(e.target as HTMLElement).closest('input, code')) e.preventDefault(); }}
          onKeyDown={(e) => { if (!isForTown(e.nativeEvent)) e.stopPropagation(); }}
          onKeyUp={(e) => { if (!isForTown(e.nativeEvent)) e.stopPropagation(); }}
        >
          <div className={styles.title}>Settings</div>
          <div className={styles.tabs} role="tablist">
            {(['general', 'worlds'] as const).map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} data-settings-tab={t} className={`${styles.tab} ${tab === t ? styles.tabOn : ''}`} onClick={() => setTab(t)}>
                {t === 'general' ? 'General' : 'Multiplayer'}
              </button>
            ))}
          </div>

          {tab === 'worlds' && (
            <WorldSettings
              onVisitors={() => {
                setOpen(false);
                onVisitors();
              }}
            />
          )}

          {tab === 'general' && <>
          <Level name="Sound" on={!muted} level={volume} title="Everything on or off (M)" onToggle={toggleMute} onLevel={setVolume} />
          <Level name="Music" on={!musicMuted} level={musicVolume} under={muted} title="Only the music on or off" onToggle={toggleMusic} onLevel={setMusicVolume} />
          <div className={styles.hint}>Sound is everything you hear. Music is only the tunes: doors, books and the rest stay on without it.</div>

          <div className={styles.section}>
            <div className={styles.head}>
              <span>Notebook mode</span>
              <button
                role="switch"
                aria-checked={notebook.on}
                data-tour="view-notebook"
                className={`${styles.switch} ${notebook.on ? styles.on : ''}`}
                disabled={!notebook.available || switching}
                title="Your notes as a plain notebook, without the town. Nothing is lost either way."
                onClick={() => void flipNotebook()}
              >
                <span className={styles.knobDot} />
              </button>
            </div>
            <div className={styles.hint}>
              {failed
                ? "Couldn't save the open note, so nothing switched. Try again."
                : !notebook.available
                  ? 'Open your own town to use it.'
                  : notebook.on
                    ? 'The town is paused. Switch off to go back.'
                    : 'A plain notes app: folders on the side, the page beside them.'}
            </div>
          </div>
          </>}
        </div>
      )}
      <button
        className={styles.gear}
        data-tour="settings"
        title="Settings"
        aria-label="Settings"
        aria-expanded={open}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden>
          {GEAR.flatMap((row, y) => [...row].map((c, x) => (c === 'O' ? <rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)))}
        </svg>
      </button>
    </div>
  );
}
