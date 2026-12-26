'use client';

import { TEST_MODE } from '@/lib/testMode';
import { useEffect, useMemo, useState } from 'react';
import styles from './TitleMenu.module.css';
import pixel from './pixelUi.module.css';
import CharacterCreator from './CharacterCreator';
import TitleFrame from './TitleFrame';
import Spotlight from './Spotlight';
import spot from './Spotlight.module.css';
import { openDemoVault, openOwnWorld, openTown, VaultError } from '@/lib/vault/open';
import { HOME, MAX_OWN_WORLDS, MAX_WORLD_NAME, addOwnWorld, homeName, ownWorlds, removeOwnWorld, townKey, townKeys, worldNameProblem, worldPrice, type OwnWorld } from '@/lib/ownWorlds';
import { coinsAcross, spendAcross } from '@/lib/walletStore';
import Coin from './Coin';
import { takePicker } from '@/lib/multiplayer/travel';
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
    if (takePicker()) setView('worlds');
  }, []);
  const items: Array<[Choice, string]> =
    view === 'worlds'
      ? [
          [HOME_WORLD, home],
          ...worlds.map((w): [Choice, string] => [`world:${w.id}`, w.name]),
          ...(worlds.length < MAX_OWN_WORLDS ? [['new', '+ New world'] as [Choice, string]] : []),
          ['back', 'Back'],
        ]
      : ITEMS;
  // A new world is paid for with the coins in all of the player's worlds together.
  const price = worldPrice(worlds.length);
  const picking = view === 'worlds' || view === 'name';
  const coins = useMemo(() => (picking ? coinsAcross(townKeys()) : 0), [picking, worlds]);
  const coinsOf = (choice: Choice) => (choice.startsWith('world:') ? coinsAcross([townKey(choice.slice(6) || HOME)]) : 0);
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
      if (coins < price) return setStatus(`You have ${coins} of the ${price} coins. Write notes to earn more!`);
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
    if (!spendAcross(townKeys(), price)) {
      removeOwnWorld(world.id);
      return setStatus(`You need ${price} coins for another world.`);
    }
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

  // With many worlds the list scrolls: the one the cursor is on stays in sight.
  useEffect(() => {
    if (view === 'worlds') document.querySelectorAll('[role="menuitem"]')[cursor]?.scrollIntoView({ block: 'nearest' });
  }, [view, cursor]);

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
            ? 'Type a name, then Enter'
            : 'Arrow keys work too. Enter when done'
      }
    >
      {view === 'menu' || view === 'worlds' ? (
        <div className={`${pixel.parchment} ${view === 'worlds' ? styles.picker : ''}`}>
          {view === 'worlds' && <h2 className={styles.pickerTitle}>Your worlds</h2>}
          <ul role="menu" className={`${styles.menu} ${view === 'worlds' ? styles.worlds : ''}`}>
            {items.map(([choice, label], i) => (
              <li key={choice} role="none" className={view === 'worlds' && (choice === 'new' || choice === 'back') ? styles[choice] : undefined}>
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
                  <span className={styles.itemLabel}>{label}</span>
                  {choice === 'new' && (
                    <span className={`${styles.tag} ${coins < price ? styles.short : ''}`}>
                      {price === 0 ? 'Free' : <><Coin size={16} /> {price}</>}
                    </span>
                  )}
                  {choice.startsWith('world:') && (
                    <span className={styles.purse} title="Coins in this world">
                      <Coin size={16} /> {coinsOf(choice)}
                    </span>
                  )}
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
          <h2 className={styles.pickerTitle}>New world</h2>
          <input className={`${pixel.field} ${styles.namerInput}`} autoFocus aria-label="Name your new world" value={newName} maxLength={MAX_WORLD_NAME} placeholder="Name it" spellCheck={false} onChange={(e) => {
              setNewName(e.target.value);
              setStatus(null);
            }} />
          <p className={styles.namerNote}>{status ?? (price === 0 ? 'This one is free.' : `You have ${coins} coins across your worlds.`)}</p>
          <div className={styles.namerButtons}>
            <button type="button" className={styles.quiet} onClick={() => choose('town')}>
              Back
            </button>
            <button type="submit" className={styles.buy}>
              {price === 0 ? 'Make it' : <>Buy for <Coin size={16} /> {price}</>}
            </button>
          </div>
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
        <CharacterCreator onDone={closeHero} tip="You can also change your hero at a wardrobe, in any house. Get one with Customize." />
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
