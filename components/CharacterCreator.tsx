'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './CharacterCreator.module.css';
import pixel from './pixelUi.module.css';
import { CLOTH_COLORS, HAIR_COLORS, HAIR_STYLES } from '@/lib/characterCatalog';
import { loadAppearance, saveAppearance } from '@/lib/appearance';
import type { Appearance, ClothColor, HairColor } from '@/lib/types';
import { SKINS, PETS, SKIN_CLASS_LABEL, LIMITED_PET, outfitAssetPath, petAssetPath, petSheet } from '@/lib/rewards';
import { outfitLayerUrls } from '@/lib/outfitLayers';
import { achievementFor } from '@/lib/achievements';
import { equip, getEquipped, type Equipped } from '@/lib/achievementStore';
import { useAchievements } from '@/lib/useAchievements';
import Coin from './Coin';
import { unlockId } from '@/lib/wallet';
import { inTutorialPurse, useWallet } from '@/lib/walletStore';
import { buyForHero, heroClothes, heroCoins, heroCost } from '@/lib/heroShop';

const HAIR_SWATCH: Record<HairColor, string> = {
  black: '#2b2320',
  blonde: '#e8c873',
  brown: '#6b4a30',
  ginger: '#b8622f',
  grey: '#a8a29a',
};

const CLOTH_SWATCH: Record<ClothColor, string> = {
  black: '#2b2b2b',
  blue: '#3a6ea5',
  brown: '#6b4a30',
  green: '#4c8c4a',
  orange: '#c97a2b',
  pink: '#d97fa8',
  purple: '#7a4fa0',
  red: '#a4402a',
};

type Row = { key: keyof Appearance; label: string; options: readonly (string | number)[] };

const ROWS: Row[] = [
  { key: 'hairStyle', label: 'Hair', options: HAIR_STYLES },
  { key: 'hairColor', label: '', options: HAIR_COLORS },
  { key: 'shirtColor', label: 'Shirt', options: CLOTH_COLORS },
  { key: 'pantsColor', label: 'Pants', options: CLOTH_COLORS },
  { key: 'shoesColor', label: 'Shoes', options: CLOTH_COLORS },
];
type RewardKind = 'skin' | 'pet';
const REWARD_ROWS: { kind: RewardKind; label: string; about: string }[] = [
  { kind: 'skin', label: 'Costume', about: 'over your clothes' },
  { kind: 'pet', label: 'Pet', about: 'follows you' },
];
const NAMES: Record<string, string> = { hairStyle: 'Hair style', hairColor: 'hair', shirtColor: 'shirt', pantsColor: 'pants', shoesColor: 'shoes' };

// Costumes are licensed art that a checkout may not have (scripts/install-rewards.mts): the first picture of
// each kind says whether it's there.
const SAMPLE: Record<RewardKind, string> = { skin: `/${outfitAssetPath('knight-iron', 1)}`, pet: `/${petAssetPath('cat')}` };
function useRewardArt(): Record<RewardKind, boolean | null> {
  const [art, setArt] = useState<Record<RewardKind, boolean | null>>({ skin: null, pet: null });
  useEffect(() => {
    for (const kind of ['skin', 'pet'] as const) {
      const img = new Image();
      img.onload = () => setArt((a) => ({ ...a, [kind]: true }));
      img.onerror = () => setArt((a) => ({ ...a, [kind]: false }));
      img.src = SAMPLE[kind];
    }
  }, []);
  return art;
}

function Portrait({ src, scale, face: [x, y] }: { src: string; scale: number; face: [number, number] }) {
  return (
    <div style={{ width: 16 * scale, height: 16 * scale }}>
      <div className={styles.portrait} style={{ backgroundImage: `url('${src}')`, backgroundPosition: `${-x}px ${-y}px`, transform: `scale(${scale})` }} />
    </div>
  );
}

// Where the character stands inside each 64px Kenmi frame (measured from the sheets' alpha):
// the whole body, and just the head for the hair-style slots.
const BODY: [number, number, number, number] = [22, 17, 20, 26];
const HEAD: [number, number, number, number] = [23, 17, 18, 18];
// Outfits reach higher than the default head: a wizard hat's tip is at y=12. Slot thumbnails stop at the chest.
const OUTFIT_BODY: [number, number, number, number] = [22, 10, 20, 33];
const OUTFIT_SLOT: [number, number, number, number] = [22, 10, 20, 24];

function Figure({ layers, crop: [x, y, w, h], scale, idle }: {
  layers: string[];
  crop: [number, number, number, number];
  scale: number;
  idle?: boolean;
}) {
  return (
    <div className={styles.crop} style={{ width: w * scale, height: h * scale }}>
      <div className={styles.frame} style={{ transform: `scale(${scale}) translate(${-x}px, ${-y}px)` }}>
        {layers.map((src) => (
          <div
            key={src}
            className={`${styles.layer} ${idle ? styles.idle : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>
    </div>
  );
}

// The hero page, on the title screen and at wardrobes. What's owned is worn as it's picked; anything still
// to buy is tried on, and paid for with Done. `tip` pops up the first time something is picked.
export default function CharacterCreator({ onDone, tip }: { onDone: () => void; tip?: string }) {
  const [appearance, setAppearance] = useState<Appearance | null>(null);
  // What the hero wore when this opened: always free to keep.
  const [worn, setWorn] = useState<Appearance | null>(null);
  const [row, setRow] = useState(0);
  const [equipped, setEquipped] = useState<Equipped>({ skin: null, pet: null });
  const [note, setNote] = useState<string | null>(null);
  const [tipped, setTipped] = useState(false);
  const earned = useAchievements();
  const wallet = useWallet();
  const art = useRewardArt();
  const rewardRows = REWARD_ROWS.filter(({ kind }) => art[kind]);
  const uninstalled = REWARD_ROWS.filter(({ kind }) => art[kind] === false);
  const doneRow = ROWS.length + rewardRows.length;
  // What's under the pointer, said in words where notes go.
  const [about, setAbout] = useState<string | null>(null);

  useEffect(() => {
    const a = loadAppearance();
    setAppearance(a);
    setWorn(a);
    setEquipped(getEquipped());
  }, []);

  const [bought, setBought] = useState(0);
  const owned = useMemo(() => heroClothes(), [wallet, bought]);
  const coins = useMemo(() => heroCoins(), [wallet, bought]);
  // Looked up once: each means reading every world's achievements.
  const characterCost = useMemo(
    () => new Map([...SKINS.map((e) => `skin:${e.id}`), ...PETS.map((e) => `pet:${e.id}`)].map((id) => [id, heroCost(id)])),
    [wallet, earned, bought],
  );

  // Pieces beyond the starting outfit are bought once with coins, then free for good, in every world.
  function costOf(key: keyof Appearance, value: string | number): number {
    return worn && worn[key] === value ? 0 : heroCost(unlockId(key, value), owned);
  }
  const costOfCharacter = (kind: RewardKind, id: string | null) => (id === null ? 0 : (characterCost.get(`${kind}:${id}`) ?? 0));
  const toBuy = (a: Appearance, e: Equipped): string[] => [
    ...ROWS.filter(({ key }) => costOf(key, a[key]) > 0).map(({ key }) => unlockId(key, a[key])),
    ...REWARD_ROWS.filter(({ kind }) => costOfCharacter(kind, e[kind]) > 0).map(({ kind }) => `${kind}:${e[kind]}`),
  ];
  const clothesCost = (a: Appearance) => ROWS.reduce((n, { key }) => n + costOf(key, a[key]), 0);
  const total = appearance ? clothesCost(appearance) + REWARD_ROWS.reduce((n, { kind }) => n + costOfCharacter(kind, equipped[kind]), 0) : 0;

  // The limited edition is only there for whoever has it.
  const pets = PETS.filter((p) => p.id !== LIMITED_PET || costOfCharacter('pet', p.id) === 0);

  function describe(kind: RewardKind, id: string): string {
    const price = costOfCharacter(kind, id);
    const a = price > 0 ? achievementFor(kind, id) : undefined;
    const name = (kind === 'skin' ? SKINS : PETS).find((e) => e.id === id)?.name;
    if (id === LIMITED_PET) return `${name}: the developer's limited edition. There is no other way to get one.`;
    return price > 0 ? `${name}: ${price} coins${a ? (a.secret ? ', or free for a secret achievement.' : `, or free for "${a.name}": ${a.description}`) : '.'}` : `${name}: yours.`;
  }
  const describePiece = (key: keyof Appearance, value: string | number) => {
    const name = key === 'hairStyle' ? `Hair style ${value}` : `${String(value)[0].toUpperCase()}${String(value).slice(1)} ${NAMES[key]}`;
    const price = costOf(key, value);
    return price > 0 ? `${name}: ${price} coins.` : `${name}: yours.`;
  };

  function choose(kind: RewardKind, id: string | null) {
    setTipped(true);
    const price = costOfCharacter(kind, id);
    setNote(id === null ? null : describe(kind, id));
    if (price === 0) equip({ [kind]: id } as Partial<Equipped>);
    setEquipped((e) => ({ ...e, [kind]: id }) as Equipped);
  }

  function cycle(kind: RewardKind, dir: 1 | -1) {
    const ids = [null, ...(kind === 'skin' ? SKINS : pets).map((e) => e.id)];
    choose(kind, ids[(ids.indexOf(equipped[kind] as never) + dir + ids.length) % ids.length] as string | null);
  }

  // Only a look you own is saved; one with pieces still to buy is a preview until Done.
  function update(patch: Partial<Appearance>) {
    setTipped(true);
    const next = { ...appearance!, ...patch };
    setNote(null);
    if (clothesCost(next) === 0) saveAppearance(next);
    setAppearance(next);
  }

  function finish() {
    if (total > 0) {
      // The tutorial's coins are pretend, and a character is for keeps.
      if (inTutorialPurse() && REWARD_ROWS.some(({ kind }) => costOfCharacter(kind, equipped[kind]) > 0)) return setNote('Characters and pets are for sale once the tutorial is over.');
      if (!buyForHero(toBuy(appearance!, equipped))) return setNote(`This look costs ${total} coins and you have ${coins}. Write notes to earn more!`);
      setBought((n) => n + 1);
      saveAppearance(appearance!);
      equip(equipped);
    }
    onDone();
  }

  useEffect(() => {
    if (!appearance) return;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      const left = k === 'ArrowLeft' || k === 'a' || k === 'A';
      const right = k === 'ArrowRight' || k === 'd' || k === 'D';
      if (k === 'ArrowUp' || k === 'w' || k === 'W') setRow((r) => (r + doneRow) % (doneRow + 1));
      else if (k === 'ArrowDown' || k === 's' || k === 'S') setRow((r) => (r + 1) % (doneRow + 1));
      else if ((left || right) && row < ROWS.length) {
        const { key, options } = ROWS[row];
        const i = options.indexOf(appearance[key]);
        update({ [key]: options[(i + (left ? -1 : 1) + options.length) % options.length] } as Partial<Appearance>);
      } else if ((left || right) && row < doneRow) {
        cycle(rewardRows[row - ROWS.length].kind, left ? -1 : 1);
      } else if (k === 'Enter' || k === ' ') {
        if (!e.repeat) finish();
      } else if (k === 'Escape') {
        if (!e.repeat) onDone();
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!appearance) return null;

  const hair = `/assets/character/hair/${appearance.hairStyle}_${appearance.hairColor}.png`;
  const shirt = `/assets/character/shirt/${appearance.shirtColor}.png`;
  const layers = [
    '/assets/character/base.png',
    `/assets/character/shoes/${appearance.shoesColor}.png`,
    `/assets/character/pants/${appearance.pantsColor}.png`,
    shirt,
    hair,
  ];

  const cursor = (i: number) => `${pixel.cursor} ${i === row ? '' : pixel.cursorIdle}`;

  return (
    <div className={`${pixel.parchment} ${styles.panel}`} data-hero-page>
      {tip && tipped && (
        <p className={styles.tip} role="status">
          <b>Tip:</b> {tip}
        </p>
      )}
      <h2 className={styles.heading}>Your hero</h2>
      <p className={styles.legend}>
        Click anything to try it on. A coin <Coin size={16} /> means you don&apos;t own it yet.
      </p>
      <span className={styles.coins} title="Coins in all your worlds">
        <Coin size={16} /> {coins}
      </span>
      <div className={styles.body}>
        <div className={styles.stage}>
          <Figure
            layers={equipped.skin && art.skin ? ['/assets/character/base.png', ...outfitLayerUrls(equipped.skin, appearance)] : layers}
            crop={equipped.skin && art.skin ? OUTFIT_BODY : BODY}
            scale={5}
            idle
          />
        </div>

        <div className={styles.rows}>
          {ROWS.map(({ key, label, options }, i) => (
            <div key={key} className={styles.row} onMouseEnter={() => setRow(i)}>
              <span className={cursor(i)} />
              <span className={styles.label}>{label}</span>
              <div className={styles.options}>
                {options.map((value) => {
                  const selected = appearance[key] === value;
                  const pick = () => update({ [key]: value } as Partial<Appearance>);
                  if (key === 'hairStyle') {
                    return (
                      <button
                        key={value}
                        className={`${styles.slot} ${selected ? styles.selected : ''}`}
                        aria-label={`Hair style ${value}`}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setAbout(describePiece(key, value))}
                        onMouseLeave={() => setAbout(null)}
                        onClick={pick}
                        title={costOf(key, value) ? `${costOf(key, value)} coins` : undefined}
                      >
                        {costOf(key, value) > 0 && <span className={styles.lock}><Coin size={12} /></span>}
                        <Figure
                          layers={[
                            '/assets/character/base.png',
                            shirt,
                            `/assets/character/hair/${value}_${appearance.hairColor}.png`,
                          ]}
                          crop={HEAD}
                          scale={2}
                        />
                      </button>
                    );
                  }
                  const color = key === 'hairColor' ? HAIR_SWATCH[value as HairColor] : CLOTH_SWATCH[value as ClothColor];
                  return (
                    <button
                      key={value}
                      className={`${styles.swatch} ${selected ? styles.selected : ''}`}
                      style={{ backgroundColor: color }}
                      title={costOf(key, value) ? `${value}: ${costOf(key, value)} coins` : String(value)}
                      aria-label={String(value)}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setAbout(describePiece(key, value))}
                      onMouseLeave={() => setAbout(null)}
                      onClick={pick}
                    >
                      {costOf(key, value) > 0 && <Coin size={12} />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {(rewardRows.length > 0 || uninstalled.length > 0) && (
        <div className={`${styles.rows} ${styles.characters}`}>
          {rewardRows.map(({ kind, label, about: what }, i) => {
            const index = ROWS.length + i;
            const entries = kind === 'skin' ? SKINS : pets;
            return (
              <div key={kind} className={styles.row} onMouseEnter={() => setRow(index)}>
                <span className={cursor(index)} />
                <span className={styles.label}>
                  {label}
                  <small className={styles.what}>{what}</small>
                </span>
                <div className={`${styles.options} ${styles.rewardOptions}`}>
                  <button
                    className={`${styles.slot} ${styles.none} ${equipped[kind] === null ? styles.selected : ''}`}
                    aria-label={`No ${label.toLowerCase()}`}
                    title="None"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(kind, null)}
                  >
                    -
                  </button>
                  {entries.map((e) => {
                    const price = costOfCharacter(kind, e.id);
                    const open = price === 0 || equipped[kind] === e.id;
                    const title = 'cls' in e ? `${SKIN_CLASS_LABEL[e.cls]}: ${e.name}` : e.name;
                    return (
                      <button
                        key={e.id}
                        className={`${styles.slot} ${e.id === LIMITED_PET ? styles.limited : ''} ${equipped[kind] === e.id ? styles.selected : ''}`}
                        aria-label={price ? `${title}, ${price} coins` : title}
                        title={price ? `${title}: ${price} coins` : title}
                        onMouseDown={(ev) => ev.preventDefault()}
                        onMouseEnter={() => setAbout(describe(kind, e.id))}
                        onMouseLeave={() => setAbout(null)}
                        onClick={() => choose(kind, e.id)}
                      >
                        {price > 0 && <span className={styles.lock}><Coin size={12} /></span>}
                        <span className={open ? '' : styles.locked}>
                          {'layers' in e ? (
                            <Figure layers={['/assets/character/base.png', ...outfitLayerUrls(e.id, appearance)]} crop={OUTFIT_SLOT} scale={2} />
                          ) : (
                            <Portrait src={`/${petAssetPath(e.id)}`} scale={2} face={petSheet(e.id).face} />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {uninstalled.length > 0 && (
            <p className={styles.uninstalled}>
              {uninstalled.map(({ label }, i) => `${i ? label.toLowerCase() : label}s`).join(' and ')} need the Cute Fantasy art. Put the pack, or its zip, in your Downloads folder and start the game again.
            </p>
          )}
        </div>
        )}
      </div>

      <div className={styles.foot}>
          <div className={styles.finish} onMouseEnter={() => setRow(doneRow)}>
            <span className={cursor(doneRow)} />
            <button className={styles.done} onMouseDown={(e) => e.preventDefault()} onClick={finish}>
              {total > 0 ? 'Buy and wear' : 'Done'}
            </button>
            {total > 0 && (
              <span className={styles.price}>
                <Coin size={14} />
                {total}
              </span>
            )}
          </div>
        <p className={styles.note}>{about ?? note}</p>
      </div>
    </div>
  );
}
