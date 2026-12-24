'use client';

import { useEffect, useState } from 'react';
import { sendHome } from '@/lib/multiplayer/host';
import {
  PERM_INFO, forgetVisitor, setDefaultPerm, setVisitorBlocked, setVisitorPerm, useVisitors, type Visitor,
} from '@/lib/multiplayer/visitors';
import type { Perms } from '@/lib/multiplayer/protocol';
import Coin from './Coin';
import styles from './VisitorsPanel.module.css';

// Everyone who's been to this world (lib/multiplayer/visitors.ts). The list, then, on clicking
// someone, what they may do here and what's known about them.

function ago(t: number, now = Date.now()): string {
  const min = Math.floor((now - t) / 60_000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`;
  const d = Math.floor(h / 24);
  return d < 30 ? `${d} day${d === 1 ? '' : 's'} ago` : new Date(t).toLocaleDateString();
}

function span(seconds: number): string {
  if (seconds < 60) return 'Under a minute';
  const min = Math.round(seconds / 60);
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;
}

function Checks({ perms, onChange }: { perms: Perms; onChange: (p: keyof Perms, on: boolean) => void }) {
  return (
    <div className={styles.checks}>
      {PERM_INFO.map((p) => {
        const off = p.id === 'hostCoins' && !perms.build;
        return (
          <label key={p.id} className={`${styles.check} ${off ? styles.off : ''}`}>
            <input type="checkbox" checked={perms[p.id]} disabled={off} onChange={(e) => onChange(p.id, e.target.checked)} data-perm={p.id} />
            <span className={styles.box} aria-hidden />
            <span>
              {p.label}
              <small>{p.hint}</small>
            </span>
          </label>
        );
      })}
    </div>
  );
}

function Player({ v, online, back }: { v: Visitor; online: { since: number; where: string | null } | undefined; back: () => void }) {
  const [forgetting, setForgetting] = useState(false);
  const facts: [string, React.ReactNode][] = [
    ['Their coins', v.coins === null ? 'Not known' : <><Coin size={14} />{v.coins}</>],
    ['Notes created', v.notesCreated],
    ['Note edits', v.notesEdited],
    ['Things built or changed', v.changes],
    ['Own coins spent here', <><Coin size={14} />{v.spentOwn}</>],
    ['Your coins spent', <><Coin size={14} />{v.spentYours}</>],
    ['Visits', v.visits],
    ['Time spent here', span(v.seconds + (online ? (Date.now() - online.since) / 1000 : 0))],
    ['First visit', new Date(v.firstSeen).toLocaleDateString()],
    ['Last seen', online ? 'Here now' : ago(v.lastSeen)],
  ];
  return (
    <>
      <div className={styles.who}>
        <span className={`${styles.dot} ${online ? styles.on : ''}`} />
        <span className={styles.name}>{v.name}</span>
        <span className={styles.where}>
          {v.blocked ? 'Blocked' : online ? (online.where?.startsWith('house:') ? 'Inside a house' : 'In town') : 'Not here'}
        </span>
      </div>
      <div className={styles.columns}>
        <section>
          <h3>{v.name} can</h3>
          <Checks perms={v.perms} onChange={(p, on) => setVisitorPerm(v.id, p, on)} />
        </section>
        <section>
          <h3>About {v.name}</h3>
          <dl className={styles.facts}>
            {facts.map(([k, val]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <div className={styles.foot}>
        {online && (
          <button className={styles.btn} onClick={() => sendHome(v.id)}>
            Send home
          </button>
        )}
        <button className={styles.btn} onClick={() => setVisitorBlocked(v.id, !v.blocked)}>
          {v.blocked ? 'Unblock' : 'Block'}
        </button>
        <button
          className={styles.btn}
          title="Take them off this list. If they come back they start fresh."
          onClick={() => {
            if (!forgetting) return setForgetting(true);
            forgetVisitor(v.id);
            back();
          }}
        >
          {forgetting ? 'Really forget?' : 'Forget'}
        </button>
      </div>
    </>
  );
}

export default function VisitorsPanel({ onClose }: { onClose: () => void }) {
  const { list, online, defaults } = useVisitors();
  const [picked, setPicked] = useState<string | null>(null);
  const [setup, setSetup] = useState(false);
  const player = picked ? list.find((v) => v.id === picked) : undefined;
  const inner = !!player || setup;
  const back = () => {
    setPicked(null);
    setSetup(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      if (inner) back();
      else onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [inner, onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose} onKeyDown={(e) => e.stopPropagation()}>
      <div className={styles.panel} role="dialog" aria-label="Visitors" data-panel="visitors" onClick={(e) => e.stopPropagation()}>
        <div className={styles.head}>
          {inner && (
            <button className={styles.btn} onClick={back}>
              &lt; Back
            </button>
          )}
          <h2>{setup ? 'New visitors' : 'Visitors'}</h2>
          <button className={styles.btn} aria-label="Close" title="Close (Esc)" onClick={onClose}>
            X
          </button>
        </div>

        {player ? (
          <Player key={player.id} v={player} online={online[player.id]} back={back} />
        ) : setup ? (
          <>
            <p className={styles.note}>What someone may do the first time they visit. People already on the list keep what they have.</p>
            <Checks perms={defaults} onChange={setDefaultPerm} />
          </>
        ) : (
          <>
            {list.length === 0 ? (
              <p className={styles.note}>Nobody has visited yet. Open your world in Settings and give someone your code.</p>
            ) : (
              <ul className={styles.list}>
                {list.map((v) => (
                  <li key={v.id}>
                    <button className={styles.row} onClick={() => setPicked(v.id)}>
                      <span className={`${styles.dot} ${online[v.id] ? styles.on : ''}`} />
                      <span className={styles.name}>{v.name}</span>
                      <span className={styles.tags}>
                        {v.blocked ? 'Blocked' : PERM_INFO.filter((p) => v.perms[p.id] && (p.id !== 'hostCoins' || v.perms.build)).map((p) => (p.id === 'hostCoins' ? 'Your coins' : p.short)).join(', ') || 'Look only'}
                      </span>
                      <span className={styles.when}>{online[v.id] ? 'Here now' : ago(v.lastSeen)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.foot}>
              <button className={styles.btn} onClick={() => setSetup(true)}>
                What new visitors can do
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
