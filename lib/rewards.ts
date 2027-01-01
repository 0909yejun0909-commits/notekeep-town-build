export const SKIN_CLASSES = ['knight', 'wizard', 'royalty', 'folk'] as const;
export type SkinClass = (typeof SKIN_CLASSES)[number];

export const SKIN_CLASS_LABEL: Record<SkinClass, string> = {
  knight: 'Knights',
  wizard: 'Wizards',
  royalty: 'Royalty',
  folk: 'Villagers',
};

// An outfit is a stack of Kenmi layers drawn over the player base, bottom to top, exactly like the
// hair/shirt/pants/shoes pickers do. Layers are paths inside the pack's Cute_Fantasy/Player folder,
// plus two markers: HAIR_LAYER (the player's own hair goes here) and '@gen/<name>' (a sheet made by
// scripts/wizardHats.mts). Kenmi ships "Royal_Pantst_1_Red.png" with that typo.
export const HAIR_LAYER = '@hair';

const shoes = 'Feet/Shoes_1_Brown.png';
const plate = (metal: string, helmet = `Head/Plate_Helmet_1/Plate_Helmet_1_${metal}.png`) =>
  [shoes, `Legs/Plate_Legs/Plate_Legs_${metal}.png`, `Chest/Plate_Chest/Plate_Chest_${metal}.png`, helmet] as const;

export const SKINS = [
  { id: 'knight-iron', cls: 'knight', name: 'Iron Knight', layers: plate('Iron') },
  { id: 'knight-bronze', cls: 'knight', name: 'Bronze Knight', layers: plate('Bronze') },
  { id: 'knight-gold', cls: 'knight', name: 'Gold Knight', layers: plate('Gold') },
  { id: 'knight-blue', cls: 'knight', name: 'Blue Knight', layers: plate('Blue') },
  { id: 'knight-red', cls: 'knight', name: 'Red Knight', layers: plate('Red') },
  { id: 'knight-green', cls: 'knight', name: 'Green Knight', layers: plate('Green') },
  {
    id: 'knight-heavy-gold', cls: 'knight', name: 'Heavy Gold Knight',
    layers: plate('Gold', 'Head/Plate_Helmet_2/Heavy_Plate_Helmet_1_Gold.png'),
  },
  {
    id: 'wizard-purple', cls: 'wizard', name: 'Purple Wizard',
    layers: [shoes, 'Legs/Royal_Pants/Royal_Pants_1_Purple.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Purple.png', HAIR_LAYER, '@gen/wizard-hat-purple'],
  },
  {
    id: 'wizard-blue', cls: 'wizard', name: 'Blue Wizard',
    layers: [shoes, 'Legs/Royal_Pants/Royal_Pants_1_Blue.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Blue.png', HAIR_LAYER, '@gen/wizard-hat-blue'],
  },
  {
    id: 'wizard-black', cls: 'wizard', name: 'Shadow Wizard',
    layers: [shoes, 'Legs/Royal_Pants/Royal_Pants_1_Black.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Black.png', HAIR_LAYER, '@gen/wizard-hat-black'],
  },
  {
    id: 'wizard-red', cls: 'wizard', name: 'Red Wizard',
    layers: [shoes, 'Legs/Royal_Pants/Royal_Pantst_1_Red.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Red.png', HAIR_LAYER, '@gen/wizard-hat-red'],
  },
  {
    id: 'royal-purple', cls: 'royalty', name: 'Royal Purple',
    layers: ['Feet/Shoes_1_White.png', 'Legs/Royal_Pants/Royal_Pants_1_Purple.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Purple.png', HAIR_LAYER],
  },
  {
    id: 'royal-blue', cls: 'royalty', name: 'Royal Blue',
    layers: ['Feet/Shoes_1_White.png', 'Legs/Royal_Pants/Royal_Pants_1_Blue.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Blue.png', HAIR_LAYER],
  },
  {
    id: 'royal-red', cls: 'royalty', name: 'Royal Red',
    layers: ['Feet/Shoes_1_White.png', 'Legs/Royal_Pants/Royal_Pantst_1_Red.png', 'Chest/Royal_Shirt/Royal_Shirt_1_Red.png', HAIR_LAYER],
  },
  {
    id: 'lumberjack', cls: 'folk', name: 'Lumberjack',
    layers: [shoes, 'Legs/Farmer_Pants/Farmer_Pants_1_Blue.png', 'Chest/Lumberjack_Shirt/Lumberjack_Shirt_1_Red.png', HAIR_LAYER],
  },
  {
    id: 'farmer', cls: 'folk', name: 'Farmer',
    layers: [shoes, 'Legs/Farmer_Pants/Farmer_Pants_1_Blue.png', 'Chest/Farmer_Shirt/Farmer_Shirt_1_Green.png', 'Accessories/Farmer_Hat_1.png'],
  },
] as const;

// Drawn by scripts/draw-pets.py (petSheet, below).
export const PETS = [
  { id: 'cat', name: 'Tabby Cat' },
  { id: 'cat-black', name: 'Black Cat' },
  { id: 'cat-cyclop', name: 'Cyclops Cat' },
  { id: 'dog', name: 'Dog' },
  { id: 'dog2', name: 'Pup' },
  { id: 'frog', name: 'Frog' },
  { id: 'lion-cub', name: 'Lion Cub' },
  { id: 'racoon', name: 'Racoon' },
  // The developer's limited edition: never sold, never earned, and only listed for whoever has it.
  { id: 'dragon', name: 'Lucky Dragon' },
] as const;

export type SkinId = (typeof SKINS)[number]['id'];
export type PetId = (typeof PETS)[number]['id'];

export const LIMITED_PET: PetId = 'dragon';
// Each pet's picture: the size of a frame, how many to a row, and where its portrait is cut from the first. Its
// rows are PET_ROWS: going right (left is that flipped), coming towards you, and going away.
export type PetSheet = { w: number; h: number; frames: number; flies: boolean; face: [number, number] };
export const PET_ROWS = { side: 0, down: 1, up: 2 };
export const petSheet = (id: PetId): PetSheet =>
  id === 'dragon' ? { w: 44, h: 38, frames: 8, flies: true, face: [18, 13] } : { w: 16, h: 16, frames: 2, flies: false, face: [0, 0] };

export const outfitAssetPath = (id: SkinId, layer: number) => `assets/outfits/${id}/${layer}.png`;
export const outfitTextureKey = (id: SkinId, layer: number) => `outfit-${id}-${layer}`;
export const petAssetPath = (id: PetId) => `art/pets/${id}.png`;
export const petTextureKey = (id: PetId) => `pet-${id}`;

export function rewardName(kind: 'skin' | 'pet', id: string): string {
  const list: readonly { id: string; name: string }[] = kind === 'skin' ? SKINS : PETS;
  return list.find((e) => e.id === id)?.name ?? id;
}
