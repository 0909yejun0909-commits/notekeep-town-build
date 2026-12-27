'use client';

import { useEffect, useState } from 'react';
import { bus } from '@/game/bus';
import { DEFAULT_TOWN_BIOME, applyTownBiome, loadTownBiome } from '@/lib/biome';
import { biomeUnlockId } from '@/lib/wallet';
import { unlockCost, useWallet } from '@/lib/walletStore';
import { useSession } from '@/lib/multiplayer/session';
import styles from './BuildButton.module.css';

const BUILT_KEY = 'notekeep-town:built-once';
// An 8x8 hammer: H the iron head, W the handle.
const HAMMER = ['.HHHH...', 'HHHHH...', '.HHHH...', '...WW...', '...WW...', '...WW...', '...WW...', '...WW...'];

// Opens the building bar (components/TownEditor.tsx): for the town's owner, and visitors allowed to build.
export default function BuildButton() {
  const [indoors, setIndoors] = useState(false);
  const [building, setBuilding] = useState(false);
  // It glows until it's first opened, so it's found.
  const [builtOnce, setBuiltOnce] = useState(true);
  useEffect(() => {
    try {
      setBuiltOnce(localStorage.getItem(BUILT_KEY) === '1');
    } catch {
      setBuiltOnce(false);
    }
  }, []);
  const wallet = useWallet();

  useEffect(() => {
    const onEnter = () => setIndoors(true);
    const onExit = () => setIndoors(false);
    const onBuild = () => setBuilding(true);
    const onBuilt = () => setBuilding(false);
    bus.on('enter-house', onEnter);
    bus.on('fast-travel', onEnter);
    bus.on('exit-house', onExit);
    bus.on('open-town-editor', onBuild);
    bus.on('close-town-editor', onBuilt);
    return () => {
      bus.off('enter-house', onEnter);
      bus.off('fast-travel', onEnter);
      bus.off('exit-house', onExit);
      bus.off('open-town-editor', onBuild);
      bus.off('close-town-editor', onBuilt);
    };
  }, []);

  // A town that hasn't bought the look last picked (on this browser, maybe for another vault)
  // opens in the forest.
  const visiting = useSession().role === 'guest';
  const opened = wallet.active && !visiting;
  useEffect(() => {
    if (opened && unlockCost(wallet, biomeUnlockId(loadTownBiome())) > 0) applyTownBiome(DEFAULT_TOWN_BIOME);
    // Once, as the town opens.
  }, [opened]);

  if (!wallet.active || indoors || building) return null;

  return (
    <button
      className={`${styles.build} ${builtOnce ? '' : styles.buildNew}`}
      data-hud
      data-tour="build"
      title="Add houses, buy land, decorate the town and change how it looks"
      onClick={(e) => {
        // Blur so Space, the game's talk/interact key, can't re-press a focused button.
        e.currentTarget.blur();
        if (!builtOnce) {
          setBuiltOnce(true);
          try {
            localStorage.setItem(BUILT_KEY, '1');
          } catch {
            // Storage unavailable: it just keeps glowing next time.
          }
        }
        bus.emit('open-town-editor', undefined);
      }}
    >
      <svg width={24} height={24} viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden>
        {HAMMER.flatMap((row, y) =>
          [...row].map((c, x) => (c === '.' ? null : <rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill={c === 'H' ? '#3f2832' : '#91533b'} />)),
        )}
      </svg>
      Build
    </button>
  );
}
