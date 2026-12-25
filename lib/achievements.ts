import type { Achievement } from './achievementState';

export const ACHIEVEMENTS: readonly Achievement[] = [
  { id: 'first-page', name: 'First Page', description: 'Read your first note.', secret: false, stat: 'notesRead', target: 1, reward: { kind: 'pet', id: 'cat' }, coins: 10 },
  { id: 'bookworm', name: 'Bookworm', description: 'Read 10 different notes.', secret: false, stat: 'notesRead', target: 10, reward: { kind: 'skin', id: 'farmer' }, coins: 25 },
  { id: 'librarian', name: 'Librarian', description: 'Read 50 different notes.', secret: false, stat: 'notesRead', target: 50, reward: { kind: 'skin', id: 'wizard-purple' }, coins: 75 },
  { id: 'archivist', name: 'Archivist', description: 'Read 150 different notes.', secret: false, stat: 'notesRead', target: 150, reward: { kind: 'skin', id: 'knight-gold' }, coins: 150 },
  { id: 'pack-rat', name: 'Pack Rat', description: 'Read 300 different notes.', secret: false, stat: 'notesRead', target: 300, reward: { kind: 'pet', id: 'lion-cub' }, coins: 250 },

  { id: 'neighbor', name: 'Good Neighbor', description: 'Visit 3 different houses.', secret: false, stat: 'housesVisited', target: 3, reward: { kind: 'pet', id: 'dog' }, coins: 15 },
  { id: 'explorer', name: 'Explorer', description: 'Visit 10 different houses.', secret: false, stat: 'housesVisited', target: 10, reward: { kind: 'skin', id: 'lumberjack' }, coins: 35 },
  { id: 'globetrotter', name: 'Globetrotter', description: 'Visit 30 different houses.', secret: false, stat: 'housesVisited', target: 30, reward: { kind: 'skin', id: 'knight-iron' }, coins: 80 },
  { id: 'census-taker', name: 'Census Taker', description: 'Visit 60 different houses.', secret: false, stat: 'housesVisited', target: 60, reward: { kind: 'skin', id: 'knight-heavy-gold' }, coins: 150 },

  { id: 'pocket-change', name: 'Pocket Change', description: 'Earn 100 coins by writing notes.', secret: false, stat: 'coinsEarned', target: 100, reward: { kind: 'pet', id: 'cat-black' }, coins: 20 },
  { id: 'saver', name: 'Saver', description: 'Earn 500 coins by writing notes.', secret: false, stat: 'coinsEarned', target: 500, reward: { kind: 'skin', id: 'wizard-blue' }, coins: 60 },
  { id: 'tycoon', name: 'Tycoon', description: 'Earn 2000 coins by writing notes.', secret: false, stat: 'coinsEarned', target: 2000, reward: { kind: 'skin', id: 'royal-purple' }, coins: 150 },
  { id: 'mogul', name: 'Mogul', description: 'Earn 5000 coins by writing notes.', secret: false, stat: 'coinsEarned', target: 5000, reward: { kind: 'pet', id: 'cat-cyclop' }, coins: 300 },

  { id: 'decorator', name: 'Decorator', description: 'Put 4 pieces of furniture in one room.', secret: false, stat: 'roomFurniture', target: 4, reward: { kind: 'pet', id: 'dog2' }, coins: 15 },
  { id: 'interior-designer', name: 'Interior Designer', description: 'Put 8 pieces of furniture in one room.', secret: false, stat: 'roomFurniture', target: 8, reward: { kind: 'skin', id: 'knight-bronze' }, coins: 30 },
  { id: 'curator', name: 'Curator', description: 'Put 12 pieces of furniture in one room.', secret: false, stat: 'roomFurniture', target: 12, reward: { kind: 'skin', id: 'royal-blue' }, coins: 50 },
  { id: 'hoarder', name: 'Hoarder', description: 'Put 20 pieces of furniture in one room.', secret: false, stat: 'roomFurniture', target: 20, reward: { kind: 'skin', id: 'knight-blue' }, coins: 80 },

  { id: 'makeover', name: 'Makeover', description: 'Restyle a house exterior 3 times.', secret: false, stat: 'exteriorsChanged', target: 3, reward: { kind: 'pet', id: 'frog' }, coins: 15 },
  { id: 'architect', name: 'Architect', description: 'Restyle a house exterior 10 times.', secret: false, stat: 'exteriorsChanged', target: 10, reward: { kind: 'skin', id: 'knight-red' }, coins: 40 },

  { id: 'wanderer', name: 'Wanderer', description: 'Walk 500 tiles.', secret: false, stat: 'tilesWalked', target: 500, reward: { kind: 'pet', id: 'racoon' }, coins: 20 },
  { id: 'marathon', name: 'Marathon', description: 'Walk 5000 tiles.', secret: false, stat: 'tilesWalked', target: 5000, reward: { kind: 'skin', id: 'knight-green' }, coins: 100 },

  { id: 'chameleon', name: 'Chameleon', description: 'Try every town biome.', secret: true, stat: 'biomesTried', target: 3, reward: { kind: 'skin', id: 'wizard-black' }, coins: 50 },
  { id: 'still-life', name: 'Still Life', description: 'Stand perfectly still for a full minute.', secret: true, stat: 'stillMinute', target: 1, reward: { kind: 'skin', id: 'wizard-red' }, coins: 25 },
  { id: 'long-walk', name: 'The Long Walk', description: 'Walk 20000 tiles.', secret: true, stat: 'tilesWalked', target: 20000, reward: { kind: 'skin', id: 'royal-red' }, coins: 200 },
];

export function achievementFor(kind: 'skin' | 'pet', id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.reward.kind === kind && a.reward.id === id);
}
