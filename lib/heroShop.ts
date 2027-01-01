import { isUnlocked } from './achievementStore';
import { DEFAULT_APPEARANCE } from './characterCatalog';
import { LIMITED_PET } from './rewards';
import { giveHero, heroOwned, savedUnder, takeFromHero } from './heroOwned';
import { townKeys } from './ownWorlds';
import { unlockPrice } from './wallet';
import { coinsAcross, inTutorialPurse, spendAcross, unlockAll, walletNow } from './walletStore';

// Buying looks for the hero: on the title screen's hero page or at a wardrobe, with the coins in all of
// the player's worlds. The tutorial's hero shops with the tutorial's own coins.

// Characters and pets are given for achievements; these are what they cost without.
export const CHARACTER_PRICE: Record<'skin' | 'pet', number> = { skin: 150, pet: 80 };

// Everything already the player's: bought for the hero, or in any one world before that counted everywhere.
export function heroClothes(): Set<string> {
  const owned = heroOwned();
  for (const w of savedUnder('wallet:') as { unlocks?: unknown }[]) if (Array.isArray(w?.unlocks)) for (const id of w.unlocks) owned.add(String(id));
  for (const id of walletNow().source === 'host' ? [] : walletNow().unlocks) owned.add(id);
  return owned;
}

export function heroCost(id: string, owned = heroClothes()): number {
  const [kind, value] = id.split(':');
  if (kind === 'skin' || kind === 'pet') return isUnlocked(kind, value) ? 0 : value === LIMITED_PET ? Infinity : CHARACTER_PRICE[kind];
  return owned.has(id) ? 0 : unlockPrice(id, DEFAULT_APPEARANCE);
}

export const heroCoins = () => (inTutorialPurse() ? walletNow().balance : coinsAcross(townKeys()));

// All of them or none.
export function buyForHero(ids: string[]): boolean {
  const owned = heroClothes();
  const todo = [...new Set(ids)].filter((id) => heroCost(id, owned) > 0);
  const price = todo.reduce((n, id) => n + heroCost(id, owned), 0);
  if (price === 0) return true;
  if (heroCoins() < price) return false;
  if (inTutorialPurse()) return unlockAll(todo);
  if (!giveHero(todo)) return false;
  if (spendAcross(townKeys(), price)) return true;
  takeFromHero(todo);
  return false;
}
