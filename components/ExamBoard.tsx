'use client';

import { useEffect, useState } from 'react';
import { bus } from '@/game/bus';
import { sfx } from '@/game/audio/sfx';
import { AP_EXAMS, daysUntil, examDay, examStart, studyPlan, type ApExam } from '@/lib/apExams';
import { presetById } from '@/lib/presets/worlds';
import { getSession } from '@/lib/multiplayer/session';
import { travelTo } from '@/lib/multiplayer/travel';
import type { WorldModel } from '@/lib/types';
import styles from './ExamBoard.module.css';
import pixel from './pixelUi.module.css';

const registry = () => (window as any).__game?.registry;

// The countdown up close, from the billboard in an AP town's square (game/examBoard.ts): to the second,
// with how to spread the units over what's left, and every other AP exam's date.
export default function ExamBoard() {
  const [exam, setExam] = useState<ApExam | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const onOpen = ({ examId }: { examId: string }) => {
      setNow(new Date());
      setExam(AP_EXAMS.find((e) => e.id === examId) ?? null);
      sfx('open');
    };
    bus.on('open-exam-board', onOpen);
    return () => bus.off('open-exam-board', onOpen);
  }, []);

  useEffect(() => {
    if (!exam) return;
    registry()?.set('panelOpen', true);
    const timer = setInterval(() => setNow(new Date()), 1000);
    const onKey = (e: KeyboardEvent) => {
      if (![' ', 'Enter', 'Escape'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) close();
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      registry()?.set('panelOpen', false);
      clearInterval(timer);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [exam]);

  const close = () => {
    sfx('close');
    setExam(null);
  };

  if (!exam) return null;

  const days = daysUntil(exam, now);
  const left = Math.max(0, Math.floor((examStart(exam).getTime() - now.getTime()) / 1000));
  const clock: [number, string][] = [
    [Math.floor(left / 86_400), 'days'],
    [Math.floor(left / 3600) % 24, 'hours'],
    [Math.floor(left / 60) % 60, 'minutes'],
    [left % 60, 'seconds'],
  ];
  const world = registry()?.get('world') as WorldModel | undefined;
  const units = world?.regions.flatMap((r) => r.houses).filter((h) => /^unit \d/i.test(h.name)).length ?? 0;
  const plan = studyPlan(units, days);
  const visiting = getSession().role === 'guest';

  return (
    <div className={styles.screen} onClick={close}>
      <div className={`${pixel.parchment} ${styles.panel}`} data-panel="exam-board" role="dialog" aria-label={`${exam.name} exam countdown`} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={close} aria-label="Close" title="Close (Esc)">×</button>
        <h2 className={styles.title}>{exam.name} exam</h2>
        {left > 0 ? (
          <div className={styles.clock}>
            {clock.map(([n, unit]) => (
              <span key={unit} className={styles.part}>
                <b>{n}</b>
                {n === 1 ? unit.slice(0, -1) : unit}
              </span>
            ))}
          </div>
        ) : (
          <p className={styles.word}>{days === 0 ? 'Today. Good luck!' : 'Done! Well played.'}</p>
        )}
        <p className={styles.when}>
          {examDay(exam)}, {exam.session === 1 ? 'morning session (8 a.m. at most schools)' : 'afternoon session (12 p.m. at most schools)'}
        </p>
        {plan && <p className={styles.plan}>{plan}</p>}

        <ul className={styles.list} aria-label="Every AP exam">
          {AP_EXAMS.map((e) => {
            const d = daysUntil(e, now);
            const row = (
              <>
                <span>{e.name}</span>
                <span className={styles.date}>{examDay(e).replace(/, \d+$/, '').replace(/^(\w{3})\w*/, '$1')}</span>
                <span className={styles.days}>{d < 0 ? 'done' : d === 0 ? 'today' : `${d} ${d === 1 ? 'day' : 'days'}`}</span>
              </>
            );
            return (
              <li key={e.id}>
                {e.id === exam.id || visiting ? (
                  <span className={`${styles.row} ${e.id === exam.id ? styles.here : ''}`}>{row}</span>
                ) : (
                  <button
                    className={styles.row}
                    title={`Go to ${e.name}`}
                    onClick={() => {
                      const code = presetById(e.id)?.code;
                      setExam(null);
                      if (code) void travelTo(code);
                    }}
                  >
                    {row}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <p className={styles.source}>
          Dates from College Board&apos;s 2027 calendar. Your school tells you the exact time and room.
          {!visiting && ' Click an exam to go to its town.'}
        </p>
      </div>
    </div>
  );
}
