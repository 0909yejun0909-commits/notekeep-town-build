'use client';

import { useEffect, useState } from 'react';
import pixel from './pixelUi.module.css';
import styles from './AchievementUi.module.css';
import { ACHIEVEMENTS } from '@/lib/achievements';
import { current, progress, waiting } from '@/lib/achievementState';
import { collect, refreshAchievements } from '@/lib/achievementStore';
import { leaderboard, useLedger } from '@/lib/coinLedger';
import { playerName } from '@/lib/multiplayer/session';
import { payAchievement } from '@/lib/walletStore';
import { sfx } from '@/game/audio/sfx';
import Coin from './Coin';
import { rewardName } from '@/lib/rewards';
import { useAchievements } from '@/lib/useAchievements';

function Trophy() {
  return (
    <svg width="24" height="24" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden>
      <path fill="#f7c948" d="M3 1h6v1h2v3H9v1H8v2H7v1h2v2H3v-2h2V8H4V6H3V5H1V2h2z" />
      <path fill="#a4402a" d="M5 2h2v3H5z" />
    </svg>
  );
}

// Everyone this player has met, by every coin they've ever had (lib/coinLedger.ts).
function Leaderboard() {
  useLedger();
  const rows = leaderboard(playerName());
  return (
    <>
      <p className={styles.count}>Every coin ever had, spent or not</p>
      <ol className={styles.list} data-leaderboard>
        {rows.map((r, i) => (
          <li key={r.id} className={`${styles.rank} ${r.you ? styles.you : ''}`}>
            <span className={styles.place}>{i + 1}</span>
            <span className={styles.name}>{r.name}{r.you && ' (you)'}</span>
            <span className={styles.total}><Coin size={18} />{r.total.toLocaleString('en-US')}</span>
          </li>
        ))}
      </ol>
      <p className={styles.hint}>
        {rows.length === 1 ? 'Friends join the board when you visit their world or they visit yours.' : "Friends' totals are from the last time you met."}
      </p>
    </>
  );
}

export default function AchievementsPanel() {
  const { active, state } = useAchievements();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'list' | 'board'>('list');

  useEffect(() => {
    if (!open) return;
    refreshAchievements();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    // The scenes keep reading the keyboard behind a React overlay, so switch Phaser's off while the
    // panel is up; keys released meanwhile are reset so none is left stuck down on close.
    const game = (window as any).__game;
    if (game?.input?.keyboard) game.input.keyboard.enabled = false;
    return () => {
      window.removeEventListener('keydown', onKey);
      if (game?.input?.keyboard) game.input.keyboard.enabled = true;
      game?.scene?.getScenes(true).forEach((s: any) => s.input?.keyboard?.resetKeys());
    };
  }, [open]);

  if (!active) return null;
  const done = ACHIEVEMENTS.filter((a) => state.unlocked[a.id] !== undefined).length;
  const ready = ACHIEVEMENTS.filter((a) => waiting(state, a));
  const take = (ids: string[]) => {
    if (ids.filter((id) => collect(id, payAchievement)).length > 0) sfx('coin');
  };

  return (
    <>
      <button
        className={styles.trophy}
        title="Achievements"
        aria-label={ready.length > 0 ? `Achievements, ${ready.length} to collect` : 'Achievements'}
        onClick={(e) => {
          e.currentTarget.blur();
          setOpen(true);
        }}
      >
        <Trophy />
        {ready.length > 0 && <span className={styles.badge}>{ready.length}</span>}
      </button>
      {open && (
        <div className={styles.screen} onClick={() => setOpen(false)}>
          <div className={`${pixel.parchment} ${styles.panel}`} onClick={(e) => e.stopPropagation()}>
            <div className={styles.tabs} role="tablist">
              {([['list', 'Achievements'], ['board', 'Leaderboard']] as const).map(([id, label]) => (
                <button key={id} role="tab" aria-selected={tab === id} className={`${styles.tab} ${tab === id ? styles.tabOn : ''}`} onClick={() => setTab(id)}>
                  {label}
                </button>
              ))}
            </div>
            {tab === 'board' ? <Leaderboard /> : (
              <>
                <p className={styles.count}>
                  {done} / {ACHIEVEMENTS.length}
                  {ready.length > 1 && (
                    <button className={styles.all} onClick={() => take(ready.map((a) => a.id))}>
                      Collect all <Coin size={16} />{ready.reduce((n, a) => n + a.coins, 0)}
                    </button>
                  )}
                </p>
                <div className={styles.list}>
                  {[...ready, ...ACHIEVEMENTS.filter((a) => !waiting(state, a))].map((a) => {
                    const got = state.unlocked[a.id] !== undefined;
                    const hidden = a.secret && !got;
                    const collectable = waiting(state, a);
                    const inside = (
                      <>
                        <span className={styles.name}>{hidden ? '???' : a.name}</span>
                        <span className={styles.desc}>
                          {hidden ? 'A secret. Keep playing to find it.' : a.description}
                          {!got && !hidden && ` (${Math.min(current(state, a), a.target)} / ${a.target})`}
                        </span>
                        {!hidden && (
                          <span className={styles.reward}>
                            <span className={styles.coins}>
                              {collectable ? 'Tap to collect' : got ? 'Collected' : ''} <Coin size={16} />{a.coins}
                            </span>
                            {a.reward.kind === 'skin' ? 'Outfit' : 'Pet'}: {rewardName(a.reward.kind, a.reward.id)}
                          </span>
                        )}
                        {!hidden && !got && (
                          <span className={styles.bar}>
                            <span className={styles.fill} style={{ width: `${progress(state, a) * 100}%` }} />
                          </span>
                        )}
                      </>
                    );
                    return collectable ? (
                      <button key={a.id} data-collect={a.id} className={`${styles.item} ${styles.done} ${styles.ready}`} onClick={() => take([a.id])}>
                        {inside}
                      </button>
                    ) : (
                      <div key={a.id} className={`${styles.item} ${got ? styles.done : ''}`}>{inside}</div>
                    );
                  })}
                </div>
              </>
            )}
            <button className={styles.close} onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
