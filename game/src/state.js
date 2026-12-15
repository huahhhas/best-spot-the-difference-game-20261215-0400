// state.js — one game in progress: level, finds, timer, combo, hints, tour.
import { LEVELS, MODES } from './levels.js';
import { sfx } from './audio.js';

export const W = 1280, H = 800;
export const PANEL = { y: 116, w: 604, h: 568, leftX: 22, rightX: 654, sceneDy: 26 };
export const SCENE = { w: 600, h: 540 };

export const game = {
  screen: 'title',          // title | play | pause | complete | over | victory
  mode: 'classic',
  level: 0,
  found: new Set(),
  score: 0,
  tourScore: 0,
  streak: 0,
  bestStreak: 0,
  hintsLeft: 3,
  timeLeft: 0,
  timeTotal: 1,
  caption: '',
  captionUntil: 0,
  hintId: null,
  hintUntil: 0,
  missMarks: [],            // {panel,x,y,until}
  popMarks: [],             // {id,at}
  stars: LEVELS.map(() => 0),
  lens: false,
  pointer: null,            // {x,y} in canvas coords
  reticle: { x: 300, y: 270, panel: 0 },
  useReticle: false,
  shakeUntil: 0,
  lastTickSec: -1,
  frozen: false,            // screenshot staging: timer held still
};

export function levelDef() { return LEVELS[game.level]; }
export function remaining() { return levelDef().diffs.length - game.found.size; }
export function comboMul() { return 1 + Math.min(game.streak, 8) * 0.1; }

export function startLevel(idx, keepTour = true) {
  game.level = idx;
  game.found = new Set();
  game.streak = 0;
  game.hintId = null;
  game.missMarks = [];
  game.popMarks = [];
  const mode = MODES[game.mode];
  game.hintsLeft = mode.hints;
  game.timeTotal = Math.round(levelDef().time * mode.timeMul);
  game.timeLeft = game.timeTotal;
  game.lastTickSec = -1;
  if (!keepTour) { game.tourScore = 0; game.stars = LEVELS.map(() => 0); }
  game.score = game.tourScore;
  game.screen = 'play';
  say(`${levelDef().name} — find ${levelDef().diffs.length} differences`, 2600);
}

export function say(text, ms = 2400) {
  game.caption = text;
  game.captionUntil = performance.now() + ms;
}

export function tryMark(panel, sx, sy) {
  if (game.screen !== 'play') return;
  const now = performance.now();
  const hit = levelDef().diffs.find((df) => {
    if (game.found.has(df.id)) return false;
    const near = (x, y) => Math.hypot(sx - x, sy - y) <= df.r;
    return near(df.x, df.y) || (df.alt && near(df.alt[0], df.alt[1]));
  });
  if (hit) {
    game.found.add(hit.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const pts = Math.round(120 * comboMul() * MODES[game.mode].scoreMul);
    game.score += pts;
    game.popMarks.push({ id: hit.id, at: now });
    if (game.hintId === hit.id) game.hintId = null;
    say(`${hit.label}  +${pts}`, 2600);
    sfx.find(game.streak);
    if (game.found.size === levelDef().diffs.length) finishLevel();
  } else {
    game.streak = 0;
    const cost = MODES[game.mode].wrongSecs;
    game.timeLeft = Math.max(0, game.timeLeft - cost);
    game.score = Math.max(game.tourScore, game.score - 40);
    game.missMarks.push({ panel, x: sx, y: sy, until: now + 900 });
    game.shakeUntil = now + 260;
    say(`Not a difference — minus ${cost} seconds`, 1600);
    sfx.miss();
    if (game.timeLeft <= 0) gameOver();
  }
}

export function useHint() {
  if (game.screen !== 'play' || game.hintsLeft <= 0) return;
  const left = levelDef().diffs.filter((df) => !game.found.has(df.id));
  if (!left.length) return;
  game.hintsLeft -= 1;
  game.hintId = left[Math.floor(Math.random() * left.length)].id;
  game.hintUntil = performance.now() + 3200;
  game.score = Math.max(game.tourScore, game.score - 120);
  say('The dashed ring is hiding something…', 2000);
  sfx.hint();
}

function finishLevel() {
  const bonus = Math.round(game.timeLeft * 8 * MODES[game.mode].scoreMul);
  game.score += bonus;
  const frac = game.timeLeft / game.timeTotal;
  const stars = frac > 0.42 ? 3 : frac > 0.18 ? 2 : 1;
  game.stars[game.level] = Math.max(game.stars[game.level], stars);
  game.tourScore = game.score;
  say(`Painting complete! Time bonus +${bonus}`, 4000);
  sfx.win();
  game.screen = game.level === LEVELS.length - 1 && game.stars.every((s) => s > 0) ? 'victory' : 'complete';
}

function gameOver() {
  game.screen = 'over';
  say('The gallery lights dim…', 3000);
  sfx.lose();
}

export function tick(dt) {
  if (game.screen !== 'play' || game.frozen) return;
  game.timeLeft -= dt;
  const sec = Math.ceil(game.timeLeft);
  if (sec <= 10 && sec > 0 && sec !== game.lastTickSec) { game.lastTickSec = sec; sfx.tick(); }
  if (game.timeLeft <= 0) { game.timeLeft = 0; gameOver(); }
}
