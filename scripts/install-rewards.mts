import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HAIR_LAYER, SKINS } from '../lib/rewards.ts';
import { decodePng, encodePng } from './png.mts';
import { HATS, wizardHat } from './wizardHats.mts';

// Installs the hero's costumes: stacks of layers from the Kenmi player kit (the pack scripts/install-assets.sh
// uses too), with the wizards' hats drawn from its Farmer hat. They go in public/assets, which is gitignored.
// `npm run dev` and `npm run build` run this with --auto: it does nothing once they're in, and never stops the
// game from starting. Run it by hand after changing the costumes in lib/rewards.ts.

const auto = process.argv.includes('--auto');
const project = fileURLToPath(new URL('..', import.meta.url));
const dest = join(project, 'public', 'assets', 'outfits');

const isPack = (dir: string) => existsSync(join(dir, 'Player', 'Player_Base'));
const SKIP = /^(\.|node_modules$|AppData$|Library$|Windows$|Program Files|\$)/i;
const list = (dir: string) => {
  try {
    return readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
};

// The "Cute_Fantasy" folder somewhere under here, a few folders down at most.
function packIn(root: string, depth: number): string | null {
  if (isPack(root)) return root;
  if (depth === 0) return null;
  const folders = list(root).filter((e) => e.isDirectory() && !SKIP.test(e.name));
  // Anything that sounds like it first, so the right place is usually the first one looked in.
  const likely = (name: string) => Number(/kenmi|cute.?fantasy/i.test(name));
  for (const f of folders.sort((a, b) => likely(b.name) - likely(a.name))) {
    const found = packIn(join(root, f.name), depth - 1);
    if (found) return found;
  }
  return null;
}

// Where people keep a downloaded pack, unzipped or not.
function places(): string[] {
  const home = homedir();
  const names = ['Downloads', 'Desktop', 'Documents'];
  return [join(home, 'kenmi-art'), project, ...names.map((n) => join(home, n)), ...names.map((n) => join(home, 'OneDrive', n)), dirname(project), home];
}

function findPack(): { pack: string; done: () => void } | null {
  const keep = () => undefined;
  if (process.env.KENMI) {
    const pack = packIn(process.env.KENMI, 2);
    return pack ? { pack, done: keep } : null;
  }
  for (const place of places()) {
    const pack = packIn(place, place === homedir() ? 2 : 3);
    if (pack) return { pack, done: keep };
  }
  // Still zipped: taken out into a temporary folder just long enough to copy from. (tar opens zips on Windows
  // and macOS, unzip does elsewhere.)
  for (const place of places()) {
    for (const f of list(place).filter((e) => e.isFile() && /kenmi|cute.?fantasy/i.test(e.name) && /\.zip$/i.test(e.name))) {
      const out = mkdtempSync(join(tmpdir(), 'notekeep-'));
      const done = () => rmSync(out, { recursive: true, force: true });
      const zip = join(place, f.name);
      for (const [tool, args] of [['tar', ['-xf', zip, '-C', out]], ['unzip', ['-q', zip, '-d', out]]] as const) {
        try {
          execFileSync(tool, args, { stdio: 'ignore' });
          break;
        } catch {
          // Not there, or not one it can open: the next.
        }
      }
      const pack = packIn(out, 3);
      if (pack) return { pack, done };
      done();
    }
  }
  return null;
}

const installed = () => SKINS.every((s) => s.layers.every((l, i) => l === HAIR_LAYER || existsSync(join(dest, s.id, `${i}.png`))));

function install(pack: string) {
  const player = join(pack, 'Player');
  rmSync(dest, { recursive: true, force: true });
  let hat: ReturnType<typeof decodePng> | null = null;
  const missing = new Set<string>();
  for (const outfit of SKINS) {
    mkdirSync(join(dest, outfit.id), { recursive: true });
    outfit.layers.forEach((layer, i) => {
      if (layer === HAIR_LAYER) return;
      const to = join(dest, outfit.id, `${i}.png`);
      try {
        if (layer.startsWith('@gen/')) {
          hat ??= decodePng(readFileSync(join(player, 'Accessories', 'Farmer_Hat_1.png')));
          writeFileSync(to, encodePng(wizardHat(hat, HATS[layer.slice(layer.lastIndexOf('-') + 1)])));
        } else copyFileSync(join(player, layer), to);
      } catch {
        missing.add(layer);
      }
    });
  }
  console.log(`Costumes installed from ${pack}.`);
  if (missing.size) console.log(`Not in that pack, so the costumes using them show your own clothes: ${[...missing].join(', ')}`);
}

function main() {
  if (auto && installed()) return;
  const found = findPack();
  if (!found) {
    const message = "No costumes yet: couldn't find the Cute Fantasy pack. Put it (or its zip) in Downloads, or set KENMI to its folder.";
    if (!auto) throw new Error(message);
    return console.log(message);
  }
  try {
    install(found.pack);
  } finally {
    found.done();
  }
}

if (auto) {
  try {
    main();
  } catch (e) {
    console.log(`Costumes weren't installed: ${e instanceof Error ? e.message : e}`);
  }
} else main();
