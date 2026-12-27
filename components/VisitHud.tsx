'use client';

import { useEffect, useRef, useState } from 'react';
import { bus } from '@/game/bus';
import { openWorld, worldWanted } from '@/lib/multiplayer/host';
import { PERM_INFO, openVisitors } from '@/lib/multiplayer/visitors';
import { END_MESSAGES, RELAY_URL, dismissEnd, useSession } from '@/lib/multiplayer/session';
import { travelHome } from '@/lib/multiplayer/travel';
import { inBattle, useBattle } from '@/lib/multiplayer/battle';
import { replaceWorld, useVault } from '@/lib/vault/open';
import type { WorldModel } from '@/lib/types';
import styles from './VisitHud.module.css';

// What a shared world adds to the screen: whose world a visitor is in and what they may do
// there, word when a visit is over, and short notices. It also looks after the owner's side:
// a world left open to visitors opens again with its town.
export default function VisitHud({ onVisitors }: { onVisitors: () => void }) {
  const session = useSession();
  const { vault, setVault } = useVault();
  const [notice, setNotice] = useState<string | null>(null);
  const vaultRef = useRef(vault);
  vaultRef.current = vault;
  const guest = session.role === 'guest';
  const battling = !!useBattle() && inBattle();

  // The owner's visitor list, and the world itself if it was left open, once the town is up.
  const opened = useRef(false);
  useEffect(() => {
    if (!vault || opened.current || guest) return;
    const timer = setInterval(() => {
      const registry = (window as any).__game?.registry;
      if (!registry?.get('world')) return;
      clearInterval(timer);
      opened.current = true;
      if (registry.get('role') === 'guest') return;
      const fingerprint = registry.get('vaultFingerprint') as string | undefined;
      openVisitors(fingerprint ?? null);
      if (fingerprint && RELAY_URL && worldWanted(fingerprint)) void openWorld(vault, (world) => setWorld.current(world));
    }, 200);
    return () => clearInterval(timer);
  }, [vault, guest]);

  const setWorld = useRef((_: WorldModel) => {});
  setWorld.current = (world) => {
    const v = vaultRef.current;
    if (v) setVault({ ...v, world });
    replaceWorld(world);
  };

  useEffect(() => {
    const onNotice = ({ text }: { text: string }) => setNotice(text);
    bus.on('visit-notice', onNotice);
    return () => bus.off('visit-notice', onNotice);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(t);
  }, [notice]);

  // The owner hears who came and went.
  const names = useRef(new Map<string, string>());
  useEffect(() => {
    if (session.status !== 'live') {
      names.current.clear();
      return;
    }
    const now = new Map(session.peers.map((p) => [p.id, p.name]));
    for (const [id, name] of now) if (!names.current.has(id) && !guest) setNotice(`${name} is visiting!`);
    for (const [id, name] of names.current) if (!now.has(id) && !guest) setNotice(`${name} went home.`);
    names.current = now;
  }, [session.peers, session.status, guest]);

  if (session.status === 'ended' && session.end) {
    const wasGuest = session.role === 'guest';
    return (
      <div className={styles.backdrop}>
        <div className={styles.card} role="alertdialog" aria-label="The visit is over">
          <p>{END_MESSAGES[session.end]}</p>
          <button className={styles.btn} onClick={wasGuest ? () => void travelHome() : dismissEnd}>
            {wasGuest ? 'Go home' : 'Carry on alone'}
          </button>
        </div>
      </div>
    );
  }

  const challenge = session.peers.length > 0 && !battling && (
    <button className={styles.btn} title="Race everyone here through the same questions" onClick={() => bus.emit('open-quiz-battle', undefined)}>
      Quiz battle
    </button>
  );
  const allowed = PERM_INFO.filter((p) => session.perms[p.id]);
  return (
    <>
      {session.status === 'live' && guest && vault && (
        <div className={styles.pill} data-hud>
          <span>
            Visiting <b>{session.hostName || 'a friend'}</b>
          </span>
          <span className={styles.may} title={allowed.length ? allowed.map((p) => p.guest).join('. ') : 'You can look around.'}>
            {allowed.length ? allowed.map((p) => p.short).join(' + ') : 'Look around'}
          </span>
          {challenge}
          <button className={styles.btn} onClick={() => void travelHome()}>
            Leave
          </button>
        </div>
      )}
      {session.status === 'live' && !guest && session.peers.length > 0 && (
        <div className={styles.pill} data-hud>
          <button className={styles.link} title="Who's here" onClick={onVisitors}>
            <span className={styles.dot} />
            {session.peers.length === 1 ? `${session.peers[0].name} is here` : `${session.peers.length} visitors here`}
          </button>
          {challenge}
        </div>
      )}
      {notice && (
        <div className={styles.notice} role="status" onClick={() => setNotice(null)}>
          {notice}
        </div>
      )}
    </>
  );
}
