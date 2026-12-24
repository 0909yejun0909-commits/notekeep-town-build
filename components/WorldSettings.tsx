'use client';

import { useEffect, useState } from 'react';
import { closeWorld, newWorldCode, openWorld, showWorldCode, useHostStatus } from '@/lib/multiplayer/host';
import { MAX_NAME } from '@/lib/multiplayer/protocol';
import { END_MESSAGES, loadName, saveName, useSession } from '@/lib/multiplayer/session';
import { travelHome, travelTo } from '@/lib/multiplayer/travel';
import { useVisitors } from '@/lib/multiplayer/visitors';
import { formatCode } from '@/lib/multiplayer/worldCode';
import { useTutorialStep } from '@/lib/tutorial';
import { HOME_CODE, PRESETS } from '@/lib/presets/worlds';
import { openedPreset, replaceWorld, useVault } from '@/lib/vault/open';
import styles from './Settings.module.css';

// The multiplayer part of the settings panel: this world's code and whether it's open, who's
// been, and a code of someone else's to visit.
export default function WorldSettings({ onVisitors }: { onVisitors: () => void }) {
  const { vault, setVault } = useVault();
  const session = useSession();
  const host = useHostStatus();
  const visitors = useVisitors();
  const step = useTutorialStep();
  const [name, setName] = useState('');
  const [visit, setVisit] = useState('');
  const [visitError, setVisitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [renewing, setRenewing] = useState(false);
  const [listed, setListed] = useState(false);
  const guest = session.role === 'guest';
  const preset = vault ? openedPreset() : null;
  const own = !!vault && !guest && step === null;

  useEffect(() => {
    setName(loadName());
    if (own) showWorldCode();
  }, [own]);

  if (guest) {
    return (
      <div className={styles.section}>
        <div className={styles.head}>
          <span>Visiting {session.hostName}</span>
          <button className={styles.small} onClick={() => void travelHome()}>
            Leave
          </button>
        </div>
      </div>
    );
  }

  const go = async (code = visit) => {
    setVisitError(null);
    const r = await travelTo(code);
    if (r === 'bad-code') setVisitError(END_MESSAGES['bad-code']);
    if (r === 'unsaved') setVisitError("Couldn't save the open note first. Try again.");
  };
  const flip = () => {
    if (!vault) return;
    if (host.state === 'open' || host.state === 'opening') return closeWorld();
    void openWorld(vault, (world) => {
      setVault({ ...vault, world });
      replaceWorld(world);
    });
  };
  const open = host.state === 'open' || host.state === 'opening';
  const here = Object.keys(visitors.online).length;

  return (
    <>
      {/* The list of codes takes the panel's whole height while it's open. */}
      {preset && !listed && (
        <div className={styles.section}>
          <div className={styles.head}>{preset.name}&apos;s code</div>
          <div className={styles.codeRow}>
            <code className={styles.code}>{preset.code}</code>
            <button className={styles.small} data-go-home onClick={() => void travelTo(HOME_CODE)}>
              My town
            </button>
          </div>
          <div className={styles.hint}>Anyone who types it gets a copy of this world of their own.</div>
        </div>
      )}
      {own && host.code && !listed && (
        <div className={styles.section} data-world-settings>
          <div className={styles.head}>{preset ? 'Invite friends into your copy' : <>Your world&apos;s code</>}</div>
          <div className={styles.codeRow}>
            <code className={styles.code}>{formatCode(host.code)}</code>
            <button
              className={styles.small}
              onClick={async () => {
                await navigator.clipboard?.writeText(formatCode(host.code!)).catch(() => {});
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <label className={styles.head}>
            <span>Your name</span>
            <input
              className={styles.input}
              value={name}
              maxLength={MAX_NAME}
              placeholder="Player"
              spellCheck={false}
              onChange={(e) => {
                setName(e.target.value);
                saveName(e.target.value);
              }}
            />
          </label>
          <div className={styles.head}>
            <span>Let visitors in</span>
            <button role="switch" aria-checked={open} aria-label="Let visitors in" data-world-open className={`${styles.switch} ${open ? styles.on : ''}`} onClick={flip}>
              <span className={styles.knobDot} />
            </button>
          </div>
          <div className={styles.hint} role="status">
            {host.error ??
              (host.state === 'opening'
                ? 'Opening...'
                : open
                  ? `Open while you're in it. ${here ? `${here} here now.` : 'Give someone the code.'}`
                  : 'Closed. Nobody can come in.')}
          </div>
          <div className={styles.codeRow}>
            <button className={styles.small} data-visitors onClick={onVisitors}>
              Visitors ({visitors.list.length})
            </button>
            <button
              className={styles.small}
              title="Make a new code. The old one stops working for everyone."
              onClick={() => {
                if (!renewing) return setRenewing(true);
                newWorldCode();
                setRenewing(false);
              }}
            >
              {renewing ? 'Old code stops. Sure?' : 'New code'}
            </button>
          </div>
        </div>
      )}
      {!vault && <div className={styles.hint}>Open your town to see its code and let friends visit.</div>}
      {step !== null && <div className={styles.hint}>Finish the tutorial first. Your own town has a code friends can visit it with.</div>}
      {step === null && vault && (
        <form
          className={styles.section}
          onSubmit={(e) => {
            e.preventDefault();
            void go();
          }}
        >
          <div className={styles.head}>Visit another world</div>
          <div className={styles.codeRow}>
            <input
              className={`${styles.input} ${styles.grow}`}
              value={visit}
              placeholder="A code, like AP-BIO"
              aria-label="World code"
              spellCheck={false}
              autoComplete="off"
              onChange={(e) => setVisit(e.target.value.toUpperCase())}
            />
            <button className={styles.small} type="submit" disabled={!visit.trim()}>
              Go
            </button>
          </div>
          {visitError && <div className={styles.hint}>{visitError}</div>}
          <button type="button" className={styles.small} aria-expanded={listed} data-school-codes onClick={() => setListed(!listed)}>
            {listed ? 'Hide school worlds' : 'School worlds'}
          </button>
          {listed && (
            <ul className={styles.codes}>
              {PRESETS.filter((p) => p !== preset).map((p) => (
                <li key={p.id}>
                  <button type="button" title={p.blurb} onClick={() => void go(p.code)}>
                    <span>{p.name}</span>
                    <span>{p.code}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>
      )}
    </>
  );
}
