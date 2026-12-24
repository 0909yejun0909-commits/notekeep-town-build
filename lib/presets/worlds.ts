import type { MaterialId, RoofColor, TownBiome, WallColor } from '@/lib/types';
import type { RoomTheme } from './rooms';

// Ready-made worlds: whole towns of study notes, furnished and decorated, to walk round and
// make one's own. Opening one keeps a copy in the browser (lib/vault/open.ts openPreset), with
// its own coins and looks, apart from "Your town".

export type HouseLook = { variant: number; material: MaterialId; wall: WallColor; roof: RoofColor };
// `room` furnishes the house; `rooms` its other rooms, by name.
export type PresetHouse = { look: HouseLook; room: RoomTheme; rooms?: Record<string, RoomTheme> };

export type Preset = {
  id: string;
  name: string;
  blurb: string;
  topics: string[];
  biome: TownBiome;
  houses: Record<string, PresetHouse>; // by house id: "Region/House"
  load: () => Promise<{ default: string }>;
};

const look = (variant: number, material: MaterialId, roof: RoofColor, wall: WallColor = 'base'): HouseLook => ({ variant, material, wall, roof });

export const PRESETS: Preset[] = [
  {
    id: 'clubs',
    name: 'Clubhouse Row',
    blurb: 'Extracurriculars: how to start one, get good, and write about it.',
    topics: ['Debate', 'Model UN', 'DECA', 'Robotics', 'Arts', 'Sports', 'Applying'],
    biome: 'forest',
    load: () => import('./clubs'),
    houses: {
      'Competitions/Debate': { look: look(1, 'stone', 'blue'), room: 'debate', rooms: { 'Practice Room': 'drills' } },
      'Competitions/Model UN': { look: look(4, 'limestone', 'blue'), room: 'mun' },
      'Competitions/DECA': { look: look(0, 'limestone', 'black'), room: 'business' },
      'Competitions/Mock Trial': { look: look(2, 'stone', 'red'), room: 'court' },
      'Competitions/Science Olympiad': { look: look(3, 'wood', 'blue', 'green'), room: 'lab' },
      'Competitions/Math Team': { look: look(0, 'wood', 'blue'), room: 'mathroom' },
      'Makers/Robotics': { look: look(1, 'wood', 'black', 'red'), room: 'code', rooms: { Workshop: 'workshop' } },
      'Makers/Coding Club': { look: look(3, 'stone', 'black'), room: 'code' },
      'Makers/Science Fair': { look: look(0, 'wood', 'red', 'green'), room: 'lab' },
      'Arts/Music': { look: look(2, 'wood', 'red'), room: 'music' },
      'Arts/Theater': { look: look(4, 'wood', 'red', 'red'), room: 'theater', rooms: { Backstage: 'backstage' } },
      'Arts/Visual Art': { look: look(3, 'wood', 'red', 'green'), room: 'art' },
      'Arts/Newspaper': { look: look(0, 'stone', 'black'), room: 'newsroom' },
      'Leadership/Student Council': { look: look(2, 'limestone', 'blue'), room: 'council' },
      'Leadership/Volunteering': { look: look(0, 'wood', 'red'), room: 'service' },
      'Leadership/Starting a Club': { look: look(3, 'wood', 'black', 'red'), room: 'clubroom' },
      'Sports/Training': { look: look(1, 'limestone', 'red'), room: 'gym' },
      'Sports/Playing in College': { look: look(3, 'limestone', 'red'), room: 'study' },
      'Applying/Activities List': { look: look(0, 'limestone', 'red'), room: 'study' },
      'Applying/Essays and Interviews': { look: look(1, 'wood', 'blue', 'green'), room: 'library' },
      'Applying/Balance': { look: look(3, 'wood', 'blue'), room: 'lounge' },
    },
  },
  {
    id: 'stem',
    name: 'Formula Flats',
    blurb: 'Algebra to calculus, every main science, coding, and how to study them.',
    topics: ['Algebra', 'Calculus', 'Biology', 'Chemistry', 'Physics', 'Python'],
    biome: 'desert',
    load: () => import('./stem'),
    houses: {
      'Math/Algebra': { look: look(0, 'limestone', 'blue'), room: 'mathroom' },
      'Math/Geometry': { look: look(3, 'limestone', 'red'), room: 'mathroom' },
      'Math/Precalculus': { look: look(0, 'wood', 'blue'), room: 'study' },
      'Math/Calculus': { look: look(1, 'limestone', 'blue'), room: 'library' },
      'Math/Statistics': { look: look(3, 'wood', 'red'), room: 'bank' },
      'Science/Biology': { look: look(2, 'wood', 'blue', 'green'), room: 'lab', rooms: { Greenhouse: 'greenhouse' } },
      'Science/Chemistry': { look: look(1, 'wood', 'red', 'green'), room: 'lab' },
      'Science/Physics': { look: look(0, 'stone', 'black'), room: 'workshop' },
      'Science/Earth and Space': { look: look(3, 'stone', 'blue'), room: 'observatory' },
      'Computing/Python': { look: look(0, 'wood', 'black', 'red'), room: 'code' },
      'Computing/Algorithms': { look: look(3, 'limestone', 'black'), room: 'code' },
      'Study Skills/Study Lab': { look: look(4, 'limestone', 'red'), room: 'library' },
    },
  },
  {
    id: 'humanities',
    name: 'Storybook Hollow',
    blurb: 'History, English, social studies and two languages, under snow.',
    topics: ['History', 'Essays', 'Literature', 'Economics', 'Spanish', 'French'],
    biome: 'snow',
    load: () => import('./humanities'),
    houses: {
      'History/US History': { look: look(2, 'stone', 'blue'), room: 'museum' },
      'History/World History': { look: look(1, 'stone', 'red'), room: 'museum' },
      'History/Writing History': { look: look(0, 'wood', 'black'), room: 'study' },
      'English/Essay Writing': { look: look(3, 'wood', 'red'), room: 'newsroom' },
      'English/Literature': { look: look(4, 'wood', 'blue'), room: 'library' },
      'English/Grammar': { look: look(0, 'wood', 'red', 'red'), room: 'study' },
      'Society/Government': { look: look(1, 'limestone', 'black'), room: 'court' },
      'Society/Economics': { look: look(0, 'limestone', 'blue'), room: 'bank' },
      'Society/Psychology': { look: look(3, 'stone', 'red'), room: 'lounge' },
      'Languages/Spanish': { look: look(3, 'limestone', 'red'), room: 'cafe' },
      'Languages/French': { look: look(0, 'wood', 'blue', 'green'), room: 'cafe' },
      'Languages/Learning a Language': { look: look(0, 'stone', 'red'), room: 'lounge' },
    },
  },
];

export const presetById = (id: string) => PRESETS.find((p) => p.id === id);

// A world's notes by path, from its text: a line "=== Region/House/Note" starts each one.
export function splitNotes(text: string): Record<string, string> {
  const files: Record<string, string> = {};
  for (const part of text.split(/^=== /m).slice(1)) {
    const end = part.indexOf('\n');
    files[`${part.slice(0, end).trim()}.md`] = `${part.slice(end + 1).trim()}\n`;
  }
  return files;
}
