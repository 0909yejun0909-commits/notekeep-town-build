import type { FurniturePlacement, InteriorLayout, RoomSize } from '@/lib/types';

// The furnished rooms of the ready-made worlds. Each line of a room is one piece: "item x y".
// Every piece has to fit where it's put (lib/presets/presets.test.mts checks them all). In a
// medium room (16x12) the shelf stands at x 5-10 and the door is at x 8; the middle is kept
// open so every piece can be walked up to.

type Theme = { size: RoomSize; floor: number; wall: number; shelf?: string; pieces: string };

const SHELF_X: Record<RoomSize, number> = { small: 3, medium: 5, large: 7 };

// floor: 0 dark brick, 1 light brick, 2 herringbone, 3 diagonal, 4 vertical plank, 5 blue stone,
// 6 red diamond, 7 wood plank, 8 grey plank, 9 pink plank, 10 checker.
// wall: 0 plaster, 1 wood plank, 2 stone, 3 brick.
const THEMES = {
  // Two sides facing each other, a timer between them.
  debate: { size: 'medium', floor: 2, wall: 1, pieces: `
    window_tall 2 0
    window_tall 13 0
    wall_clock_wooden 11 0
    painting 4 0
    clock_walnut 1 1
    lamp 14 1
    rug_royal_blue 3 5
    rug_royal_red 10 5
    table_walnut 3 5
    table_walnut 10 5
    book_open 3 5
    mug_white 5 5
    book_red_stack 10 5
    book_open 12 5
    chair_panel_walnut 3 7
    chair_panel_walnut 5 7
    chair_panel_walnut 10 7
    chair_panel_walnut 12 7
    plant_snake_white 1 9
    plant_fiddle_clay_bowl 14 9
    cabinet_walnut 1 5
    bookcase 14 5` },
  drills: { size: 'medium', floor: 7, wall: 3, pieces: `
    window_cross 3 0
    window_cross 12 0
    wall_clock_red 11 0
    painting 4 0
    bookcase_wide 13 2
    writing_desk_oak 1 2
    book_open_blank 1 2
    mug_clay 2 2
    mat_yellow 7 6
    bench_oak 2 6
    bench_oak 2 8
    bench_oak 12 6
    bench_oak 12 8
    beanbag_orange 5 5
    beanbag_blue 10 5
    speaker_wood 14 9
    plant_a 1 9` },
  // A chamber with delegates' desks in rows.
  mun: { size: 'large', floor: 5, wall: 0, pieces: `
    window_wide 2 0
    window_wide 16 0
    painting 5 0
    painting 14 0
    wall_clock_blue 6 0
    lamp_silver_blue 1 2
    lamp_silver_blue 18 2
    rug_royal_blue 6 5
    rug_royal_blue 11 5
    writing_desk_walnut 2 5
    writing_desk_walnut 5 5
    writing_desk_walnut 13 5
    writing_desk_walnut 16 5
    writing_desk_walnut 2 9
    writing_desk_walnut 5 9
    writing_desk_walnut 13 9
    writing_desk_walnut 16 9
    book_open 2 5
    book_blue 5 5
    book_open_blank 14 5
    mug_white 16 5
    book_green_stack 2 9
    book_open 6 9
    book_red 13 9
    mug_white 17 9
    stool_blue 2 7
    stool_blue 5 7
    stool_blue 14 7
    stool_blue 17 7
    stool_blue 2 11
    stool_blue 5 11
    stool_blue 14 11
    stool_blue 17 11
    plant_big_blue 8 9
    plant_tree 18 12
    plant_tree 1 12` },
  // A small office with a meeting corner.
  business: { size: 'medium', floor: 8, wall: 0, pieces: `
    window_wide 2 0
    window_wide 12 0
    wall_clock_silver 11 0
    computer_desk 1 2
    computer_desk 3 2
    chest_of_drawers_walnut 12 2
    table_lamp_blue_silver 13 2
    rug_desert_blue 2 6
    table_white 2 6
    laptop 3 6
    mug_white 2 6
    chair_blue_cushion 2 8
    chair_blue_cushion 4 8
    sofa_blue_high 12 5
    nightstand_walnut 11 5
    seedling 11 5
    mat_cyan_framed 12 7
    armchair_blue 11 7
    plant_big_white 13 9
    cabinet_walnut_flat 14 3` },
  // A courtroom: the bench at the back, tables for each side, seats behind.
  court: { size: 'large', floor: 0, wall: 1, pieces: `
    window_tall 3 0
    window_tall 16 0
    painting 5 0
    painting 14 0
    wall_clock_wooden 6 0
    clock_walnut 1 1
    clock_walnut 18 1
    candelabra_iron 14 3
    sideboard_walnut 14 3
    chair_panel_walnut 17 3
    desk_walnut 3 3
    book_open 3 3
    rug_royal_red 6 5
    rug_royal_red 11 5
    table_walnut 3 6
    table_walnut 14 6
    book_blue_stack 3 6
    book_open 5 6
    book_red_stack 14 6
    book_open 16 6
    chair_arched_oak 3 8
    chair_arched_oak 5 8
    chair_arched_oak 14 8
    chair_arched_oak 16 8
    bench_long 2 11
    bench_long 5 11
    bench_long 13 11
    bench_long 16 11
    plant_fiddle_clay_bowl 1 12
    plant_fiddle_clay_bowl 18 12` },
  // Workbenches covered in glassware.
  lab: { size: 'medium', floor: 10, wall: 0, pieces: `
    window_plain 2 0
    window_plain 13 0
    wall_clock_white 11 0
    sink_steel 1 2
    counter_walnut_1 2 2
    counter_walnut_1 3 2
    counter_walnut_1 4 2
    flask_green 2 2
    potion_red 3 2
    vial_cyan 4 2
    counter_walnut_2 11 2
    counter_walnut_2 12 2
    flask_orange 11 2
    elixir_violet 12 2
    fridge_mini 14 2
    table_white 3 6
    potion_blue 3 6
    flask_pink 4 6
    book_open 5 6
    table_white 10 6
    tonic_green 10 6
    cauldron 11 6
    vial_orange 12 6
    stool_green 3 8
    stool_green 5 8
    stool_green 10 8
    stool_green 12 8
    barrel_lidded 1 9
    bookcase_half 14 5
    plant_cactus_white 14 9
    plant_ivy_clay_bowl 1 5` },
  // A robot shop: tools, crates, a computer for CAD.
  workshop: { size: 'medium', floor: 4, wall: 3, pieces: `
    window_cross 2 0
    window_cross 13 0
    wall_clock_orange 4 0
    pot_rack 11 0
    computer_desk 1 2
    computer_desk 3 2
    chest_iron 14 2
    chest_iron 13 3
    table_pine 2 6
    key_brass 2 6
    book_open_blank 4 6
    table_pine 11 6
    laptop 12 6
    frying_pan 13 6
    stool_gold 3 5
    stool_gold 12 8
    barrel_empty 1 9
    barrel_lidded 2 9
    tub_empty 14 9
    boombox_red 1 5
    chest 5 9
    mat_yellow 7 6
    lamp_yellow_silver 14 4` },
  code: { size: 'medium', floor: 8, wall: 2, pieces: `
    window_wide 2 0
    wall_clock_green 11 0
    painting 12 0
    computer_desk 1 2
    computer_desk 3 2
    computer_desk 11 2
    computer_desk 13 2
    rug_cyan_bordered 7 5
    writing_desk_pine 2 6
    laptop 2 6
    mug_white 3 6
    writing_desk_pine 12 6
    laptop 13 6
    book_green_stack 12 6
    beanbag_green 5 6
    beanbag_blue 10 6
    beanbag_pink 5 8
    beanbag_orange 10 8
    arcade_cabinet 1 9
    tv_console 3 9
    headphones_navy 14 8
    fridge_mini_magnets 14 4
    plant_snake_white 1 4` },
  music: { size: 'medium', floor: 2, wall: 0, pieces: `
    window_tall 2 0
    window_tall 13 0
    wall_clock_purple 4 0
    painting 11 0
    piano 1 2
    piano_keyboard 13 2
    guitar 11 2
    guitar_electric 12 2
    rug_pink_scalloped 7 5
    stool_rose 2 5
    stool_rose 13 5
    chair_ladder 4 6
    chair_ladder 5 6
    chair_ladder 11 6
    chair_ladder 12 6
    chair_ladder 4 8
    chair_ladder 12 8
    speaker_tower 1 8
    speaker_tower 14 8
    record_player 1 6
    nightstand_oak 14 6
    book_open 14 6
    plant_sunflowers_clay_bowl 10 9` },
  // Rows of seats and a red carpet up to the stage.
  theater: { size: 'large', floor: 7, wall: 1, pieces: `
    window_tall 2 0
    window_tall 17 0
    painting 5 0
    painting 14 0
    wall_clock_red 6 0
    wall_clock_red 13 0
    lamp_yellow 1 2
    lamp_yellow 18 2
    speaker_tower 5 2
    speaker_tower 14 2
    piano 2 3
    rug_royal_red 9 5
    rug_royal_red 9 8
    bench_long 4 7
    bench_long 6 7
    bench_long 13 7
    bench_long 15 7
    bench_long 4 9
    bench_long 6 9
    bench_long 13 9
    bench_long 15 9
    bench_long 4 11
    bench_long 6 11
    bench_long 13 11
    bench_long 15 11
    cushion_rose 2 7
    cushion_rose 17 7
    plant_big_pink 1 11
    plant_big_pink 17 11` },
  backstage: { size: 'medium', floor: 3, wall: 3, shelf: 'wardrobe_oak', pieces: `
    wall_mirror_silver_wide 2 0
    wall_mirror_silver_wide 12 0
    wall_clock_wooden 4 0
    wardrobe_walnut 10 1
    vanity_oak 2 3
    vanity_walnut 12 3
    stool_rose 2 6
    stool_rose 13 6
    mirror_gold 1 7
    mirror_gold 14 7
    chest_ruby 4 9
    chest_gold 5 9
    chest_sapphire 11 9
    barrel_cask 1 9
    lamp_pink 14 9
    mat_pink_round 7 6` },
  art: { size: 'medium', floor: 9, wall: 0, pieces: `
    window_wide 2 0
    window_wide 12 0
    painting 1 0
    painting 4 0
    painting 11 0
    painting 14 0
    sideboard_pine 1 2
    vase_ringed 1 2
    desert_urn 2 2
    sideboard_pine 3 2
    vase_brown 4 2
    dresser_oak 14 2
    golden_pot 14 2
    table_check_yellow 2 6
    flask_red 2 6
    flask_blue 3 6
    flask_orange 4 6
    table_check_blue 11 6
    book_open_blank 11 6
    fern_pot 13 6
    stool_gold 2 8
    stool_peach 4 8
    stool_green 11 8
    stool_blue 13 8
    rug_yellow_scalloped 7 5
    plant_sunflowers_clay_bowl 1 9
    plant_lavender_clay_bowl 14 9
    plant_salvia_clay_bowl 5 9` },
  newsroom: { size: 'medium', floor: 1, wall: 3, pieces: `
    window_cross 3 0
    window_cross 12 0
    wall_clock_white 1 0
    wall_clock_silver 4 0
    wall_clock_blue 11 0
    computer_desk 1 2
    computer_desk 3 2
    bookcase_wide 13 2
    desk_oak 2 5
    computer_crt 2 5
    book_red_stack 3 5
    desk_oak 11 5
    computer_crt 11 5
    mug_clay 12 5
    chair_spindle 2 7
    chair_spindle 12 7
    sofa_gold 13 9
    boombox 1 9
    plant_c 5 8
    lamp_yellow_wood 14 6
    mat_white_framed 7 6` },
  // One long table everybody sits around.
  council: { size: 'medium', floor: 3, wall: 1, pieces: `
    window_tall 2 0
    window_tall 13 0
    painting 4 0
    wall_clock_wooden 11 0
    clock_oak 1 1
    lamp_green 14 1
    rug_green_bordered 2 5
    rug_green_bordered 11 5
    table_oak 3 6
    table_oak 10 6
    book_open 3 6
    mug_white 5 6
    book_green 10 6
    book_open_blank 12 6
    chair_green_cushion 3 8
    chair_green_cushion 5 8
    chair_green_cushion 10 8
    chair_green_cushion 12 8
    bookcase_arched 14 5
    cabinet_oak 1 5
    plant_tree 1 9
    plant_tree 14 9` },
  // A kitchen where food gets packed.
  service: { size: 'medium', floor: 10, wall: 0, shelf: 'cabinet_oak', pieces: `
    window_plain 2 0
    window_plain 13 0
    pot_rack 3 0
    wall_clock_green 11 0
    stove_lit 1 2
    sink_oak 2 2
    counter_pine_1 3 2
    counter_pine_1 4 2
    bread 3 2
    cheese 4 2
    fridge_magnets 14 2
    barrel_apples 11 1
    barrel_greens 12 1
    table_check_green 3 6
    bread 3 6
    ham 4 6
    bowl_wood 5 6
    table_check_green 10 6
    gift_red 10 6
    gift_mint 11 6
    gift_sky 12 6
    gift_pile_warm 2 9
    gift_pile_cool 13 9
    gift_pile_sunny 14 9
    tub_apples 1 8
    mat_green_striped 7 6` },
  clubroom: { size: 'medium', floor: 7, wall: 2, pieces: `
    window_wide 2 0
    window_wide 12 0
    wall_clock_orange 4 0
    painting 11 0
    sofa_green 1 3
    sofa_peach 13 3
    rug_green_plain 3 5
    rug_yellow_plain 10 5
    table_tall_pine 4 5
    mug_clay 4 5
    bread 5 5
    beanbag_orange 3 8
    beanbag_green 6 7
    beanbag_pink 10 8
    beanbag_blue 12 7
    arcade_cabinet 14 7
    boombox 1 6
    plant_big_clay 1 9
    plant_big_orange 13 9
    guitar 11 1` },
  gym: { size: 'medium', floor: 8, wall: 3, pieces: `
    window_plain 3 0
    window_plain 12 0
    towel_blue 1 0
    towel_white 2 0
    towel_red 13 0
    towel_yellow 14 0
    wall_clock_red 4 0
    barrel_water 1 2
    tub_water 14 2
    boombox_red 13 3
    mat_cyan 2 5
    mat_cyan 4 5
    mat_yellow 10 5
    mat_yellow 12 5
    bench_long 2 8
    bench_long 4 8
    bench_long 10 8
    bench_long 12 8
    headphones_red 1 9
    chest_iron 14 9
    plant_snake_white 14 6
    mirror_silver 11 1` },
  // Admissions season: a tidy desk, a good lamp, somewhere soft to sit.
  study: { size: 'medium', floor: 2, wall: 0, pieces: `
    window_wide 2 0
    window_tall 13 0
    painting 4 0
    wall_clock_white 11 0
    desk_walnut 2 3
    laptop 2 3
    table_lamp_green_brass 3 3
    bookcase_tall 13 2
    clock_oak 11 1
    chair_green_cushion 2 5
    rug_white_scalloped 7 5
    armchair_green 11 6
    armchair_green 13 6
    nightstand_oak 12 6
    mug_white 12 6
    writing_desk_oak 2 8
    book_open_blank 2 8
    book_blue_stack 3 8
    plant_lavender_clay_bowl 1 5
    plant_fiddle_clay_bowl 14 9
    record_player 11 9` },
  // Books, a fire and two good chairs.
  library: { size: 'large', floor: 0, wall: 1, pieces: `
    window_tall 5 0
    window_tall 14 0
    painting 1 0
    painting 18 0
    bookcase_wide 1 1
    bookcase_wide 3 1
    bookcase_wide 15 1
    bookcase_wide 17 1
    fireplace_stone 2 5
    rug_royal_red 2 8
    armchair_rose 1 8
    armchair_rose 5 8
    bookcase_tall_dark 17 5
    bookcase_tall 15 5
    table_walnut 13 9
    book_open 13 9
    candle_gold_holder 14 9
    book_red_stack 15 9
    chair_arched_oak 13 11
    chair_arched_oak 15 11
    lamp_yellow_wood 18 9
    rug_yellow_bordered 9 6
    plant_ivy_clay_bowl 1 12
    plant_tree 18 12
    cushion_purple 6 11
    cushion_teal 7 11` },
  // Old things on display.
  museum: { size: 'medium', floor: 5, wall: 2, pieces: `
    painting 1 0
    painting 2 0
    painting 3 0
    painting 12 0
    painting 13 0
    painting 14 0
    sideboard_walnut 1 2
    desert_urn 1 2
    golden_goblet 2 2
    sideboard_walnut 3 2
    urn_dark 3 2
    desert_jar 4 2
    sideboard_walnut 12 2
    golden_ewer 12 2
    vase_dark_tall 13 2
    rug_desert_red_sun 2 5
    rug_desert_blue_sun 11 5
    nightstand_walnut 3 5
    desert_clay 3 5
    nightstand_walnut 12 5
    golden_pot 12 5
    chest_gold 2 8
    chest_emerald 4 8
    chest_ruby 11 8
    chest_sapphire 13 8
    clock_walnut 14 2
    bench_oak 5 9
    bench_oak 9 9
    candle_red_holder 1 9
    lamp_wood_green 14 9` },
  // Little tables with checked cloths.
  cafe: { size: 'medium', floor: 6, wall: 3, pieces: `
    window_wide 2 0
    window_wide 12 0
    painting 14 0
    wall_clock_red 11 0
    stove_potbelly_lit 1 2
    counter_red_0 2 2
    counter_red_0 3 2
    bread 2 2
    mug_white 3 2
    barrel_cask 14 2
    desk_check_red 2 5
    mug_clay 2 5
    bread 3 5
    desk_check_red 12 5
    cheese 12 5
    mug_white 13 5
    desk_check_red 4 8
    plate_white 4 8
    stool_rose 1 5
    stool_rose 4 5
    stool_rose 11 5
    stool_rose 14 5
    stool_rose 3 9
    stool_rose 6 9
    record_player 14 8
    plant_salvia_clay_bowl 1 9
    plant_forget_me_not_clay 12 9
    vase_small 5 8` },
  bank: { size: 'medium', floor: 10, wall: 2, pieces: `
    window_tall 2 0
    window_tall 13 0
    wall_clock_silver 4 0
    painting 11 0
    chest_gold 1 2
    chest_gold 3 2
    chest_emerald 14 2
    chest_gold 12 2
    writing_desk_walnut 2 5
    golden_goblet 2 5
    book_green_stack 3 5
    writing_desk_walnut 12 5
    laptop 12 5
    golden_pot 13 5
    chair_gold_cushion 2 6
    chair_gold_cushion 12 6
    rug_yellow_bordered 7 5
    sofa_gold_high 2 9
    armchair_gold 11 9
    armchair_gold 13 9
    lamp_yellow_silver 14 7
    plant_big_white 4 7` },
  // Somewhere calm to talk.
  lounge: { size: 'medium', floor: 1, wall: 0, pieces: `
    window_wide 2 0
    window_wide 12 0
    painting 4 0
    wall_clock_purple 11 0
    bookcase 1 2
    clock_oak 14 2
    rug_pink_plain 2 5
    rug_white_plain 11 5
    sofa_rose 2 5
    nightstand_pine 4 5
    mushroom_lamp_red 4 5
    sofa_blue 12 5
    nightstand_pine 11 5
    fern_pot 11 5
    armchair_peach 4 8
    cushion_teal 10 8
    cushion_purple 11 8
    cushion_rose 12 8
    noise_machine 13 8
    plant_big_blue 1 9
    plant_fiddle_clay_bowl 14 9` },
  // Full of leaves.
  greenhouse: { size: 'medium', floor: 5, wall: 2, pieces: `
    window_wide 1 0
    window_wide 3 0
    window_wide 11 0
    window_wide 13 0
    planter_wood 1 2
    planter_wood 3 2
    planter_stone 11 2
    planter_stone 13 2
    planter_grass_wood 2 5
    planter_grass_stone 4 5
    planter_grass_wood 10 5
    planter_grass_stone 12 5
    plant_big_clay 2 8
    plant_big_orange 12 8
    plant_sunflowers_clay_bowl 4 8
    plant_lavender_clay_bowl 5 8
    plant_salvia_clay_bowl 10 8
    plant_forget_me_not_clay 11 8
    barrel_water 14 9
    tub_water 1 9
    plant_tree 14 5
    plant_ivy_clay_bowl 1 4` },
  // Star charts and brass.
  observatory: { size: 'medium', floor: 5, wall: 1, pieces: `
    window_wide 1 0
    window_wide 13 0
    window_tall 4 0
    window_tall 11 0
    dresser_walnut 1 2
    golden_ewer 1 2
    desk_walnut 12 2
    book_open 12 2
    candle_indigo_holder 13 2
    clock_walnut 14 4
    rug_royal_blue_bordered 7 5
    table_walnut 2 6
    flask_blue 2 6
    elixir_cyan 3 6
    book_blue_stack 4 6
    stool_blue 3 8
    armchair_blue_high 12 6
    mushroom_lamp_blue 13 7
    nightstand_walnut 13 7
    lamp_silver_blue 1 9
    chest_sapphire 5 9
    plant_big_blue 13 9` },
  // Problem sets everywhere.
  mathroom: { size: 'medium', floor: 7, wall: 0, pieces: `
    window_plain 2 0
    window_plain 13 0
    wall_clock_white 4 0
    wall_clock_blue 11 0
    bookcase_half_arched 1 2
    desk_check_blue 3 2
    book_open_blank 3 2
    seedling 4 2
    bookcase_arched 14 2
    dresser_double_oak 12 2
    book_blue_stack 12 2
    table_lamp_blue_brass 13 2
    rug_cyan_plain 7 5
    desk_check_blue 2 5
    book_open 2 5
    desk_check_green 5 5
    book_open 5 5
    desk_check_pink 10 5
    book_open 10 5
    desk_check_yellow 13 5
    book_open 13 5
    stool_blue 2 7
    stool_green 5 7
    stool_rose 11 7
    stool_gold 13 7
    plant_snake_white 1 9
    plant_a 14 9
    beanbag_blue 5 9` },
} satisfies Record<string, Theme>;

export type RoomTheme = keyof typeof THEMES;
export const ROOM_THEMES = Object.keys(THEMES) as RoomTheme[];

export function themedRoom(theme: RoomTheme): InteriorLayout {
  const t: Theme = THEMES[theme];
  const placements: FurniturePlacement[] = t.pieces.trim().split('\n').map((line) => {
    const [item, x, y] = line.trim().split(/\s+/);
    return { item, gx: Number(x), gy: Number(y), rotation: 0 };
  });
  // Something smaller standing in for the bookshelf takes the middle of its place.
  const shelf = t.shelf ? { gx: SHELF_X[t.size] + 2, gy: 1, item: t.shelf } : { gx: SHELF_X[t.size], gy: 1 };
  return { floorFrame: t.floor, wallTriple: t.wall, roomSize: t.size, shelf, placements };
}
