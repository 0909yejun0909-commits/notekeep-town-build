import { onOtherTab } from './otherTabs';
import { ACHIEVEMENTS } from './achievements';
import {
  bump, bumpDistinct, bumpMax, emptyState, parseState, waiting,
  type Achievement, type AchievementState, type Change, type StatKey,
} from './achievementState';
import { heroOwned, savedUnder } from './heroOwned';
import { LIMITED_PET, PETS, SKINS, type PetId, type SkinId } from './rewards';

export type Equipped = { skin: SkinId | null; pet: PetId | null };
export type Toast = { id: number; achievement: Achievement };
export type AchievementView = { active: boolean; state: AchievementState; toasts: Toast[] };

const EQUIPPED_KEY = 'notekeep-town:equipped';
const UNLOCK_ALL_KEY = 'notekeep-town:unlock-all';
const SAVE_DELAY_MS = 1000;

type Session = { key: string | null; state: AchievementState };

export const INACTIVE_VIEW: AchievementView = { active: false, state: emptyState(), toasts: [] };

let session: Session | null = null;
let view: AchievementView = INACTIVE_VIEW;
let nextToastId = 1;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function getView(): AchievementView {
  return view;
}

function publish(toasts: Toast[]) {
  view = session ? { active: true, state: session.state, toasts } : INACTIVE_VIEW;
  listeners.forEach((l) => l());
}

function load(key: string): AchievementState {
  try {
    const raw = localStorage.getItem(key);
    return raw ? parseState(JSON.parse(raw)) : emptyState();
  } catch {
    return emptyState();
  }
}

function flush() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (!session?.key) return;
  try {
    localStorage.setItem(session.key, JSON.stringify(session.state));
  } catch {
    // Storage full or unavailable (private browsing) — progress just won't persist.
  }
}

// Won or collected in another tab: it can't be collected a second time here.
onOtherTab((key) => {
  if (!session?.key || session.key !== key) return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  session.state = load(key);
  publish(view.toasts);
});

function saveSoon() {
  if (saveTimer || !session?.key) return;
  saveTimer = setTimeout(flush, SAVE_DELAY_MS);
}

export function startAchievements(vaultName: string, persist: boolean) {
  flush();
  const key = persist ? `achievements:${vaultName}` : null;
  session = { key, state: key ? load(key) : emptyState() };
  publish([]);
}

export function stopAchievements() {
  flush();
  session = null;
  publish([]);
}

function apply({ state, newly }: Change) {
  if (!session || state === session.state) return;
  session.state = state;
  saveSoon();
  if (newly.length === 0) return;
  flush();
  publish([...view.toasts, ...newly.map((achievement) => ({ id: nextToastId++, achievement }))]);
}

export function track(stat: StatKey, amount = 1) {
  if (session) apply(bump(session.state, stat, amount, Date.now(), ACHIEVEMENTS));
}

export function trackDistinct(stat: StatKey, value: string) {
  if (session) apply(bumpDistinct(session.state, stat, value, Date.now(), ACHIEVEMENTS));
}

export function trackMax(stat: StatKey, value: number) {
  if (session) apply(bumpMax(session.state, stat, value, Date.now(), ACHIEVEMENTS));
}

// Takes a finished achievement's coins, once. `pay` puts them in the wallet (walletStore.ts) and says
// whether it could; nothing is marked collected unless it did.
export function collect(id: string, pay: (coins: number, name: string) => boolean): boolean {
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (!session || !a || !waiting(session.state, a) || !pay(a.coins, a.name)) return false;
  session.state = { ...session.state, collected: { ...session.state.collected, [id]: Date.now() } };
  flush();
  publish(view.toasts);
  return true;
}

export function dismissToast(id: number) {
  if (view.toasts.some((t) => t.id === id)) publish(view.toasts.filter((t) => t.id !== id));
}

// Counting doesn't republish (it would re-render every subscriber on every step); the panel
// calls this when it opens so its progress bars are current.
export function refreshAchievements() {
  publish(view.toasts);
}

function unlockAll(): boolean {
  try {
    return localStorage.getItem(UNLOCK_ALL_KEY) === '1';
  } catch {
    return false;
  }
}

// A character or pet is the hero's wherever they are: earned in any of the player's worlds, or bought
// (lib/heroShop.ts).
export function isUnlocked(kind: 'skin' | 'pet', id: string): boolean {
  if (unlockAll() || heroOwned().has(`${kind}:${id}`)) return true;
  // The developer's own: theirs wherever the game runs from its source (npm run dev).
  if (kind === 'pet' && id === LIMITED_PET) return process.env.NODE_ENV === 'development';
  const a = ACHIEVEMENTS.find((x) => x.reward.kind === kind && x.reward.id === id);
  if (!a) return false;
  if (session?.state.unlocked[a.id] !== undefined) return true;
  return (savedUnder('achievements:') as { unlocked?: Record<string, unknown> }[]).some((s) => s?.unlocked && typeof s.unlocked === 'object' && !Array.isArray(s.unlocked) && s.unlocked[a.id] !== undefined);
}

function loadEquipped(): Equipped {
  try {
    const raw = JSON.parse(localStorage.getItem(EQUIPPED_KEY) ?? 'null');
    return {
      skin: SKINS.find((s) => s.id === raw?.skin)?.id ?? null,
      pet: PETS.find((p) => p.id === raw?.pet)?.id ?? null,
    };
  } catch {
    return { skin: null, pet: null };
  }
}

export function getEquipped(): Equipped {
  const saved = loadEquipped();
  return {
    skin: saved.skin && isUnlocked('skin', saved.skin) ? saved.skin : null,
    pet: saved.pet && isUnlocked('pet', saved.pet) ? saved.pet : null,
  };
}

export function equip(next: Partial<Equipped>) {
  try {
    localStorage.setItem(EQUIPPED_KEY, JSON.stringify({ ...loadEquipped(), ...next }));
  } catch {
    // Storage unavailable — the choice just won't persist across reloads.
  }
}
