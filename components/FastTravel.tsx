'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { NoteRef } from '@/lib/types';
import { openedPreset, presetOutdated, presetStarted, useVault } from '@/lib/vault/open';
import { HOME_CODE, PRESETS, presetByCode, type Preset } from '@/lib/presets/worlds';
import { HOME, MAX_OWN_WORLDS, MAX_WORLD_NAME, addOwnWorld, homeName, openedOwnWorld, renameOwnWorld, townKeys, ownWorldCode, ownWorlds, removeOwnWorld, worldNameProblem, worldPrice, type OwnWorld } from '@/lib/ownWorlds';
import { coinsAcross, spendAcross, useWallet } from '@/lib/walletStore';
import Coin from './Coin';
import { END_MESSAGES } from '@/lib/multiplayer/session';
import { useHostStatus } from '@/lib/multiplayer/host';
import { forgetWorld, toWorldPicker, travelTo, useTravel, visitedWorlds, type VisitedWorld } from '@/lib/multiplayer/travel';
import { formatCode, normalizeCode } from '@/lib/multiplayer/worldCode';
import { useTutorialStep } from '@/lib/tutorial';
import { buildIndex, escapeRe, searchIndex, type Destination } from '@/lib/noteSearch';
import { bus } from '@/game/bus';
import styles from './FastTravel.module.css';

// The bar along the top: places in this town, then the other worlds there are to travel to.
type Tab = 'here' | 'mine' | 'activity' | 'course' | 'friends';
const TABS: [Tab, string][] = [['here', 'This town'], ['mine', 'My worlds'], ['activity', 'Activities'], ['course', 'AP courses'], ['friends', 'Friends']];

// Another world in the list: a ready-made one, one of the player's own, or a friend's. `make` is the
// row that starts a new one.
type WorldRow = { key: string; name: string; code: string; about: string; preset?: Preset; friend?: VisitedWorld; mine?: string; here?: boolean; make?: boolean };

const MAX_RESULTS = 8;
const MAX_RECENT = 5;

function Highlight({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return <>{text}</>;
  const parts = text.split(new RegExp(`(${words.map(escapeRe).join('|')})`, 'ig'));
  return (
    <>
      {parts.map((p, i) =>
        words.some((w) => p.toLowerCase() === w) ? <mark key={i} className={styles.mark}>{p}</mark> : p,
      )}
    </>
  );
}

// A window of the preview around the first matched word, so a hit deep in a note is visible.
function snippet(preview: string, words: string[]): string {
  const lower = preview.toLowerCase();
  const at = Math.min(...words.map((w) => lower.indexOf(w)).filter((i) => i >= 0));
  if (!Number.isFinite(at) || at < 40) return preview.slice(0, 90);
  return '…' + preview.slice(at - 30, at + 60);
}

function isTypingElsewhere(target: EventTarget | null, own: HTMLInputElement | null) {
  if (!(target instanceof HTMLElement) || target === own) return false;
  return target.isContentEditable || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';
}

export default function FastTravel() {
  const { vault } = useVault();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState<Tab>('here');
  const [friends, setFriends] = useState<VisitedWorld[]>([]);
  const [mine, setMine] = useState<OwnWorld[]>([]);
  // The name being typed, for a new world or (`renaming`: its id) one there already; null otherwise.
  const [naming, setNaming] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const wallet = useWallet();
  const host = useHostStatus();
  const [error, setError] = useState<string | null>(null);
  // The world whose Start over was clicked once: again throws the player's copy away.
  const [asking, setAsking] = useState<string | null>(null);
  const travelling = useTravel().phase !== 'idle';
  // The tutorial's town is all there is until it's done.
  const tutorial = useTutorialStep() !== null;
  const [recent, setRecent] = useState<string[]>([]);
  const [shortcut, setShortcut] = useState('Ctrl K');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const editorOpen = useRef(false);

  const index = useMemo(() => (vault ? buildIndex(vault.world) : []), [vault]);

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut('⌘K');
  }, []);

  // Remember notes the player opened, however they got there, for the empty-query list.
  // The editors hold unsaved work, so fast travel stays shut while either is up.
  useEffect(() => {
    const onNote = ({ note }: { note: NoteRef }) =>
      setRecent((r) => [note.id, ...r.filter((id) => id !== note.id)].slice(0, MAX_RECENT));
    const onEditorOpen = () => (editorOpen.current = true);
    const onEditorClose = () => (editorOpen.current = false);
    bus.on('open-note', onNote);
    bus.on('open-interior-editor', onEditorOpen);
    bus.on('open-exterior-editor', onEditorOpen);
    bus.on('close-interior-editor', onEditorClose);
    bus.on('close-exterior-editor', onEditorClose);
    return () => {
      bus.off('open-note', onNote);
      bus.off('open-interior-editor', onEditorOpen);
      bus.off('open-exterior-editor', onEditorOpen);
      bus.off('close-interior-editor', onEditorClose);
      bus.off('close-exterior-editor', onEditorClose);
    };
  }, []);

  const show = () => {
    if (editorOpen.current) return;
    // Travel replaces whatever was open, and closing it here keeps the reader's own Escape
    // handler from also firing while the search box is up.
    bus.emit('close-note', undefined);
    bus.emit('close-shelf', undefined);
    setQuery('');
    setActive(0);
    setError(null);
    setAsking(null);
    setFriends(visitedWorlds());
    setMine(ownWorlds());
    setNaming(null);
    setOpen(true);
  };

  // Capture phase so the shortcut wins over Phaser and the other overlays.
  useEffect(() => {
    if (!vault) return;
    function onKey(e: KeyboardEvent) {
      if (!((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) return;
      if (isTypingElsewhere(e.target, inputRef.current)) return;
      e.preventDefault();
      e.stopPropagation();
      if (open) setOpen(false);
      else show();
    }
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [vault, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);

  const results = useMemo(() => {
    if (words.length === 0) {
      const byKey = new Map(index.map((d) => [d.key, d]));
      const recents = recent.map((id) => byKey.get('note:' + id)).filter((d): d is Destination => !!d);
      const houses = index.filter((d) => d.kind === 'house');
      return [...recents, ...houses].slice(0, MAX_RESULTS);
    }
    return searchIndex(index, query, MAX_RESULTS);
  }, [index, words, query, recent]);

  // A friend's world code typed in full, as ABCD-EFGH-JKLM or run together. Twelve letters are also
  // just twelve letters ("Related Rates"), so a place here with that name comes before a guess.
  const friendCode = /^[^\s-]{4}([\s-]?)[^\s-]{4}\1[^\s-]{4}$/.test(query.trim()) && (query.includes('-') || results.length === 0) ? normalizeCode(query) : null;

  // The other worlds to list: those on this tab, or, with something typed, any that match it by
  // name or code. A friend's whole code typed in is a place to go too.
  const worlds = useMemo<WorldRow[]>(() => {
    const here = openedPreset();
    const at = openedOwnWorld();
    const own: WorldRow[] = [
      { key: HOME, name: homeName(), code: HOME_CODE, about: 'Choose between your worlds', mine: HOME, here: at === HOME },
      ...mine.map((w): WorldRow => ({ key: `my-${w.id}`, name: w.name, code: ownWorldCode(w), about: 'A world you made', mine: w.id, here: at === w.id })),
    ];
    const home = own.filter((w) => w.key === HOME && !w.here);
    const ready = PRESETS.filter((p) => p !== here).map((p): WorldRow => ({ key: p.id, name: p.name, code: p.code, about: p.blurb, preset: p }));
    const known = friends.map((f): WorldRow => ({ key: f.code, name: `${f.name}'s world`, code: formatCode(f.code), about: 'Open while its owner is in it', friend: f }));
    if (words.length > 0) {
      const exact = presetByCode(query);
      const all = [...own.filter((w) => !w.here), ...ready, ...known];
      const found = all.filter((w) => w.preset === exact && !!exact || words.every((word) => `${w.name} ${w.code} ${w.about}`.toLowerCase().includes(word)));
      if (friendCode && !found.some((w) => normalizeCode(w.code) === friendCode)) found.unshift({ key: friendCode, name: "A friend's world", code: formatCode(friendCode), about: 'Teleport to the world with this code' });
      const first = (w: WorldRow) => Number((!!exact && w.preset === exact) || w.name.toLowerCase() === query.trim().toLowerCase());
      return found.sort((a, b) => first(b) - first(a));
    }
    if (tab === 'here') return [];
    if (tab === 'mine') return mine.length < MAX_OWN_WORLDS ? [...own, { key: 'make', name: 'New world', code: '', about: 'Another town of your own, for a class, a club or anything else', make: true }] : own;
    return [...home, ...(tab === 'friends' ? known : ready.filter((w) => w.preset!.group === tab))];
  }, [tab, words, query, friendCode, friends, mine, open]);

  const price = worldPrice(mine.length);
  // Paid for with the coins in all of the player's own worlds, this one's first.
  const coins = useMemo(() => (open ? coinsAcross(townKeys()) : 0), [open, mine, wallet.balance]);
  const canPay = coins >= price;

  // One list for the arrow keys: places here first, unless another tab is open.
  const places = words.length > 0 || tab === 'here' ? results : [];
  const worldsFirst = words.length > 0 && worlds.length > 0 && (tab !== 'here' || !!presetByCode(query) || !!friendCode || worlds[0].name.toLowerCase() === query.trim().toLowerCase());
  const total = places.length + worlds.length;

  useEffect(() => {
    if (travelling) setOpen(false);
  }, [travelling]);

  const goTo = async (code: string, restart = false) => {
    if (tutorial) return setError("That's how you'd go! Finish the tutorial first, then every world here is open to you.");
    setError(null);
    const r = await travelTo(code, restart);
    if (r === 'bad-code') setError(END_MESSAGES['bad-code']);
    if (r === 'unsaved') setError("Couldn't save the open note first. Try again.");
  };
  const pick = (w: WorldRow) => {
    if (w.make) {
      if (tutorial) return void goTo('');
      setRenaming(null);
      setError(canPay ? null : `You have ${coins} of the ${price} coins across your worlds. Notes, quizzes and achievements earn more.`);
      return setNaming(canPay ? '' : null);
    }
    if (w.key === HOME && !tutorial) {
      setOpen(false);
      return void toWorldPicker(host.state === 'open' || host.state === 'opening');
    }
    if (w.here) return setOpen(false);
    void goTo(w.code);
  };
  const make = async () => {
    const name = naming ?? '';
    const others = [{ id: HOME, name: homeName() }, ...mine].filter((w) => w.id !== renaming).map((w) => w.name);
    const problem = worldNameProblem(name, others);
    if (problem) return setError(problem);
    if (renaming) {
      renameOwnWorld(renaming, name);
      setMine(ownWorlds());
      setNaming(null);
      setError(null);
      return inputRef.current?.focus();
    }
    // Written down before it's paid for, and crossed out again if the coins aren't there.
    const world = addOwnWorld(name);
    if (!world) return setError("This browser couldn't keep another world.");
    if (!spendAcross(townKeys(), price)) {
      removeOwnWorld(world.id);
      return setError(`You need ${price} coins for another world.`);
    }
    setMine(ownWorlds());
    setNaming(null);
    await goTo(ownWorldCode(world));
  };
  const pickTab = (t: Tab) => {
    setNaming(null);
    setTab(t);
    setQuery('');
    setActive(0);
    setAsking(null);
    setError(null);
    inputRef.current?.focus();
  };

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!vault) return null;

  const travel = (d: Destination) => {
    setOpen(false);
    bus.emit('fast-travel', d.kind === 'note' ? { houseId: d.houseId, roomId: d.roomId, noteId: d.note.id } : { houseId: d.houseId });
  };

  if (!open) {
    return (
      <button className={styles.launcher} data-tour="travel" onClick={show} title="Travel to a note, a house or another world">
        Travel <kbd className={styles.kbd}>{shortcut}</kbd>
      </button>
    );
  }

  const placeAt = (i: number) => (worldsFirst ? i + worlds.length : i);
  const worldAt = (i: number) => (worldsFirst ? i : i + places.length);
  const enter = () => {
    const p = places[worldsFirst ? active - worlds.length : active];
    const w = worlds[worldsFirst ? active : active - places.length];
    if (p) travel(p);
    else if (w) pick(w);
    // Something typed that's nowhere: said as a code that isn't one, on the tabs for worlds.
    else if (query.trim() && tab !== 'here') void goTo(query);
  };

  const worldRows = worlds.map((w, i) => {
    const at = worldAt(i);
    const started = w.preset && presetStarted(w.preset);
    const newer = w.preset && presetOutdated(w.preset);
    return (
      <div key={w.key} className={styles.worldRow} onMouseMove={() => setActive(at)}>
        <button data-index={at} data-travel-world={w.code} className={`${styles.row} ${at === active ? styles.active : ''}`} onClick={() => pick(w)}>
          <span className={`${styles.icon} ${w.make ? styles.iconMake : styles.iconWorld}`}>{w.make ? '+' : ''}</span>
          <span className={styles.text}>
            <span className={styles.title}>
              <Highlight text={w.name} words={words} />
            </span>
            <span className={styles.preview}>{w.about}</span>
          </span>
          {started && <span className={styles.yours}>{newer ? 'New notes' : 'Your copy'}</span>}
          {w.here && <span className={styles.yours}>You&apos;re here</span>}
          {w.make ? (
            <span className={styles.price}>{price === 0 ? 'Free' : <><Coin size={16} /> {price}</>}</span>
          ) : (
            !w.mine && <span className={styles.code}>{w.code}</span>
          )}
        </button>
        {at === active && started && (
          <button
            className={styles.side}
            title={`Throws away your copy, with any notes you added, for ${newer ? 'one with the new notes' : 'a new one'}`}
            onClick={() => (asking === w.key ? void goTo(w.code, true) : setAsking(w.key))}
          >
            {asking === w.key ? 'Lose your changes?' : 'Start over'}
          </button>
        )}
        {at === active && w.mine && !tutorial && (
          <button
            className={styles.side}
            onClick={() => {
              setRenaming(w.mine!);
              setError(null);
              setNaming(w.name);
            }}
          >
            Rename
          </button>
        )}
        {at === active && w.friend && (
          <button
            className={styles.side}
            onClick={() => {
              forgetWorld(w.friend!.code);
              setFriends(visitedWorlds());
            }}
          >
            Forget
          </button>
        )}
      </div>
    );
  });

  const recentCount = words.length === 0 ? results.filter((d) => d.kind === 'note').length : 0;

  return (
    <div
      className={styles.backdrop}
      onClick={() => setOpen(false)}
      onKeyDown={(e) => {
        // From a button that was clicked; the search box has its own keys.
        e.stopPropagation();
        if (e.key === 'Escape') setOpen(false);
      }}
      onKeyUp={(e) => e.stopPropagation()}
    >
      <div className={styles.panel} data-panel="travel" onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <span className={styles.label}>Travel to</span>
          <input
            ref={inputRef}
            className={styles.input}
            value={query}
            placeholder={tab === 'here' ? 'a note, a house, a world or its code…' : 'a world or its code, like AP-BIO…'}
            spellCheck={false}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              // Keep Phaser's window-level key handlers (WASD, arrows, Space) from eating keystrokes.
              e.stopPropagation();
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, total - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === 'Tab') {
                e.preventDefault();
                const at = TABS.findIndex(([t]) => t === tab);
                pickTab(TABS[(at + (e.shiftKey ? TABS.length - 1 : 1)) % TABS.length][0]);
              } else if (e.key === 'Enter') {
                e.preventDefault();
                enter();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                setOpen(false);
              }
            }}
            onKeyUp={(e) => e.stopPropagation()}
          />
        </div>

        <div className={styles.tabs} role="tablist">
          {TABS.map(([t, label]) => (
            <button key={t} role="tab" aria-selected={tab === t} data-travel-tab={t} className={`${styles.tab} ${tab === t ? styles.tabOn : ''}`} onClick={() => pickTab(t)}>
              {label}
            </button>
          ))}
        </div>

        {naming !== null && (
          <form
            className={styles.maker}
            data-new-world
            onSubmit={(e) => {
              e.preventDefault();
              void make();
            }}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key !== 'Escape') return;
              e.preventDefault();
              setNaming(null);
              setError(null);
              inputRef.current?.focus();
            }}
            onKeyUp={(e) => e.stopPropagation()}
          >
            <input key={renaming ?? 'new'} className={styles.input} autoFocus onFocus={(e) => e.target.select()} value={naming} maxLength={MAX_WORLD_NAME} placeholder={renaming ? 'Its new name' : 'Name your new world'} spellCheck={false} onChange={(e) => setNaming(e.target.value)} />
            <button type="submit" className={styles.makeButton}>
              {renaming ? 'Rename' : price === 0 ? 'Make it, free' : <>Make it for <Coin size={16} /> {price}</>}
            </button>
          </form>
        )}

        <div ref={listRef} className={styles.list} data-tour="travel-list">
          {error && <div className={styles.empty} role="alert">{error}</div>}
          {total === 0 && !error && (
            <div className={styles.empty}>
              {words.length > 0 ? `Nothing matches “${query}”.` : tab === 'friends' ? "Type a friend's code above to teleport to their world. Worlds you've visited are kept here." : 'Nowhere to go yet.'}
            </div>
          )}
          {worldsFirst && worldRows}
          {places.map((d, i) => (
            <div key={d.key} style={{ display: 'contents' }}>
              {words.length === 0 && i === 0 && recentCount > 0 && <div className={styles.section}>Recent</div>}
              {words.length === 0 && i === recentCount && <div className={styles.section}>Houses</div>}
              <button
                data-index={placeAt(i)}
                className={`${styles.row} ${placeAt(i) === active ? styles.active : ''}`}
                onMouseMove={() => setActive(placeAt(i))}
                onClick={() => travel(d)}
              >
                <span className={`${styles.icon} ${d.kind === 'house' ? styles.iconHouse : ''}`} />
                <span className={styles.text}>
                  <span className={styles.title}>
                    <Highlight text={d.title} words={words} />
                  </span>
                  <span className={styles.where}>
                    <Highlight text={d.where} words={words} />
                  </span>
                  {d.kind === 'note' && d.preview && (
                    <span className={styles.preview}>
                      <Highlight text={snippet(d.preview, words)} words={words} />
                    </span>
                  )}
                </span>
                {d.kind === 'house' && <span className={styles.badge}>{d.preview}</span>}
              </button>
            </div>
          ))}
          {!worldsFirst && worldRows}
        </div>

        <div className={styles.hint}>Tab to switch · ↑↓ to choose · Enter to travel · Esc to stay put</div>
      </div>
    </div>
  );
}
