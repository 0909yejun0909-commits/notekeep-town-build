'use client';

import { useEffect, useRef, useState } from 'react';
import { bus } from '@/game/bus';
import { MIN_CARDS } from '@/lib/quiz';
import { useVault } from '@/lib/vault/open';
import { REFERENCES } from '@/lib/vault/parse';
import {
  BATTLE_LENGTHS, MIX, PAID_WINS, battleQuestions, beginBattle, inBattle, joinBattle, leaveBattle, pickChoice, startBattle, startSoloBattle, useBattle, winCoins, type Battle,
} from '@/lib/multiplayer/battle';
import { useSession } from '@/lib/multiplayer/session';
import { LEVELS, RIVALS, levelOf, rivalLevel, setRivalLevel } from '@/lib/rivals';
import BattleArena from './BattleArena';
import Coin from './Coin';
import MathText from './MathText';
import styles from './QuizBattle.module.css';
import pixel from './pixelUi.module.css';

const registry = () => (window as any).__game?.registry;
const place = (n: number) => ['1st', '2nd', '3rd'][n] ?? `${n + 1}th`;

// The house you're standing in, to battle on what you were reading.
function houseHere(ids: string[]): string | null {
  const game = (window as any).__game;
  const inside = game?.scene?.isActive('InteriorScene') ? (game.scene.getScene('InteriorScene').houseId as string) : null;
  return inside && ids.includes(inside) ? inside : null;
}

export default function QuizBattle() {
  const battle = useBattle();
  const session = useSession();
  // Being set up: against a townsperson, or (no rival) whoever is in the world.
  const [setup, setSetup] = useState<{ rival?: string } | null>(null);
  const covering = !!setup || (!!battle && battle.phase !== 'invited');

  useEffect(() => {
    const open = (o: { rival: string } | undefined) => setSetup(o ?? {});
    bus.on('open-quiz-battle', open);
    return () => bus.off('open-quiz-battle', open);
  }, []);
  useEffect(() => {
    if (session.status !== 'live') setSetup((s) => (s?.rival ? s : null));
  }, [session.status]);

  // The town holds still underneath, and none of the keys reach it.
  useEffect(() => {
    if (!covering) return;
    registry()?.set('panelOpen', true);
    return () => registry()?.set('panelOpen', false);
  }, [covering]);
  useEffect(() => {
    if (!covering) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key)) return;
      const typing = e.target instanceof HTMLSelectElement || e.target instanceof HTMLButtonElement;
      e.stopPropagation();
      if (e.key === 'Escape') {
        if (setup) setSetup(null);
        // In the middle of one, Esc is too easy to hit by accident: there's a button for leaving.
        else if (battle?.phase === 'end' || battle?.phase === 'lobby') leaveBattle();
      } else if (/^[1-6]$/.test(e.key) && !e.repeat) pickChoice(Number(e.key) - 1);
      else if (!typing && (e.key === ' ' || e.key.startsWith('Arrow'))) e.preventDefault();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });

  if (session.status !== 'live' && !setup?.rival && !battle?.solo) return null;
  if (battle?.phase === 'invited' && !setup) return <Invitation battle={battle} />;
  if (setup && !inBattle()) return <Setup key={setup.rival ?? ''} rival={setup.rival} onClose={() => setSetup(null)} />;
  if (!battle || battle.phase === 'invited') return null;

  const me = battle.solo ? battle.master : session.selfId;
  return (
    <div className={styles.screen}>
      <div className={`${pixel.parchment} ${styles.panel}`} data-panel="quiz-battle" role="dialog" aria-label="Quiz battle">
        {battle.phase !== 'lobby' && battle.players.length > 0 && <BattleArena battle={battle} me={me} />}
        {battle.phase === 'lobby' ? <Lobby battle={battle} me={session.selfId} alone={session.peers.length === 0} />
          : battle.phase === 'end' ? <Results battle={battle} me={me} />
          : <Round battle={battle} me={me} />}
      </div>
    </div>
  );
}

function Invitation({ battle }: { battle: Battle }) {
  return (
    <div className={styles.invite} role="alertdialog" aria-label="Quiz battle invitation" data-battle-invite>
      <p>
        <b>{battle.masterName}</b> challenges you to a quiz battle!
      </p>
      <p className={styles.soft}>
        {battle.title}, {battle.count} questions
      </p>
      <div className={styles.buttons}>
        <button className={styles.main} onClick={() => void joinBattle()}>Join</button>
        <button className={styles.plain} onClick={leaveBattle}>Not now</button>
      </div>
    </div>
  );
}

function Setup({ rival, onClose }: { rival?: string; onClose: () => void }) {
  const { vault } = useVault();
  const session = useSession();
  const houses = vault?.world.regions.flatMap((r) => r.houses).filter((h) => h.name !== REFERENCES && h.rooms.some((r) => r.notes.length > 0)) ?? [];
  const [houseId, setHouseId] = useState(() => houseHere(houses.map((h) => h.id)) ?? MIX);
  const [count, setCount] = useState(BATTLE_LENGTHS[1]);
  const [level, setLevel] = useState(rivalLevel);
  const [rivals, setRivals] = useState(rival ? [rival] : []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => void (live.current = false);
  }, []);
  // A visitor not allowed to read here has no notes to make questions from; the host can still start one.
  const shut = session.role === 'guest' && !session.perms.read;

  const go = async () => {
    if (!vault || busy) return;
    setBusy(true);
    setError(null);
    const questions = await battleQuestions(vault, houseId, count).catch(() => []);
    if (!live.current) return;
    setBusy(false);
    if (questions.length < MIN_CARDS) {
      return setError(houseId === MIX ? "There aren't enough key terms in this world's notes yet." : "There aren't enough key terms in that house yet. Try another, or everything.");
    }
    const title = `${vault.world.name}${houseId === MIX ? '' : `, ${houses.find((h) => h.id === houseId)?.name}`}`;
    if (rival) startSoloBattle(title, questions, rivals, level);
    else await startBattle(title, questions);
    onClose();
  };

  return (
    <div className={styles.screen} onClick={onClose}>
      <div className={`${pixel.parchment} ${styles.panel} ${styles.narrow}`} data-panel="quiz-battle" role="dialog" aria-label="Start a quiz battle" onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Quiz battle</h2>
        <p className={styles.soft}>Everyone gets the same questions. Each right answer is a blow, and quick ones hit harder. The last question counts double.</p>
        {shut ? (
          <p className={styles.error}>{session.hostName || 'The owner'} hasn&apos;t let you read the notes here,{rival ? ' so there is nothing to battle on.' : ' so ask them to start the battle.'}</p>
        ) : (
          <>
            <label className={styles.field}>
              Questions from
              <select value={houseId} onChange={(e) => setHouseId(e.target.value)}>
                <option value={MIX}>Everything, mixed</option>
                {houses.map((h) => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </label>
            <div className={styles.field}>
              How many
              <span className={styles.lengths}>
                {BATTLE_LENGTHS.map((n) => (
                  <button key={n} className={n === count ? styles.on : styles.plain} aria-pressed={n === count} onClick={() => setCount(n)}>{n}</button>
                ))}
              </span>
            </div>
            {rival && (
              <>
                <div className={styles.field}>
                  Against
                  <span className={styles.lengths}>
                    {Object.entries(RIVALS).map(([id, r]) => {
                      const on = rivals.includes(id);
                      return (
                        <button key={id} className={on ? styles.on : styles.plain} aria-pressed={on} onClick={() => setRivals(on && rivals.length > 1 ? rivals.filter((x) => x !== id) : [...new Set([...rivals, id])])}>
                          {r.name}
                        </button>
                      );
                    })}
                  </span>
                </div>
                <div className={styles.field}>
                  Skill
                  <span className={styles.lengths}>
                    {LEVELS.map((l) => (
                      <button key={l.id} className={l.id === level ? styles.on : styles.plain} aria-pressed={l.id === level} onClick={() => { setLevel(l.id); setRivalLevel(l.id); }}>
                        {l.label}
                      </button>
                    ))}
                  </span>
                </div>
                <p className={styles.small}>
                  {levelOf(level).label}: {levelOf(level).about}. Winning pays {levelOf(level).coins} coins.
                </p>
              </>
            )}
            {error && <p className={styles.error} role="alert">{error}</p>}
          </>
        )}
        <div className={styles.buttons}>
          {!shut && (
            <button className={styles.main} disabled={busy} onClick={() => void go()} data-battle-invite-all>
              {busy ? 'Writing questions...' : rival ? 'Start' : session.peers.length === 1 ? `Challenge ${session.peers[0].name}` : 'Challenge everyone'}
            </button>
          )}
          <button className={styles.plain} onClick={onClose}>{shut ? 'OK' : 'Cancel'}</button>
        </div>
      </div>
    </div>
  );
}

function Lobby({ battle, me, alone }: { battle: Battle; me: string | null; alone: boolean }) {
  const mine = battle.master === me;
  const ready = battle.players.length >= 2;
  return (
    <>
      <h2 className={styles.title}>Quiz battle</h2>
      <p className={styles.soft}>{battle.title}, {battle.count} questions</p>
      <ul className={styles.players} aria-label="Who's playing">
        {battle.players.map((p) => (
          <li key={p.id}>{p.name}{p.id === me && ' (you)'}</li>
        ))}
      </ul>
      <p className={styles.soft}>
        {!mine ? `Waiting for ${battle.masterName} to start...`
          : ready ? 'Start when everyone you want is in.'
          : alone ? 'Nobody else is here any more.'
          : 'Invitation sent. Waiting for someone to join...'}
      </p>
      <div className={styles.buttons}>
        {mine && <button className={styles.main} disabled={!ready} onClick={beginBattle}>Start</button>}
        <button className={styles.plain} onClick={leaveBattle}>{mine ? 'Call it off' : 'Leave'}</button>
      </div>
    </>
  );
}

function Round({ battle, me }: { battle: Battle; me: string | null }) {
  const q = battle.question!;
  const shown = battle.phase === 'reveal';
  // Whoever hasn't scored yet still has a place on the board.
  const board = battle.scores.length ? battle.scores : battle.players.map((p) => ({ ...p, score: 0, right: 0, gain: 0 }));
  const gain = battle.scores.find((s) => s.id === me)?.gain ?? 0;
  return (
    <>
      <div className={styles.top}>
        <span>Question {q.n + 1} of {q.of}{q.double && <b className={styles.double}>Double points</b>}</span>
        <button className={styles.quit} onClick={leaveBattle}>Leave</button>
      </div>
      <div className={styles.bar} aria-hidden="true">
        <span key={q.n} style={{ animationDuration: `${q.seconds}s`, animationPlayState: shown ? 'paused' : 'running' }} />
      </div>
      <p className={styles.prompt}><MathText text={q.prompt} /></p>
      <div className={styles.columns}>
        <ol className={styles.options}>
          {q.options.map((o, i) => (
            <li key={i}>
              <button
                className={[
                  styles.option,
                  battle.choice === i ? styles.picked : '',
                  shown && i === battle.answer ? styles.right : '',
                  shown && i === battle.choice && i !== battle.answer ? styles.wrong : '',
                ].join(' ')}
                disabled={battle.choice !== null || shown}
                onClick={() => pickChoice(i)}
              >
                <kbd>{i + 1}</kbd>
                <span><MathText text={o} /></span>
              </button>
            </li>
          ))}
        </ol>
        <ul className={styles.board} aria-label="Scores">
          {board.map((s) => (
            <li key={s.id} className={s.id === me ? styles.me : undefined}>
              <span className={styles.name}>{s.name}</span>
              <span className={styles.score}>{s.score}</span>
              <span className={styles.state}>{shown ? (s.gain ? `+${s.gain}` : '-') : battle.picked.includes(s.id) || (s.id === me && battle.choice !== null) ? 'ready' : '...'}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.soft} role="status">
        {shown
          ? battle.choice === battle.answer ? `Right! +${gain}` : battle.choice === null ? "Time's up." : 'Not that one.'
          : battle.choice !== null ? 'Waiting for the others...' : 'Click, or press 1 to 4.'}
      </p>
    </>
  );
}

function Results({ battle, me }: { battle: Battle; me: string | null }) {
  const [first, second] = battle.scores;
  const tie = !!first && !!second && first.score === second.score;
  const heading = battle.why ? 'Battle over' : !first ? 'Battle over' : tie ? "It's a tie!" : first.id === me ? 'You win!' : `${first.name} wins!`;
  return (
    <>
      <h2 className={styles.big}>{heading}</h2>
      {battle.why && <p className={styles.soft}>{battle.why}</p>}
      <ol className={styles.podium}>
        {battle.scores.map((s) => {
          const rank = battle.scores.findIndex((o) => o.score === s.score);
          return (
            <li key={s.id} className={s.id === me ? styles.me : undefined}>
              <b>{place(rank)}</b>
              <span className={styles.name}>{s.name}</span>
              <span>{s.right} right</span>
              <span className={styles.score}>{s.score}</span>
            </li>
          );
        })}
      </ol>
      {battle.coins > 0 && (
        <p className={styles.coins}>
          <Coin size={18} /> +{battle.coins} coins
        </p>
      )}
      <p className={styles.small}>Winning pays {winCoins(battle)} coins, up to {PAID_WINS} times a day. Getting 7 in 10 right counts as studying today.</p>
      <div className={styles.buttons}>
        <button className={styles.main} onClick={() => { leaveBattle(); bus.emit('open-quiz-battle', battle.solo ? { rival: battle.solo.rivals[0] } : undefined); }}>Play again</button>
        <button className={styles.plain} onClick={leaveBattle}>Close</button>
      </div>
    </>
  );
}
