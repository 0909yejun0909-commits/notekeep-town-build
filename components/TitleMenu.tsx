'use client';

import { TEST_MODE } from '@/lib/testMode';
import { useEffect, useState } from 'react';
import styles from './TitleMenu.module.css';
import pixel from './pixelUi.module.css';
import CharacterCreator from './CharacterCreator';
import TitleFrame from './TitleFrame';
import Spotlight from './Spotlight';
import spot from './Spotlight.module.css';
import { openDemoVault, openOwnWorld, openTown, VaultError } from '@/lib/vault/open';
import { MAX_OWN_WORLDS, MAX_WORLD_NAME, addOwnWorld, homeName, ownWorlds, worldNameProblem, worldPrice, type OwnWorld } from '@/lib/ownWorlds';
import { bus } from '@/game/bus';
import { sfx } from '@/game/audio/sfx';
import type { VaultHandle } from '@/lib/types';
import { endTutorial, markTutorialOffered, startTutorial, tutorialOffered } from '@/lib/tutorial';

type Choice = 'town' | 'demo' | 'hero' | 'credits' | 'back' | 'new' | `world:${string}`;

const ITEMS: Array<[Choice, string]> = [
  ['town', 'Your town'],
  ['demo', 'Tutorial'],
  ['hero', 'Your hero'],
  ['credits', 'Credits'],
];

const HOME_WORLD: Choice = 'world:';

const DEVELOPERS = ['Jayden Yang', 'Jason Kim', 'Roy Park', 'Ian Hsu'];

export default function TitleMenu({ onVault, notice }: { onVault: (vault: VaultHandle) => void; notice?: string | null }) {
  const [view, setView] = useState<'menu' | 'worlds' | 'name' | 'hero' | 'credits'>('menu');
  const [cursor, setCursor] = useState(0);
  // "Your town" asks which of the player's worlds to open: the first, those they've made, or a new one.
  const [worlds, setWorlds] = useState<OwnWorld[]>([]);
  const [home, setHome] = useState('');
  const [newName, setNewName] = useState('');
  useEffect(() => {
    setWorlds(ownWorlds());
    setHome(homeName());
  }, []);
  const items: Array<[Choice, string]> =
    view === 'worlds'
      ? [
          [HOME_WORLD, home],
          ...worlds.map((w): [Choice, string] => [`world:${w.id}`, w.name]),
          ...(worlds.length < MAX_OWN_WORLDS ? [['new', worldPrice(worlds.length) === 0 ? '+ New world (free)' : '+ New world'] as [Choice, string]] : []),
          ['back', 'Back'],
        ]
      : ITEMS;
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  // Known only in the browser, so set after the page has hydrated.
  const [testMode, setTestMode] = useState(false);
  useEffect(() => setTestMode(TEST_MODE), []);
  // The very first visit points at the Tutorial, with everything else shaded.
  const [firstVisit, setFirstVisit] = useState(false);

  useEffect(() => {
    if (tutorialOffered()) return;
    setFirstVisit(true);
    setCursor(ITEMS.findIndex(([c]) => c === 'demo'));
  }, []);

  // open() must be called synchronously from the click/keydown handler: the folder picker
  // needs the user activation that event carries.
  const load = async (open: () => Promise<VaultHandle | null>, message: string) => {
    setBusy(true);
    setStatus(message);
    try {
      const vault = await open();
      if (vault) return onVault(vault);
      setStatus(null);
    } catch (err) {
      setStatus(err instanceof VaultError ? err.message : "Couldn't read that folder.");
    }
    endTutorial();
    setBusy(false);
  };

  const moveTo = (i: number) => {
    if (i === cursor) return;
    sfx('move');
    setCursor(i);
  };

  const choose = (choice: Choice) => {
    if (busy) return;
    sfx('select');
    if (choice === 'back') {
      setStatus(null);
      setView('menu');
      return setCursor(0);
    }
    setStatus(null);
    if (choice === 'town') {
      setView('worlds');
      return setCursor(0);
    }
    if (choice === 'new') {
      // Coins are in a town's purse, and none is open here.
      const price = worldPrice(worlds.length);
      if (price > 0) return setStatus(`Your next world costs ${price} coins. Open a world, then make it from Travel, under My worlds.`);
      setNewName('');
      return setView('name');
    }
    if (choice !== 'hero' && choice !== 'credits') {
      markTutorialOffered();
      setFirstVisit(false);
    }
    if (choice === HOME_WORLD) load(openTown, `Opening ${home === 'Your town' ? 'your town' : home}...`);
    else if (choice.startsWith('world:')) {
      const world = worlds.find((w) => `world:${w.id}` === choice)!;
      load(() => openOwnWorld(world), `Opening ${world.name}...`);
    }
    else if (choice === 'demo') {
      startTutorial();
      load(openDemoVault, 'Starting the tutorial...');
    } else setView(choice === 'hero' ? 'hero' : 'credits');
  };

  const makeWorld = () => {
    const problem = worldNameProblem(newName, [home, ...worlds.map((w) => w.name)]);
    if (problem) return setStatus(problem);
    const world = addOwnWorld(newName);
    if (!world) return setStatus("This browser couldn't keep another world.");
    sfx('select');
    setWorlds(ownWorlds());
    setView('worlds');
    markTutorialOffered();
    load(() => openOwnWorld(world), `Making ${world.name}...`);
  };

  const dismissPointer = () => {
    markTutorialOffered();
    setFirstVisit(false);
  };

  const closeHero = () => {
    bus.emit('appearance-changed', undefined);
    setView('menu');
  };

  // Any of Escape, Enter or Space leaves the credits.
  useEffect(() => {
    if (view !== 'credits') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      setView('menu');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view]);

  useEffect(() => {
    if (view !== 'menu' && view !== 'worlds') return;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      if (k === 'ArrowUp' || k === 'w' || k === 'W') moveTo((cursor + items.length - 1) % items.length);
      else if (k === 'ArrowDown' || k === 's' || k === 'S') moveTo((cursor + 1) % items.length);
      else if (k === 'Enter' || k === ' ') {
        if (!e.repeat) choose(items[cursor][0]);
      } else if (k === 'Escape' && view === 'worlds') choose('back');
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <TitleFrame
      subtitle="Your notes, as a town you can walk around"
      hint={
        view === 'menu' || view === 'worlds'
          ? 'Arrow keys to choose, Enter to select'
          : view === 'credits'
            ? 'Enter or Esc to go back'
            : view === 'name'
            ? 'Enter to make it, Esc to go back'
            : 'Up/Down picks a row, Left/Right changes it, Enter when done'
      }
    >
      {view === 'menu' || view === 'worlds' ? (
        <div className={pixel.parchment}>
          <ul role="menu" className={`${styles.menu} ${view === 'worlds' ? styles.worlds : ''}`}>
            {items.map(([choice, label], i) => (
              <li key={choice} role="none">
                <button
                  role="menuitem"
                  data-tour={choice === 'demo' ? 'tutorial' : choice === 'town' ? 'your-town' : undefined}
                  className={`${pixel.item} ${i === cursor ? pixel.current : ''}`}
                  disabled={busy}
                  onMouseEnter={() => moveTo(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(choice)}
                >
                  <span className={`${pixel.cursor} ${i === cursor && !busy ? '' : pixel.cursorIdle}`} />
                  {label}
                </button>
              </li>
            ))}
          </ul>
          {(status ?? notice) && <p className={styles.status}>{status ?? notice}</p>}
        </div>
      ) : view === 'name' ? (
        <form
          className={`${pixel.parchment} ${styles.namer}`}
          onSubmit={(e) => {
            e.preventDefault();
            makeWorld();
          }}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Escape') choose('town');
          }}
        >
          <label className={styles.namerLabel}>
            Name your new world
            <input className={styles.namerInput} autoFocus value={newName} maxLength={MAX_WORLD_NAME} placeholder="Biology class" spellCheck={false} onChange={(e) => setNewName(e.target.value)} />
          </label>
          <button type="submit" className={`${pixel.item} ${pixel.current}`}>
            <span className={pixel.cursor} />
            Make it
          </button>
          {status && <p className={styles.status}>{status}</p>}
        </form>
      ) : view === 'credits' ? (
        <div className={`${pixel.parchment} ${styles.credits}`}>
          <h2 className={styles.creditsTitle}>Credits</h2>
          <p className={styles.creditsRole}>Art</p>
          <p>
            <a href="https://kenmi-art.itch.io/" target="_blank" rel="noreferrer" className={styles.creditsLink}>
              Kenmi (kenmi-art.itch.io)
            </a>
          </p>
          <p className={styles.creditsRole}>Developers</p>
          <ul className={styles.creditsNames}>
            {DEVELOPERS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <button
            className={`${pixel.item} ${pixel.current} ${styles.creditsBack}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setView('menu')}
          >
            <span className={pixel.cursor} />
            Back
          </button>
        </div>
      ) : (
        <CharacterCreator onDone={closeHero} />
      )}
      {firstVisit && view === 'menu' && !busy && (
        <Spotlight
          holes={() => [document.querySelector('[data-tour="tutorial"]')?.getBoundingClientRect() ?? null]}
          avoid={() => [document.querySelector('[role="menu"]')?.getBoundingClientRect() ?? null]}
          actions={
            <>
              <button className={`${spot.button} ${spot.quiet}`} onMouseDown={(e) => e.preventDefault()} onClick={dismissPointer}>
                No thanks
              </button>
              <button className={`${spot.button} ${spot.primary}`} onMouseDown={(e) => e.preventDefault()} onClick={() => choose('demo')}>
                Start tutorial
              </button>
            </>
          }
        >
          <p>New here? Start with the Tutorial: it shows you how to write notes, earn coins and spend them.</p>
        </Spotlight>
      )}
      {testMode && (
        <div className={styles.testMode} title="Opened with ?test: the town in this browser is wiped every time the page opens.">
          Test mode: starts fresh every time
        </div>
      )}
    </TitleFrame>
  );
}
