'use client';

import { useEffect, useRef, useState } from 'react';
import type { WorldModel } from '@/lib/types';
import { bus } from '@/game/bus';
import Coin from './Coin';
import ThemeTab from './ThemeTab';
import { useSession } from '@/lib/multiplayer/session';
import styles from './TownEditor.module.css';
import { useWallet } from '@/lib/walletStore';
import { replaceWorld, useVault } from '@/lib/vault/open';
import {
  BRUSH, GROUND_KINDS, TOWN_PROPS, type StoredHouse, type TownPropId, type TownPropSpec, type TownTool,
} from '@/lib/townEdits';

type Tab = 'decorate' | 'ground' | 'houses' | 'theme' | 'clear';
const TABS: Array<[Tab, string]> = [
  ['decorate', 'Decorate'],
  ['ground', 'Ground'],
  ['houses', 'Houses'],
  ['theme', 'Theme'],
  ['clear', 'Clear'],
];
// The three ways of taking things away.
const CLEARERS = [
  { kind: 'cut', icon: 'axe', name: 'Axe', about: 'Trees' },
  { kind: 'remove', icon: 'bag', name: 'Pick up', about: 'Decorations' },
  { kind: 'clear', icon: 'cross', name: 'Remove', about: 'Anything' },
] as const;

const GROUND_SWATCH: Record<string, string> = { path: '#e4a672', tall: '#265c42', water: '#0095e9', grass: '#3e8948' };

const sameTool = (a: TownTool | null, b: TownTool) => JSON.stringify(a) === JSON.stringify(b);

// 9x9 pixel icons for the axe and the bag, drawn 4x.
const ICONS = {
  axe: {
    rows: ['..WWW....', '.WWWWW...', '.WWWWD...', '..WWD....', '....D....', '....D....', '....D....', '....D....', '....D....'],
    palette: { W: '#c2cbd6', D: '#e4a672' } as Record<string, string>,
  },
  bag: {
    rows: ['...OOO...', '..O...O..', '.OOOOOOO.', '.OYYYYYO.', '.OYYYYYO.', '.OYYYYYO.', '.OYYYYYO.', '..OOOOO..', '.........'],
    palette: { O: '#1f1418', Y: '#c8964f' } as Record<string, string>,
  },
  cross: {
    rows: ['.........', '.RR...RR.', '.RRR.RRR.', '..RRRRR..', '...RRR...', '..RRRRR..', '.RRR.RRR.', '.RR...RR.', '.........'],
    palette: { R: '#e43b44' } as Record<string, string>,
  },
  house: {
    rows: ['....R....', '...RRR...', '..RRRRR..', '.RRRRRRR.', 'RRRRRRRRR', '.WWWWWWW.', '.WDDWWNW.', '.WDDWWWW.', '.WDDWWWW.'],
    palette: { R: '#b13e53', W: '#c8964f', D: '#6d483b', N: '#73eff7' } as Record<string, string>,
  },
  folder: {
    rows: ['.........', 'OOOO.....', 'OYYYOOOOO', 'OYYYYYYYO', 'OYYYYYYYO', 'OYYYYYYYO', 'OYYYYYYYO', 'OOOOOOOOO', '.........'],
    palette: { O: '#1f1418', Y: '#f7c948' } as Record<string, string>,
  },
};

function PixelIcon({ name }: { name: keyof typeof ICONS }) {
  const { rows, palette } = ICONS[name];
  return (
    <svg width={36} height={36} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (palette[c] ? <rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill={palette[c]} /> : null)),
      )}
    </svg>
  );
}

// A decoration's picture, cut from the game's own loaded texture.
function Thumb({ spec }: { spec: TownPropSpec }) {
  const [src, setSrc] = useState<{ url: string; w: number; h: number } | null>(null);
  useEffect(() => {
    const textures = (window as any).__game?.textures;
    if (!textures?.exists(spec.art.key)) return;
    const frame = textures.getFrame(spec.art.key, spec.art.frame);
    const url = frame ? textures.getBase64(spec.art.key, spec.art.frame) : '';
    if (url) setSrc({ url, w: frame.width, h: frame.height });
  }, [spec]);
  if (!src) return <span className={styles.thumbMissing} />;
  // Whole-number scaling only, so the pixels stay square.
  const scale = Math.max(1, Math.floor(40 / Math.max(src.w, src.h)));
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={styles.thumb} src={src.url} alt="" width={src.w * scale} height={src.h * scale} />;
}

// The building bar: pick a decoration, a ground to paint, the axe or pick-up, then click the
// town (OverworldScene does the placing and charges the coins). Opened from components/BuildButton.tsx.
export default function TownEditor() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('decorate');
  const [tool, setTool] = useState<TownTool | null>(null);
  const [bag, setBag] = useState<Partial<Record<TownPropId, number>>>({});
  const [stored, setStored] = useState<StoredHouse[]>([]);
  const [cleared, setCleared] = useState(0);
  // A house the player pointed Remove at, until they say yes or no.
  const [asking, setAsking] = useState<{ houseId: string; name: string; notes: number } | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const wallet = useWallet();
  // How someone else's town looks is theirs to pick.
  const visiting = useSession().role === 'guest';
  const { vault, setVault } = useVault();
  const [houseName, setHouseName] = useState('');
  const [adding, setAdding] = useState(false);
  // A new house being placed in town: its name, and the folder's files if it brings notes in.
  const [placing, setPlacing] = useState<{ name: string; files: File[] | null } | null>(null);
  const placingRef = useRef(placing);
  placingRef.current = placing;
  const folderInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setTab('decorate');
      setTool(null);
      setNote(null);
    };
    const onEdited = (next: { bag: Partial<Record<TownPropId, number>>; stored: StoredHouse[]; cleared: number }) => {
      setBag({ ...next.bag });
      setStored([...next.stored]);
      setCleared(next.cleared);
    };
    const onMessage = ({ text }: { text: string }) => setNote(text);
    bus.on('open-town-editor', onOpen);
    bus.on('town-edited', onEdited);
    bus.on('town-message', onMessage);
    const onAsk = (h: { houseId: string; name: string; notes: number }) => {
      setNote(null);
      setAsking(h);
    };
    bus.on('ask-store-house', onAsk);
    return () => {
      bus.off('open-town-editor', onOpen);
      bus.off('town-edited', onEdited);
      bus.off('town-message', onMessage);
      bus.off('ask-store-house', onAsk);
    };
  }, []);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(null), Math.max(3500, note.length * 80));
    return () => clearTimeout(t);
  }, [note]);

  // Once the house has a spot in town, it's built there: the town is rebuilt around it, which
  // ends building.
  useEffect(() => {
    const onSpot = async ({ gx, gy, regionId }: { gx: number; gy: number; regionId: string }) => {
      const p = placingRef.current;
      if (!p || !vault?.createHouse) return;
      setAdding(true);
      try {
        const { world, houseId, missed = [] }: { world: WorldModel; houseId: string; missed?: string[] } = p.files && vault.importHouse
          ? await vault.importHouse(regionId, p.name, p.files.map((f) => ({ path: f.webkitRelativePath.split('/').slice(1).join('/'), file: f })))
          : await vault.createHouse(regionId, p.name);
        bus.emit('pin-houses', { houseId, gx, gy });
        setPlacing(null);
        setHouseName('');
        setVault({ ...vault, world });
        replaceWorld(world);
        if (missed.length === 0) return done();
        const some = missed.slice(0, 3).map((m) => m.split('/').pop()).join(', ');
        setNote(`"${p.name}" is built, but ${missed.length} ${missed.length === 1 ? 'file' : 'files'} couldn't be read: ${some}${missed.length > 3 ? '...' : ''}. If they're online only, download them first.`);
      } catch (err) {
        setNote(err instanceof Error ? err.message : "Couldn't build that house.");
        cancelPlacing();
      } finally {
        setAdding(false);
      }
    };
    bus.on('house-spot', onSpot);
    return () => bus.off('house-spot', onSpot);
  }, [vault]);

  // Esc puts down a house being placed, or else finishes, like the other editors.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      if (placingRef.current) cancelPlacing();
      else if (asking) setAsking(null);
      else done();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!open) return null;

  function pick(next: TownTool) {
    const t = sameTool(tool, next) ? null : next;
    setTool(t);
    setNote(null);
    setAsking(null);
    bus.emit('town-tool', { tool: t });
  }

  function cancelPlacing() {
    if (!placingRef.current) return;
    setPlacing(null);
    bus.emit('cancel-place-house', undefined);
  }

  // Houses put away or back: the town and everything else read the world again.
  async function reread() {
    const world = await vault?.reload?.();
    if (!vault || !world) return;
    setVault({ ...vault, world });
    replaceWorld(world);
    bus.emit('world-updated', { exteriorChanged: true });
  }
  function storeHouse() {
    if (!asking) return;
    bus.emit('store-house', asking);
    setAsking(null);
    setNote(`"${asking.name}" is put away with its notes. It's under Put back whenever you want it.`);
    void reread();
  }
  function unstoreHouse(h: StoredHouse) {
    bus.emit('unstore-house', { houseId: h.id });
    setNote(`"${h.name}" is back.`);
    void reread();
  }

  function done() {
    setAsking(null);
    cancelPlacing();
    setOpen(false);
    setTool(null);
    bus.emit('town-tool', { tool: null });
    bus.emit('close-town-editor', undefined);
  }

  const keep = (e: React.MouseEvent) => e.preventDefault();
  const hint =
    placing ? `Click the town where "${placing.name}" should go. It turns red where something's in the way: trees have to be cut down first. Esc to cancel.`
    : tab === 'houses' ? 'Houses are free. Start an empty one to write in, or bring in a folder of notes from your computer.'
    : tab === 'theme' ? 'Change how your whole town looks. Everything stays where it is.'
    : tab === 'clear' && !tool ? 'The axe cuts trees, Pick up puts your decorations back in your bag, and Remove takes away anything at all.'
    : !tool ? 'Pick something below, then click the town. Walk with the arrow keys to reach other spots.'
    : tool.kind === 'cut' ? 'Click a tree to cut it down. Houses need the land under them cleared first.'
    : tool.kind === 'prop' ? 'Click the town to place it. Green tiles are free.'
    : tool.kind === 'ground' ? `Click or drag to paint ${BRUSH}x${BRUSH} tiles at a time.`
    : tool.kind === 'clear' ? 'Click or drag over anything: trees, lamps, benches, paths, ponds. Houses too, but it asks first.'
    : 'Click a decoration you placed to put it back in your bag. Placing it again is free.';

  // A new house is a new folder. First it's placed: the town shows it under the pointer.
  function startHouse(files?: FileList | null) {
    if (!vault?.createHouse || adding) return;
    const picked = files ? [...files] : null;
    const folderName = picked?.[0]?.webkitRelativePath.split('/')[0] ?? '';
    const name = houseName.trim() || folderName;
    if (!name) return setNote('Give the house a name first.');
    setNote(null);
    setPlacing({ name, files: picked });
    // Out of the name box, or the arrow keys would move its cursor instead of the player.
    (document.activeElement as HTMLElement | null)?.blur();
    bus.emit('place-house', { name });
  }
  return (
    <div className={styles.bar} data-panel="town-editor">
      <div className={styles.head}>
        <span className={styles.title}>Build</span>
        {wallet.active && (
          <span className={styles.coins} title="Your coins">
            <Coin size={18} />
            {wallet.balance}
          </span>
        )}
        <span className={note ? `${styles.hint} ${styles.note}` : styles.hint}>{note ?? hint}</span>
        {placing && (
          <button className={styles.btn} onMouseDown={keep} onClick={cancelPlacing}>
            Cancel
          </button>
        )}
        <button className={`${styles.btn} ${styles.done}`} data-tour="build-done" onMouseDown={keep} onClick={done}>
          Done
        </button>
      </div>

      <div className={styles.tabs}>
        {TABS.filter(([id]) => id !== 'theme' || !visiting).map(([id, label]) => (
          <button
            key={id}
            data-tour={`build-tab-${id}`}
            className={`${styles.btn} ${tab === id ? styles.on : ''}`}
            onMouseDown={keep}
            onClick={() => {
              cancelPlacing();
              setTab(id);
              // A tool belongs to its tab: it's put down on the way to another.
              if (id !== tab && tool) pick(tool);
              setAsking(null);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.items}>
        {tab === 'decorate' &&
          TOWN_PROPS.map((spec) => {
            const owned = bag[spec.id] ?? 0;
            const t: TownTool = { kind: 'prop', item: spec.id };
            return (
              <button
                key={spec.id}
                className={`${styles.item} ${sameTool(tool, t) ? styles.picked : ''}`}
                title={`${spec.name}: ${owned ? `${owned} in your bag` : `${spec.price} coins`}`}
                onMouseDown={keep}
                onClick={() => pick(t)}
              >
                <span className={styles.art}>
                  <Thumb spec={spec} />
                </span>
                <span className={styles.name}>{spec.name}</span>
                <span className={styles.price}>
                  {owned ? `x${owned}` : (<><Coin size={12} />{spec.price}</>)}
                </span>
              </button>
            );
          })}

        {tab === 'ground' &&
          GROUND_KINDS.map((g) => {
            const t: TownTool = { kind: 'ground', paint: g.id };
            return (
              <button
                key={g.id}
                className={`${styles.item} ${sameTool(tool, t) ? styles.picked : ''}`}
                onMouseDown={keep}
                onClick={() => pick(t)}
              >
                <span className={styles.art}>
                  <span className={styles.swatch} style={{ background: GROUND_SWATCH[g.id] }} />
                </span>
                <span className={styles.name}>{g.name}</span>
                <span className={styles.price}>
                  {g.price ? (<><Coin size={12} />{g.price} a tile</>) : 'Free'}
                </span>
              </button>
            );
          })}

        {tab === 'houses' && (
          <div className={styles.houses}>
            {vault?.createHouse ? (
              <>
                <input
                  className={styles.field}
                  value={houseName}
                  maxLength={60}
                  placeholder="House name"
                  spellCheck={false}
                  data-tour="house-name"
                  onChange={(e) => setHouseName(e.target.value)}
                  // Typed letters must not walk the player.
                  onKeyDown={(e) => {
                    e.stopPropagation();
                    if (e.key === 'Enter') startHouse();
                  }}
                  onKeyUp={(e) => e.stopPropagation()}
                />
                <button className={styles.item} data-tour="new-house" disabled={adding} onMouseDown={keep} onClick={() => startHouse()}>
                  <span className={styles.art}>
                    <PixelIcon name="house" />
                  </span>
                  <span className={styles.name}>Empty house</span>
                  <span className={styles.price}>Free</span>
                </button>
                {vault.importHouse && (
                  <button
                    className={styles.item}
                    data-tour="house-from-folder"
                    disabled={adding}
                    onMouseDown={keep}
                    onClick={() => folderInput.current?.click()}
                  >
                    <span className={styles.art}>
                      <PixelIcon name="folder" />
                    </span>
                    <span className={styles.name}>From a folder</span>
                    <span className={styles.price}>Free</span>
                  </button>
                )}
                <input
                  ref={folderInput}
                  type="file"
                  hidden
                  multiple
                  {...{ webkitdirectory: '', directory: '' }}
                  onChange={(e) => {
                    startHouse(e.target.files);
                    e.target.value = '';
                  }}
                />
              </>
            ) : (
              <span className={styles.hint}>Houses can't be added in this town.</span>
            )}
          </div>
        )}

        {tab === 'theme' && <ThemeTab say={setNote} />}

        {tab === 'clear' && !asking && (
          <>
            {CLEARERS.map((c) => (
              <button
                key={c.kind}
                data-tour={`clear-${c.kind}`}
                className={`${styles.item} ${tool?.kind === c.kind ? styles.picked : ''}`}
                onMouseDown={keep}
                onClick={() => pick({ kind: c.kind })}
              >
                <span className={styles.art}>
                  <PixelIcon name={c.icon} />
                </span>
                <span className={styles.name}>{c.name}</span>
                <span className={styles.price}>{c.about}</span>
              </button>
            ))}
            {(stored.length > 0 || cleared > 0) && (
              <div className={styles.back} role="group" aria-label="Put back">
                <span className={styles.backTitle}>Put back</span>
                {stored.map((h) => (
                  <button key={h.id} className={styles.btn} onMouseDown={keep} onClick={() => unstoreHouse(h)}>
                    {h.name} ({h.notes} {h.notes === 1 ? 'note' : 'notes'})
                  </button>
                ))}
                {cleared > 0 && (
                  <button className={styles.btn} title="Lamps, benches, flowers and stone the town came with" onMouseDown={keep} onClick={() => bus.emit('restore-scenery', undefined)}>
                    The town&apos;s own scenery
                  </button>
                )}
              </div>
            )}
          </>
        )}
        {tab === 'clear' && asking && (
          <div className={styles.ask} role="alertdialog" aria-label="Take a house away">
            <p>
              Take away <b>{asking.name}</b>{asking.notes > 0 && <> and its {asking.notes} {asking.notes === 1 ? 'note' : 'notes'}</>}? Nothing is deleted: you can put it back here any time.
            </p>
            <button className={`${styles.btn} ${styles.danger}`} onMouseDown={keep} onClick={storeHouse}>Remove house</button>
            <button className={`${styles.btn} ${styles.done}`} onMouseDown={keep} onClick={() => setAsking(null)}>Keep it</button>
          </div>
        )}
      </div>
    </div>
  );
}
