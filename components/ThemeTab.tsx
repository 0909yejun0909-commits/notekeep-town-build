'use client';

import { useEffect, useState } from 'react';
import { TOWN_BIOMES, TOWN_BIOME_LABEL, applyTownBiome, loadTownBiome } from '@/lib/biome';
import type { TownBiome } from '@/lib/types';
import { biomeUnlockId } from '@/lib/wallet';
import { unlockAll, unlockCost, useWallet } from '@/lib/walletStore';
import Coin from './Coin';
import styles from './ThemeTab.module.css';

// A postcard of the town in each look: a house on a path between two trees, one letter a pixel.
const HOUSE = ['.....R.....', '...RRRRR...', '..RRRRRRR..', '.RRRRRRRRR.', 'RrRrRrRrRrR', '.WWWWWWWWW.', '.WNWWDDWNW.', '.WWWWDDWWW.', '.WWWWDDWWW.'];
const HOUSE_COLORS = { R: '#b13e53', r: '#8a2f44', W: '#d9a066', D: '#6d483b', N: '#73eff7' };
const LOOKS: Record<TownBiome, { ground: string; speck: string; path: string; tree: string[]; colors: Record<string, string>; roof?: Record<string, string> }> = {
  forest: {
    ground: '#4f9e4f', speck: '#63c74d', path: '#e4a672',
    tree: ['...g...', '..Ggd..', '.GGgdd.', '..Ggd..', '.GGgdd.', 'GGGgddd', '...t...', '...t...'],
    colors: { G: '#4fae4a', g: '#2f7a42', d: '#1f5638', t: '#6d483b' },
  },
  snow: {
    ground: '#e6eef8', speck: '#c5d6ea', path: '#a9bfd8',
    tree: ['...W...', '..WWd..', '.WGgdd.', '..WWd..', '.WGgdd.', 'WWGgddd', '...t...', '...t...'],
    colors: { W: '#ffffff', G: '#3f8a73', g: '#2f7462', d: '#1f5650', t: '#6d483b' },
    roof: { R: '#ffffff', r: '#b13e53' },
  },
  desert: {
    ground: '#edca8c', speck: '#d9b06c', path: '#c98f55',
    tree: ['..Cck..', '..Cck..', 'c.Cck.c', 'c.Cck.c', 'cccckcc', '..Cck..', '..Cck..', '..Cck..'],
    colors: { C: '#72bf6c', c: '#4f9a5a', k: '#2e6b3e' },
  },
};
const W = 36;
const H = 20;

function Postcard({ biome }: { biome: TownBiome }) {
  const look = LOOKS[biome];
  const draw = (rows: string[], colors: Record<string, string>, ox: number, oy: number) =>
    rows.flatMap((row, y) =>
      [...row].map((ch, x) => (colors[ch] ? <rect key={`${ox},${oy},${x},${y}`} x={ox + x} y={oy + y} width={1} height={1} fill={colors[ch]} /> : null)),
    );
  return (
    <svg className={styles.postcard} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" aria-hidden>
      <rect width={W} height={H} fill={look.ground} />
      {[[3, 2], [9, 5], [28, 3], [33, 7], [6, 18], [24, 2], [30, 18], [1, 13], [12, 18]].map(([x, y]) => (
        <rect key={`${x},${y}`} x={x} y={y} width={2} height={1} fill={look.speck} />
      ))}
      <rect x={0} y={14} width={W} height={3} fill={look.path} />
      <rect x={17} y={12} width={3} height={3} fill={look.path} />
      {draw(HOUSE, { ...HOUSE_COLORS, ...look.roof }, 12, 3)}
      {draw(look.tree, look.colors, 3, 5)}
      {draw(look.tree, look.colors, 26, 5)}
    </svg>
  );
}

// How the whole town looks, in the building bar. One still to buy takes two clicks: the first asks, the
// second pays. `say` puts a line in the bar.
export default function ThemeTab({ say }: { say: (text: string | null) => void }) {
  const [biome, setBiome] = useState<TownBiome | null>(null);
  const [asking, setAsking] = useState<TownBiome | null>(null);
  const wallet = useWallet();
  useEffect(() => setBiome(loadTownBiome()), []);
  const cost = (b: TownBiome) => unlockCost(wallet, biomeUnlockId(b));

  const pick = (next: TownBiome) => {
    if (next === biome) return;
    const price = cost(next);
    if (price > 0 && wallet.balance < price) {
      setAsking(null);
      return say(`${TOWN_BIOME_LABEL[next]} costs ${price} coins and you have ${wallet.balance}. Write notes to earn more!`);
    }
    if (price > 0 && asking !== next) {
      setAsking(next);
      return say(`${TOWN_BIOME_LABEL[next]} costs ${price} coins. Click it again to buy it: it's yours in this town for good.`);
    }
    if (price > 0 && !unlockAll([biomeUnlockId(next)])) return;
    setAsking(null);
    say(null);
    setBiome(next);
    applyTownBiome(next);
  };

  return (
    <div className={styles.themes} role="group" aria-label="How the town looks">
      {TOWN_BIOMES.map((b) => {
        const price = cost(b);
        return (
          <button
            key={b}
            className={`${styles.theme} ${b === biome ? styles.on : ''} ${asking === b ? styles.asking : ''}`}
            aria-pressed={b === biome}
            // The arrow keys stay with the player.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => pick(b)}
          >
            <Postcard biome={b} />
            <span className={styles.row}>
              {TOWN_BIOME_LABEL[b]}
              <span className={styles.state}>
                {b === biome ? 'In use' : price === 0 ? 'Yours' : (<>{asking === b && 'Buy '}<Coin size={14} />{price}</>)}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
