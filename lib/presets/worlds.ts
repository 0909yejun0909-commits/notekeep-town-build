import type { MaterialId, RoofColor, TownBiome, WallColor } from '@/lib/types';
import type { RoomTheme } from './rooms';

// Ready-made worlds, each about one thing: an activity or a course, whose houses are its units.
// None of their notes or pictures are part of the app: they're files under public/worlds, fetched
// when someone first asks for that world. Opening one keeps a copy in the browser (lib/vault/open.ts
// openPreset) that's the player's to change, with its own coins and looks, apart from "Your town". Each has a short code that takes anyone there from anywhere a
// world's code can be typed.

export type HouseLook = { variant: number; material: MaterialId; wall: WallColor; roof: RoofColor };

export type Preset = {
  id: string;
  code: string;
  name: string;
  group: 'activity' | 'course';
  blurb: string;
  biome: TownBiome;
  // The room each unit's house is furnished as, in order.
  rooms: RoomTheme[];
  // Houses given another name since: old name to new. A player's copy keeps their looks, places and changed notes.
  renamed?: Record<string, string>;
  // Which run of house looks the town uses.
  style: keyof typeof STYLES;
};

const look = (variant: number, material: MaterialId, roof: RoofColor, wall: WallColor = 'base'): HouseLook => ({ variant, material, wall, roof });
const STYLES = {
  village: [look(0, 'wood', 'red'), look(3, 'wood', 'blue', 'green'), look(1, 'wood', 'red', 'green'), look(2, 'stone', 'blue'), look(0, 'wood', 'blue', 'red'), look(3, 'limestone', 'red'), look(1, 'wood', 'blue'), look(0, 'stone', 'red'), look(4, 'wood', 'red')],
  campus: [look(3, 'stone', 'blue'), look(0, 'limestone', 'blue'), look(2, 'limestone', 'red'), look(1, 'stone', 'blue'), look(3, 'limestone', 'black'), look(0, 'stone', 'black'), look(1, 'limestone', 'blue'), look(3, 'stone', 'red'), look(4, 'limestone', 'blue')],
  oldtown: [look(0, 'stone', 'red'), look(1, 'stone', 'black'), look(3, 'wood', 'black', 'red'), look(2, 'wood', 'red'), look(0, 'limestone', 'red'), look(3, 'stone', 'black'), look(2, 'stone', 'red'), look(0, 'wood', 'black'), look(4, 'stone', 'red')],
};

export const lookOf = (preset: Preset, unit: number): HouseLook => STYLES[preset.style][unit % STYLES[preset.style].length];

export const PRESETS: Preset[] = [
  {
    id: 'debate', code: 'DEBATE', name: 'Debate', group: 'activity', biome: 'forest', style: 'oldtown',
    blurb: 'Formats, building a case, evidence, speaking, rebuttals and tournament day.',
    rooms: ['clubroom', 'debate', 'library', 'theater', 'drills', 'gym', 'library'],
  },
  {
    id: 'mun', code: 'MODEL-UN', name: 'Model UN', group: 'activity', biome: 'snow', style: 'campus',
    blurb: 'Research, speeches, caucuses, resolutions, crisis committees and winning awards.',
    rooms: ['mun', 'library', 'theater', 'council', 'newsroom', 'court', 'mun', 'library'],
  },
  {
    id: 'deca', code: 'DECA', name: 'DECA', group: 'activity', biome: 'desert', style: 'campus',
    blurb: 'The exam, role-plays, business know-how, written events and practice cases.',
    rooms: ['clubroom', 'study', 'business', 'bank', 'cafe', 'business', 'library'],
  },
  {
    id: 'mocktrial', code: 'MOCK-TRIAL', name: 'Mock Trial', group: 'activity', biome: 'forest', style: 'oldtown',
    blurb: 'Case theory, openings, witnesses, objections and hearsay, closings, drills.',
    rooms: ['court', 'library', 'theater', 'museum', 'court', 'backstage', 'library'],
  },
  {
    id: 'robotics', code: 'ROBOTICS', name: 'Robotics', group: 'activity', biome: 'desert', style: 'village',
    blurb: 'Strategy, drivetrains, mechanisms, wiring, code, awards and competition day.',
    rooms: ['clubroom', 'council', 'workshop', 'workshop', 'lab', 'code', 'newsroom', 'gym', 'library'],
  },
  {
    id: 'leadership', code: 'LEADERSHIP', name: 'Leadership', group: 'activity', biome: 'forest', style: 'village',
    blurb: 'Starting a club, leading people, events, service, speaking and looking after yourself.',
    rooms: ['clubroom', 'council', 'cafe', 'service', 'theater', 'greenhouse', 'library'],
  },
  {
    id: 'college', code: 'COLLEGE', name: 'College Apps', group: 'activity', biome: 'snow', style: 'village',
    blurb: 'Your list, activities, essays, fourteen lessons from ones that worked, tests, interviews, paying for it and choosing.',
    rooms: ['lounge', 'clubroom', 'library', 'museum', 'library', 'theater', 'study', 'cafe', 'bank', 'library'],
    renamed: {
      'Unit 4 Real Essays, Identity': 'Unit 4 Essay Lessons, Identity',
      'Unit 5 Real Essays, Curiosity': 'Unit 5 Essay Lessons, Curiosity',
      'Unit 6 Real Essays, People and Passions': 'Unit 6 Essay Lessons, People and Passions',
    },
  },
  {
    id: 'calc', code: 'AP-CALC', name: 'AP Calculus', group: 'course', biome: 'desert', style: 'campus',
    blurb: 'Limits, derivatives, integrals and series, for AB and BC, with practice and a quiz for every unit.',
    rooms: ['study', 'mathroom', 'study', 'mathroom', 'observatory', 'mathroom', 'library', 'greenhouse', 'bank', 'study', 'library'],
  },
  {
    id: 'bio', code: 'AP-BIO', name: 'AP Biology', group: 'course', biome: 'forest', style: 'village',
    blurb: 'Molecules, cells, energy, genetics, evolution and ecology.',
    rooms: ['study', 'lab', 'lab', 'greenhouse', 'lounge', 'museum', 'lab', 'museum', 'greenhouse', 'library'],
  },
  {
    id: 'chem', code: 'AP-CHEM', name: 'AP Chemistry', group: 'course', biome: 'snow', style: 'campus',
    blurb: 'Atoms, bonds, reactions, rates, equilibrium, acids and electrochemistry.',
    rooms: ['study', 'observatory', 'lab', 'lab', 'lab', 'workshop', 'cafe', 'council', 'lab', 'workshop', 'library'],
  },
  {
    id: 'physics', code: 'AP-PHYSICS-1', name: 'AP Physics 1', group: 'course', biome: 'desert', style: 'oldtown',
    blurb: 'Motion, forces, energy, momentum, rotation, oscillations and fluids, with algebra.',
    rooms: ['study', 'gym', 'workshop', 'lab', 'gym', 'workshop', 'observatory', 'music', 'lab', 'library'],
  },
  {
    id: 'physics2', code: 'AP-PHYSICS-2', name: 'AP Physics 2', group: 'course', biome: 'forest', style: 'campus',
    blurb: 'Heat, electricity, circuits, magnetism, light, waves and atoms, with algebra.',
    rooms: ['study', 'lab', 'code', 'workshop', 'lab', 'observatory', 'music', 'museum', 'library'],
  },
  {
    id: 'physicscm', code: 'AP-C-MECH', name: 'AP Physics C Mech', group: 'course', biome: 'snow', style: 'oldtown',
    blurb: 'Mechanics with calculus: motion, forces, energy, momentum, rotation and oscillations.',
    rooms: ['study', 'gym', 'workshop', 'lab', 'mathroom', 'workshop', 'observatory', 'music', 'library'],
  },
  {
    id: 'physicsem', code: 'AP-C-EM', name: 'AP Physics C E&M', group: 'course', biome: 'desert', style: 'campus',
    blurb: "Electricity and magnetism with calculus: Gauss's law, circuits, fields and induction.",
    rooms: ['study', 'lab', 'mathroom', 'code', 'workshop', 'lab', 'observatory', 'library'],
  },
  {
    id: 'apush', code: 'APUSH', name: 'AP US History', group: 'course', biome: 'forest', style: 'oldtown',
    blurb: 'All nine periods, from 1491 to today, and how to write the DBQ.',
    rooms: ['study', 'museum', 'cafe', 'court', 'council', 'library', 'bank', 'newsroom', 'clubroom', 'lounge', 'library'],
  },
  {
    id: 'world', code: 'AP-WORLD', name: 'AP World History', group: 'course', biome: 'desert', style: 'oldtown',
    blurb: 'From the Silk Roads to globalization, 1200 to the present.',
    rooms: ['library', 'museum', 'cafe', 'museum', 'observatory', 'debate', 'workshop', 'newsroom', 'mun', 'clubroom', 'library'],
  },
  {
    id: 'psych', code: 'AP-PSYCH', name: 'AP Psychology', group: 'course', biome: 'snow', style: 'village',
    blurb: 'The brain, thinking, learning, people in groups, and mental health.',
    rooms: ['study', 'lab', 'library', 'clubroom', 'theater', 'lounge', 'lab', 'library'],
  },
  {
    id: 'gov', code: 'AP-GOV', name: 'AP US Government', group: 'course', biome: 'forest', style: 'campus',
    blurb: 'The documents, the branches, rights and cases, elections, and the four free responses.',
    rooms: ['study', 'library', 'council', 'court', 'newsroom', 'debate', 'study', 'library'],
  },
  {
    id: 'lang', code: 'AP-LANG', name: 'AP English Lang', group: 'course', biome: 'snow', style: 'oldtown',
    blurb: 'Reading like a writer, the three essays, style, multiple choice and practice passages.',
    rooms: ['study', 'theater', 'debate', 'museum', 'clubroom', 'newsroom', 'art', 'library', 'library'],
  },
];

export const presetById = (id: string) => PRESETS.find((p) => p.id === id);

const plain = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, '');

// The world with this code, typed in any case, with or without dashes and spaces. None is as
// long as a player's own world code (lib/multiplayer/worldCode.ts), so the two never clash.
export function presetByCode(code: string): Preset | undefined {
  const typed = plain(code);
  if (typed === 'APPHYSICS') return presetById('physics'); // its code before there were four physics courses
  return typed ? PRESETS.find((p) => plain(p.code) === typed) : undefined;
}

// Takes a player back to "Your town" from any world.
export const HOME_CODE = 'HOME';
export const isHomeCode = (code: string) => plain(code) === HOME_CODE;

// Raised when the worlds' notes are rewritten: an older copy takes in the new notes as it's opened
// (lib/vault/open.ts), keeping any the player changed or added.
export const WORLDS_VERSION = 38;

export const worldFile = (preset: Preset, name: string) => `/worlds/${preset.id}/${name}`;

// A world's notes by path, from its text: a line "=== Unit/Note" starts each one. Each unit is
// a folder, so a house, in the one region that is the world itself.
export function notesOf(preset: Preset, text: string): Record<string, string> {
  const files: Record<string, string> = {};
  for (const part of text.split(/^=== /m).slice(1)) {
    const end = part.indexOf('\n');
    const path = part.slice(0, end).trim();
    files[`${preset.name}/${path}.md`] = `# ${path.slice(path.lastIndexOf('/') + 1)}\n\n${part.slice(end + 1).trim()}\n`;
  }
  return files;
}

// The pictures those notes show (`![[name.svg|caption]]`), by the path each is kept at: beside
// the note, in its unit's folder.
export function picturesOf(files: Record<string, string>): Map<string, string> {
  const out = new Map<string, string>();
  for (const [path, text] of Object.entries(files)) {
    for (const [, name] of text.matchAll(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) out.set(`${path.slice(0, path.lastIndexOf('/'))}/${name}`, name);
  }
  return out;
}

// The house folders in those notes, in unit order.
export function unitsOf(files: Record<string, string>): string[] {
  return [...new Set(Object.keys(files).map((p) => p.slice(0, p.lastIndexOf('/'))))];
}
