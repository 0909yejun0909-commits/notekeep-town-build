#!/usr/bin/env python3
"""Draws public/art/pets/<id>.png: the hero's pets, each two 16x16 frames of a walk, facing right, and the
developer's dragon, eight 44x30 frames of flying.

Our own art, so unlike the licensed packs under public/assets it is committed. Run from the repo
root: python3 scripts/draw-pets.py
"""
import math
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


# The developer's limited edition: a Chinese dragon, red and gold, with antlers, a mane, whiskers and a pearl.
DRAGON = (44, 30)
DRAGON_FRAMES = 8
DRAGON_COLORS = {k: rgb(v) for k, v in dict(
    o='#3a0f1c', r='#d8333f', d='#a11f33', l='#f2664f', g='#f2b632', G='#c27a1e', y='#ffe48a', w='#ffffff', m='#ff9a2e', M='#e0641f', e='#1b0d14').items()}
DRAGON_HEAD = [
    '..g.g...g.g......',
    '..ggg...ggg......',
    '.m.gg.m..gg......',
    'mmm.gGoomgGo.....',
    '.mMmoGlllGlloo...',
    'mmmmorrgggrrrGoo.',
    '.mMmorgrrrrrrGgo.',
    'mmmMorreewrrrrrro',
    '.mmmorreeerrrrero',
    'mmMmorreeellrrrro',
    '.mmMolrrrroooooo.',
    'mmMMolllrowyywo..',
    '.mmMMoyyyyyyyo...',
    '..mmMMooooogyo...',
    '...m.m..gygyy....',
    '.........gyg.....',
]


def dragon(step):
    w, h = DRAGON
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    px = img.load()
    c = DRAGON_COLORS
    turn = 2 * math.pi * step / DRAGON_FRAMES

    def dot(x, y, k):
        x, y = round(x), round(y)
        if 0 <= x < w and 0 <= y < h:
            px[x, y] = c[k]

    def disc(x, y, r, k):
        for j in range(-4, 5):
            for i in range(-4, 5):
                if i * i + j * j <= r * r + 0.3:
                    dot(x + i, y + j, k)

    # The body is a wave running back from the head to the tail.
    hy = 14 + math.sin(turn) * 1.5
    path = []
    for i in range(60):
        t = i / 59
        x = 24 - t * 21.5
        y = hy + 3 + math.sin(turn - t * 7.2) * 5.2 * min(1, t * 2.4) * (1 - t * 0.25)
        path.append((x, y, 3.0 - 2.0 * t ** 1.6))
    # Legs under it, paddling.
    for at, lag in ((16, 0), (38, 2)):
        x, y, r = path[at]
        kick = math.sin(turn * 2 + lag)
        for k in range(4):
            dot(x - k * 0.5 * kick, y + r + k, 'o')
            dot(x + 1 - k * 0.5 * kick, y + r + k, 'r' if k < 3 else 'g')
            dot(x + 2 - k * 0.5 * kick, y + r + k, 'o')
        dot(x + 2 - 2 * kick, y + r + 4, 'g')
        dot(x - 2 * kick, y + r + 4, 'g')
    for x, y, r in path:
        disc(x, y, r + 1, 'o')
    # A crest of flame along its back.
    for i in range(6, 54, 5):
        x, y, r = path[i]
        dot(x, y - r - 1, 'm')
        dot(x - 1, y - r - 2, 'g')
        dot(x - 1, y - r - 1, 'M')
    for i, (x, y, r) in reversed(list(enumerate(path))):
        disc(x, y, r, 'd' if i % 6 == 0 else 'r')
    for i, (x, y, r) in enumerate(path):
        if r > 1.4:
            dot(x, y + r, 'y' if i % 4 < 2 else 'g')
            dot(x, y - r + 1, 'l')
    # The tail ends in a flame.
    x, y, _ = path[-1]
    for i, j, k in ((0, 0, 'g'), (-1, -1, 'm'), (-1, 0, 'g'), (-1, 1, 'm'), (-2, -2, 'M'), (-2, 1, 'M'), (-2, 0, 'y'), (0, -1, 'm'), (0, 1, 'm')):
        dot(x + i, y + j, k)
    ox, oy = 18, round(hy) - 9
    put2(px, DRAGON_HEAD, c, ox, oy, w, h)
    # Whiskers, streaming back under the chin and out in front.
    for k in range(7):
        dot(ox + 15 + min(k, 2) - max(0, k - 4), oy + 9 + k + math.sin(turn + k * 0.7) * 0.6, 'g' if k < 5 else 'y')
    # The pearl it's always after, in a little flame.
    bx, by = 39, hy - 4 + math.sin(turn + 1) * 1.5
    for i, j in ((-2, -3), (0, -4), (2, -3), (3, -1)):
        dot(bx + i + (step % 2) * 0.6, by + j, 'm')
    for j, half in ((-2, 1), (-1, 2), (0, 2), (1, 2), (2, 1)):
        for i in range(-half, half + 1):
            dot(bx + i, round(by) + j, 'G' if j == 2 or i == half else 'y')
    dot(bx - 1, round(by) - 1, 'w')
    dot(bx, round(by) - 1, 'w')
    dot(bx - 1, round(by), 'w')
    return img


def put2(px, rows, colors, dx, dy, w, h):
    for y, row in enumerate(rows):
        for x, c in enumerate(row):
            if c in colors and 0 <= x + dx < w and 0 <= y + dy < h:
                px[x + dx, y + dy] = colors[c]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (kind, colors) in PETS.items():
        palette = {'o': rgb(O), **{k: rgb(v) for k, v in colors.items()}}
        sheet = Image.new('RGBA', (32, 16), (0, 0, 0, 0))
        for step in (0, 1):
            sheet.paste(frame(name, kind, palette, step), (16 * step, 0))
        sheet.save(OUT / f'{name}.png')
    sheet = Image.new('RGBA', (DRAGON[0] * DRAGON_FRAMES, DRAGON[1]), (0, 0, 0, 0))
    for step in range(DRAGON_FRAMES):
        sheet.paste(dragon(step), (DRAGON[0] * step, 0))
    sheet.save(OUT / 'dragon.png')
    print(f'drew {len(PETS) + 1} pets into {OUT}')


if __name__ == '__main__':
    main()
