// The Twin Gallery — spot-the-difference hand-in (Node 22, standard library only).
// Six paired paintings, fifty-six differences, a twin magnifier lens, three
// difficulty modes and a combo meter; all art is drawn in code on canvas.
// Copies game/ and screenshots/ beside this file to /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes dossier.json with
// buildDossier from the kit's vendored library, unchanged.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
const shots = existsSync(join(here, 'screenshots'))
  ? ['1-cover.jpg', '2-harbor.jpg', '3-reef.jpg', '4-desert.jpg'].filter((name) =>
      existsSync(join(out, 'screenshots', name)),
    )
  : [];
if (shots.length < 3) throw new Error(`expected at least 3 screenshots, found ${shots.length}`);
console.log(
  `The Twin Gallery: game, ${shots.length} screenshots and dossier.json ` +
    `(${Buffer.byteLength(dossier)} bytes) written to ${out}`,
);
