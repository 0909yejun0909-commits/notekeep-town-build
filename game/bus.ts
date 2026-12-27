import type { ShelfLook } from '@/lib/catalog';
import type { InteriorLayout, MaterialId, NoteRef, RoofColor, WallColor } from '@/lib/types';
import type { StoredHouse, TownPropId, TownTool } from '@/lib/townEdits';

type BusEvents = {
  'assets-missing': { files: string[] };
  'enter-house': { houseId: string };
  'exit-house': undefined;
  // Jump straight into a house's room from anywhere. With noteId, the player lands at that note's
  // furniture (or the bookshelf, if the note has no furniture) and the note opens.
  'fast-travel': { houseId: string; roomId?: string; noteId?: string };
  'open-note': { note: NoteRef };
  'close-note': undefined;
  'open-shelf': { houseId: string; roomId: string; look: ShelfLook };
  'close-shelf': undefined;
  'talk-npc': { npcId: string; line: string };
  'world-updated': { exteriorChanged: boolean };
  'appearance-changed': undefined;
  'open-wardrobe': undefined;
  // A sound device: the music player and ambient mixer. `device` is the piece's name.
  'open-sound-player': { device: string; tab: 'music' | 'ambience' };
  'close-sound-player': undefined;
  'open-meditate': undefined;
  'close-meditate': undefined;
  // Sitting or lying on a piece starts a rest; standing up ends it.
  'rest-start': { kind: 'sit' | 'lie' };
  'rest-end': undefined;
  'close-wardrobe': undefined;
  'open-study': { houseId: string; mode: 'flashcards' | 'quiz' };
  'close-study': undefined;
  // The exam countdown in an AP town's square (game/examBoard.ts).
  'open-exam-board': { examId: string };
  // Setting up a quiz battle (components/QuizBattle.tsx): against a townsperson, or whoever else is in the world.
  'open-quiz-battle': { rival: string } | undefined;
  'open-computer': { houseId: string };
  'close-computer': undefined;
  'open-arcade': { houseId: string };
  'close-arcade': undefined;
  // index is the option picked, null if the menu was dismissed.
  'open-choice-menu': { title: string; options: string[] };
  'choice-menu-choice': { index: number | null };
  'open-interior-editor': {
    houseId: string;
    roomId: string;
    layout: InteriorLayout;
    doorsNeeded: number;
    // The entrance's doorways, by room name; empty in other rooms.
    roomNames: string[];
    canAddRooms: boolean;
  };
  'close-interior-editor': undefined;
  'commit-interior-layout': { roomId: string; layout: InteriorLayout };
  'open-exterior-editor': {
    houseId: string;
    name: string;
    currentVariant: number;
    currentMaterial: MaterialId;
    currentWallColor: WallColor;
    currentRoofColor: RoofColor;
    // The shapes there's room for (game/housePlacement.ts spotForShape).
    fits: number[];
  };
  'close-exterior-editor': undefined;
  // Village building (components/TownEditor.tsx <-> OverworldScene).
  'open-town-editor': undefined;
  'close-town-editor': undefined;
  'town-tool': { tool: TownTool | null };
  'town-message': { text: string };
  'town-edited': { bag: Partial<Record<TownPropId, number>>; stored: StoredHouse[]; cleared: number };
  // The land plot under the pointer (screen px of its middle), or null. `state`: 'buy' it can
  // be bought now, 'poor' not enough coins, 'far' land next to it must be bought first.
  'plot-hover': { x: number; y: number; price: number; state: 'buy' | 'poor' | 'far' } | null;
  // Placing a new house (components/TownEditor.tsx asks, OverworldScene shows where it would
  // go and says where it was put), then pinning every house where it stands.
  'place-house': { name: string };
  'cancel-place-house': undefined;
  // Taking a house out of town (Build, Clear, Remove): the scene asks, the bar has the player say so, and the
  // scene puts it away, or back.
  'ask-store-house': { houseId: string; name: string; notes: number };
  'store-house': { houseId: string; name: string; notes: number };
  'unstore-house': { houseId: string };
  // The town's own scenery and stone, all back where it was.
  'restore-scenery': undefined;
  'house-spot': { gx: number; gy: number; regionId: string };
  'pin-houses': { houseId: string; gx: number; gy: number };
  // A house's folder was renamed (components/ExteriorEditor.tsx): the town keeps it where it stands.
  'house-renamed': { from: string; to: string };
  // A note's file was renamed (lib/noteRename.ts): furniture holding it holds the new one.
  'note-renamed': { from: string; to: string };
  // Shared worlds (lib/multiplayer). The world the scenes draw was replaced (a note, room or
  // house added); a visitor saved one of the host's notes, or changed one of its rooms.
  'world-replaced': undefined;
  'remote-note-saved': { id: string };
  'room-changed': { roomId: string };
  // Visiting: what the host lets you do changed; you changed the town's grounds (the scene has
  // put them in the registry); the host refused a change you made, so it has to be undone.
  'perms-changed': undefined;
  'guest-town-edited': undefined;
  'guest-refused': { error: string };
  // Something to tell the player about a shared world (components/VisitHud.tsx).
  'visit-notice': { text: string };
  // Travelling between worlds (game/teleport.ts): the player is beamed away, or arrives.
  'teleport-out': undefined;
  'teleport-in': undefined;
  'commit-exterior-variant': {
    houseId: string;
    variant: number;
    material: MaterialId;
    wallColor: WallColor;
    roofColor: RoofColor;
  };
};

type Callback<K extends keyof BusEvents> = (payload: BusEvents[K]) => void;

const listeners = new Map<keyof BusEvents, Set<Callback<any>>>();

function on<K extends keyof BusEvents>(event: K, cb: Callback<K>) {
  if (!listeners.has(event)) listeners.set(event, new Set());
  listeners.get(event)!.add(cb);
}

function off<K extends keyof BusEvents>(event: K, cb: Callback<K>) {
  listeners.get(event)?.delete(cb);
}

function emit<K extends keyof BusEvents>(event: K, payload: BusEvents[K]) {
  listeners.get(event)?.forEach((cb) => cb(payload));
}

export const bus = { on, off, emit };
