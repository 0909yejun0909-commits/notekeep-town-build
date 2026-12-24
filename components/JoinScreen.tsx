'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './JoinScreen.module.css';
import pixel from './pixelUi.module.css';
import TitleFrame from './TitleFrame';
import { JoinError, joinWorld, type Invite } from '@/lib/multiplayer/guest';
import { MAX_NAME } from '@/lib/multiplayer/protocol';
import { END_MESSAGES, loadName, saveName } from '@/lib/multiplayer/session';
import { arrive, cancelTravel, enterTunnel } from '@/lib/multiplayer/travel';
import { formatCode, normalizeCode } from '@/lib/multiplayer/worldCode';
import type { VaultHandle } from '@/lib/types';

// Going to someone else's world: their code and your name. Arriving from another world with
// both known, it goes straight in behind the tunnel; this screen only shows if that fails.
export default function JoinScreen({ invite, onVault, onBack }: { invite: Invite; onVault: (v: VaultHandle) => void; onBack: () => void }) {
  const [name, setName] = useState(loadName);
  const [code, setCode] = useState(() => {
    const clean = normalizeCode(invite.code);
    return clean ? formatCode(clean) : invite.code;
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Which action the cursor points at: Go (what Enter does) or back to the title.
  const [cursor, setCursor] = useState<'join' | 'back'>('join');
  const canJoin = !busy && name.trim() !== '' && code.trim() !== '';

  const join = async () => {
    if (!normalizeCode(code)) return setError(END_MESSAGES['bad-code']);
    setBusy(true);
    setError(null);
    saveName(name);
    // The tunnel closes before anything behind it changes.
    await enterTunnel('Finding the world...');
    try {
      await joinWorld(code, name, null, onVault);
      void arrive();
    } catch (err) {
      cancelTravel();
      setError(END_MESSAGES[err instanceof JoinError ? err.reason : 'connection-lost']);
      setBusy(false);
    }
  };

  const started = useRef(false);
  useEffect(() => {
    if (!invite.arriving || started.current) return;
    started.current = true;
    if (canJoin) void join();
    else cancelTravel();
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cursorClass = (at: 'join' | 'back') => `${pixel.cursor} ${cursor === at && !busy ? '' : pixel.cursorIdle}`;

  return (
    <TitleFrame subtitle="Visit a friend's town" hint="Type their world's code, then press Enter">
      <form
        className={`${pixel.parchment} ${styles.form}`}
        onSubmit={(e) => {
          e.preventDefault();
          if (canJoin) void join();
        }}
      >
        <h2 className={styles.heading}>Visit a world</h2>

        <label className={styles.label}>
          World code
          <input
            autoFocus={!invite.code}
            value={code}
            maxLength={24}
            placeholder="ABCD-EFGH-JKLM"
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.stopPropagation()}
            onFocus={() => setCursor('join')}
            className={pixel.field}
          />
        </label>

        <label className={styles.label}>
          Your name
          <input
            autoFocus={!!invite.code}
            value={name}
            maxLength={MAX_NAME}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.stopPropagation()}
            onFocus={() => setCursor('join')}
            className={pixel.field}
          />
        </label>

        <div className={styles.actions}>
          <button
            type="submit"
            disabled={!canJoin}
            className={`${pixel.item} ${cursor === 'join' ? pixel.current : ''}`}
            onMouseEnter={() => setCursor('join')}
            onFocus={() => setCursor('join')}
          >
            <span className={cursorClass('join')} />
            {busy ? 'Travelling...' : 'Teleport'}
          </button>
          <button
            type="button"
            disabled={busy}
            className={`${pixel.item} ${cursor === 'back' ? pixel.current : ''}`}
            onMouseEnter={() => setCursor('back')}
            onMouseLeave={() => setCursor('join')}
            onFocus={() => setCursor('back')}
            onClick={onBack}
          >
            <span className={cursorClass('back')} />
            Back to title
          </button>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </form>
    </TitleFrame>
  );
}
