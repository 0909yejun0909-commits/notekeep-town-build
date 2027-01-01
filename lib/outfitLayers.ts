import { hairAssetPath, hairTextureKey, pantsTextureKey, shirtTextureKey, shoesTextureKey } from './characterCatalog';
import { HAIR_LAYER, SKINS, outfitAssetPath, outfitTextureKey, type SkinId } from './rewards';
import type { Appearance } from './types';

const outfitOf = (skin: SkinId) => SKINS.find((s) => s.id === skin);

// Texture keys for an outfit, bottom to top, ready to draw over the player base.
export function outfitLayerKeys(skin: SkinId, appearance: Appearance): string[] {
  const outfit = outfitOf(skin);
  if (!outfit) return [];
  return outfit.layers.map((layer, i) =>
    layer === HAIR_LAYER ? hairTextureKey(appearance.hairStyle, appearance.hairColor) : outfitTextureKey(skin, i),
  );
}

// The same stack as page URLs, for the wardrobe preview.
export function outfitLayerUrls(skin: SkinId, appearance: Appearance): string[] {
  const outfit = outfitOf(skin);
  if (!outfit) return [];
  return outfit.layers.map((layer, i) =>
    layer === HAIR_LAYER ? `/${hairAssetPath(appearance.hairStyle, appearance.hairColor)}` : `/${outfitAssetPath(skin, i)}`,
  );
}

// What gets drawn over the 'player' base texture, bottom to top: an equipped outfit's stack, or the picked
// clothes. If any texture of an outfit failed to load (reward art not installed) the picked look is used
// instead, rather than drawing a half-dressed player.
export function wornLayerKeys(loaded: (key: string) => boolean, appearance: Appearance, skin: SkinId | null): string[] {
  const outfit = skin ? outfitLayerKeys(skin, appearance) : [];
  if (outfit.length > 0 && outfit.every(loaded)) return outfit;
  return [
    shoesTextureKey(appearance.shoesColor),
    pantsTextureKey(appearance.pantsColor),
    shirtTextureKey(appearance.shirtColor),
    hairTextureKey(appearance.hairStyle, appearance.hairColor),
  ];
}
