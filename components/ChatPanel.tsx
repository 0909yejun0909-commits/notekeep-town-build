'use client';

import { useEffect, useRef, useState } from 'react';
import { bus } from '@/game/bus';
import styles from './ChatPanel.module.css';
import { MAX_CHAT } from '@/lib/multiplayer/protocol';
import { sendChat, useSession } from '@/lib/multiplayer/session';

// A key held down while the input takes focus never gets its keyup through to Phaser,
// so the player would keep walking. Drop every key's held state on focus.
function releaseGameKeys() {
  const game = (window as any).__game;
  game?.scene?.getScenes(true).forEach((s: any) => s.input?.keyboard?.resetKeys());
}

export default function ChatPanel() {
  const session = useSession();
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const live = session.status === 'live';
  // The Build panel takes the bottom of the screen.
  const [building, setBuilding] = useState(false);
  useEffect(() => {
    const on = () => setBuilding(true);
    const off = () => setBuilding(false);
    bus.on('open-town-editor', on);
    bus.on('close-town-editor', off);
    return () => {
      bus.off('open-town-editor', on);
      bus.off('close-town-editor', off);
    };
  }, []);

  useEffect(() => {
    if (!live) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 't' && e.key !== 'T') return;
      const active = document.activeElement;
      if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement || (active as HTMLElement | null)?.isContentEditable) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [live]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [session.chat]);

  // Alone in one's own open world there's nobody to talk to.
  if (!live || building || (session.role === 'host' && session.peers.length === 0)) return null;

  return (
    <div className={styles.panel} data-hud>
      <div ref={log} className={styles.log}>
        {session.chat.length === 0 && <p className={styles.hint}>Press T to chat.</p>}
        {session.chat.map((line) => (
          <p key={line.id} className={styles.line}>
            <span className={styles.who}>{line.name}:</span> {line.text}
          </p>
        ))}
      </div>
      <input
        ref={input}
        value={draft}
        maxLength={MAX_CHAT}
        placeholder="Say something (T)"
        className={styles.input}
        onFocus={releaseGameKeys}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          // Keep Phaser's window-level key handlers (WASD, Space, Enter) from eating keystrokes.
          e.stopPropagation();
          if (e.key === 'Enter') {
            sendChat(draft);
            setDraft('');
          }
          if (e.key === 'Escape') e.currentTarget.blur();
        }}
      />
    </div>
  );
}
