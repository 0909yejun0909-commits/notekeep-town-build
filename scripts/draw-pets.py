#!/usr/bin/env python3
"""Draws public/art/pets/<id>.png: the hero's pets, each two 16x16 frames of a walk, facing right.

Our own art, so unlike the licensed packs under public/assets it is committed. Run from the repo
root: python3 scripts/draw-pets.py
"""
from pathlib import Path
from PIL import Image

OUT = Path('public/art/pets')
O = '#2b1b24'

# a coat, b its shade, l its light side, s markings, e eyes, n nose, w white, p inner ear
BODY = [
    '................', '................', '................', '................', '................', '................', '................', '................',
    '................',
    '...oooooo.......',
    '..oaaaaaao......',
    '..oaaaaaaao.....',
    '..obaaaaabo.....',
]
LEGS = [
    ['..oboooobo......', '..obo..obo......', '..ooo..ooo......'],
    ['..obbooobbo.....', '.obo.ooo.obo....', '.oo.......oo....'],
]
HEADS = {
    'cat': [
        '................', '................', '................',
        '.......o....o...',
        '......oao..oao..',
        '......opaooapo..',
        '......oaaaaaaao.',
        '......oaaeaaeao.',
        '......oaaeaaeao.',
        '......olaannalo.',
        '.......ollllo...',
        '........oooo....',
    ],
    'dog': [
        '................', '................', '................',
        '................',
        '.......oooooo...',
        '.....ooaaaaaaoo.',
        '.....osaaaaaaso.',
        '.....osaeaaeaso.',
        '.....osaeaaeaso.',
        '......oollnnlo..',
        '.......olllllo..',
        '........ooooo...',
    ],
    'pup': [
        '................', '................', '................',
        '................',
        '......oo...oo...',
        '.....ossooosso..',
        '.....osaaaaaso..',
        '......oaeaaeao..',
        '......oaeaaeao..',
        '......ollnnllo..',
        '.......ollllo...',
        '........oooo....',
    ],
    'lion': [
        '................', '................',
        '.......ssssss...',
        '.....sssssssss..',
        '.....soasssaos..',
        '.....ssaaaaass..',
        '.....saaaaaaas..',
        '.....saeaaeaas..',
        '.....saeaaeaas..',
        '.....sslnnllss..',
        '......ssllllss..',
        '........ssss....',
    ],
    'racoon': [
        '................', '................', '................',
        '......oo...oo...',
        '.....obwo.owbo..',
        '.....oaaoooaao..',
        '.....oaaaaaaao..',
        '.....osswaawsso.',
        '.....oseesseeso.',
        '......owwnnwwo..',
        '.......owwwwo...',
        '........oooo....',
    ],
}
TAILS = {
    'cat': {4: '.oo', 5: 'oao', 6: 'oao', 7: 'oao', 8: '.oao', 9: '.oaa', 10: '..oa'},
    'dog': {6: 'oo', 7: 'oao', 8: '.oao', 9: '..oa', 10: '..oa'},
    'pup': {7: 'oo', 8: 'oao', 9: '.oaa', 10: '..oa'},
    'lion': {5: '.ss', 6: 'sss', 7: '.ss', 8: '.oa', 9: '..oa', 10: '..oa'},
    'racoon': {5: '.ooo', 6: 'oaao', 7: 'osso', 8: 'oaao', 9: '.ossa', 10: '..oaa'},
}
FROG = [
    [
        *['................'] * 6,
        '.......oo..oo...',
        '......owwoowwo..',
        '......oweooweo..',
        '....oooaaaaaaao.',
        '...oaaaaaaaaaao.',
        '..oaasaaaooooo..',
        '..oaaaasalllo...',
        '..obaaaallllo...',
        '.oabbooaoooao...',
        '.oooo.ooo.oooo..',
    ],
    [
        *['................'] * 4,
        '.......oo..oo...',
        '......owwoowwo..',
        '......oweooweo..',
        '....oooaaaaaaao.',
        '...oaaaaaaaaaao.',
        '..oaasaaaooooo..',
        '..oaaaasalllo...',
        '.oabaaaallllo...',
        '.oaoooaaoooao...',
        'oao..oao..oao...',
        'oo...oo....oo...',
        '................',
    ],
]

PETS = {
    'cat': ('cat', dict(a='#e39a4b', b='#c87a35', l='#fbe3bd', s='#b5652b', e=O, n='#d9737a', p='#f0b0a0')),
    'cat-black': ('cat', dict(a='#4a4560', b='#37324a', l='#6a6484', s='#37324a', e='#ffe066', n='#d9737a', p='#8a6a80')),
    'cat-cyclop': ('cat', dict(a='#8e7cc3', b='#6f5fa5', l='#cabdf0', s='#5d4e90', e='#8e7cc3', n='#e59ab5', p='#e0a9c8')),
    'dog': ('dog', dict(a='#d9a066', b='#b98049', l='#fbead0', s='#8f563b', e=O, n=O)),
    'dog2': ('pup', dict(a='#f4ece0', b='#cfc3b6', l='#ffffff', s='#6d5a52', e=O, n=O)),
    'frog': ('frog', dict(a='#6abe4a', b='#4b9a38', l='#dff0a8', s='#3f8a34', e=O, w='#ffffff')),
    'lion-cub': ('lion', dict(a='#f2c14e', b='#d9a036', l='#fdeec2', s='#b5632b', e=O, n='#7a4030')),
    'racoon': ('racoon', dict(a='#9a97a8', b='#77748a', l='#d8d5e0', s='#3b3648', e='#ffffff', n=O, w='#f1eef5')),
}


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)


def put(px, rows, colors, dx=0, dy=0):
    for y, row in enumerate(rows):
        for x, c in enumerate(row):
            if c in colors and 0 <= x + dx < 16 and 0 <= y + dy < 16:
                px[x + dx, y + dy] = colors[c]


def frame(name, kind, colors, step):
    img = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    px = img.load()
    if kind == 'frog':
        put(px, FROG[step], colors)
        return img
    tail = [TAILS[kind].get(y, '') for y in range(16)]
    put(px, BODY, colors, dy=0)
    put(px, LEGS[step], colors, dy=13)
    put(px, tail, colors, dx=0 if not step else 0, dy=0)
    # The head bobs as it walks.
    put(px, HEADS[kind], colors, dy=1 - step)
    if name == 'cat':
        for x in (4, 6):  # stripes
            px[x, 10] = px[x, 11] = colors['s']
    if name == 'cat-cyclop':
        y = 8 - step
        for dx in range(3):
            for dy in range(3):
                px[9 + dx, y + dy - 1] = rgb('#ffffff')
        px[10, y] = px[11, y] = px[10, y + 1] = px[11, y + 1] = rgb(O)
    return img


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (kind, colors) in PETS.items():
        palette = {'o': rgb(O), **{k: rgb(v) for k, v in colors.items()}}
        sheet = Image.new('RGBA', (32, 16), (0, 0, 0, 0))
        for step in (0, 1):
            sheet.paste(frame(name, kind, palette, step), (16 * step, 0))
        sheet.save(OUT / f'{name}.png')
    print(f'drew {len(PETS)} pets into {OUT}')


if __name__ == '__main__':
    main()
