// Main — boot, input (mouse + keyboard), the frame loop and screenshot poses.
// Twinlight Atelier: spot every difference between each painting and its twin.
import { LEVELS } from './levels.js';
import { createGame, guess, remaining, setDifficulty, startLevel, tick, useHint } from './state.js';
import { VIEW, draw, inPanel, layoutButtons, panelScenePoint } from './render.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = createGame();
const reticle = { x: 300, y: 300, active: false };
const lens = { x: 300, y: 300, active: false }; // twin magnifier, scene coords
let view = { scale: 1, ox: 0, oy: 0 };
let lastFrame = performance.now();
const shot = new URLSearchParams(location.search).get('shot');

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  view.scale = Math.min(canvas.width / VIEW.w, canvas.height / VIEW.h);
  view.ox = (canvas.width - VIEW.w * view.scale) / 2;
  view.oy = (canvas.height - VIEW.h * view.scale) / 2;
}
addEventListener('resize', resize);
resize();

function announce() {
  const lv = LEVELS[game.levelIndex];
  status.textContent = game.screen === 'playing'
    ? `${lv.name}: found ${game.found.size} of ${lv.diffs.length}, ${remaining(game)} remaining, ${Math.ceil(game.timeLeft)} seconds left, score ${game.score}.`
    : `Twinlight Atelier: ${game.screen}. Score ${game.score}.`;
}

function act(id, now) {
  if (id === 'start' || id === 'again') { game.score = 0; game.stars = []; game.totalFound = 0; startLevel(game, 0, now); }
  else if (id.startsWith('level:')) { game.score = 0; game.stars = []; startLevel(game, Number(id.slice(6)), now); }
  else if (id === 'next') startLevel(game, game.levelIndex + 1, now);
  else if (id === 'replay' || id === 'retry' || id === 'restart') startLevel(game, game.levelIndex, now);
  else if (id.startsWith('difficulty:')) { setDifficulty(game, id.slice(11)); }
  else if (id === 'lens') game.lensOn = !game.lensOn;
  else if (id === 'gallery') game.screen = 'title';
  else if (id === 'hint') useHint(game, now);
  else if (id === 'pause') game.screen = game.screen === 'paused' ? 'playing' : 'paused';
  else if (id === 'resume') game.screen = 'playing';
  announce();
}

function toView(event) {
  const rect = canvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) * (canvas.width / rect.width);
  const py = (event.clientY - rect.top) * (canvas.height / rect.height);
  return { x: (px - view.ox) / view.scale, y: (py - view.oy) / view.scale };
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = toView(event);
  const panel = inPanel(x, y);
  if (panel >= 0 && game.screen === 'playing') {
    const point = panelScenePoint(panel, x, y);
    lens.x = point.x; lens.y = point.y; lens.active = true;
    reticle.x = point.x; reticle.y = point.y;
  } else lens.active = false;
});
canvas.addEventListener('pointerleave', () => { lens.active = false; });

canvas.addEventListener('pointerdown', (event) => {
  const now = performance.now();
  const { x, y } = toView(event);
  const button = layoutButtons(game).find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  if (button && game.screen !== 'title') { act(button.id, now); return; }
  if (button && game.screen === 'title') { act(button.id, now); return; }
  const panel = inPanel(x, y);
  if (panel >= 0 && game.screen === 'playing') {
    const point = panelScenePoint(panel, x, y);
    reticle.x = point.x; reticle.y = point.y;
    guess(game, point.x, point.y, panel, now);
    announce();
  }
});

addEventListener('keydown', (event) => {
  const now = performance.now();
  const step = event.shiftKey ? 54 : 20;
  const key = event.key.toLowerCase();
  if (key.startsWith('arrow')) {
    reticle.active = true;
    if (key === 'arrowleft') reticle.x = Math.max(0, reticle.x - step);
    if (key === 'arrowright') reticle.x = Math.min(600, reticle.x + step);
    if (key === 'arrowup') reticle.y = Math.max(0, reticle.y - step);
    if (key === 'arrowdown') reticle.y = Math.min(600, reticle.y + step);
    lens.x = reticle.x; lens.y = reticle.y; lens.active = true;
    event.preventDefault();
  } else if ((key === 'enter' || key === ' ') && game.screen === 'playing') {
    guess(game, reticle.x, reticle.y, 0, now); announce(); event.preventDefault();
  } else if (key === 'h') { useHint(game, now); announce(); }
  else if (key === 'p' || key === 'escape') act('pause', now);
  else if (key === 'r' && game.screen !== 'title') act('restart', now);
  else if (key === 'enter' && game.screen === 'title') act('start', now);
  else if (key === 'enter' && game.screen === 'levelComplete') act('next', now);
  else if (key === 'enter' && game.screen === 'timeUp') act('retry', now);
});

// Screenshot poses (?shot=cover|play|hint|end): real game states, frozen
// mid-hunt so the maker can photograph the game exactly as it plays.
function poseForScreenshot(name) {
  const now = performance.now();
  const foundUpTo = (count) => LEVELS[game.levelIndex].diffs.slice(0, count).forEach((d) => game.found.add(d.id));
  const showLens = (x, y) => { lens.x = x; lens.y = y; lens.active = true; game.lensOn = true; };
  if (name === 'cover') {
    // Coral Reef mid-hunt, twin lens enlarged on the turtle difference
    startLevel(game, 6, now); foundUpTo(4);
    game.score = 3120; game.streak = 4; game.bestStreak = 4; game.timeLeft = 118; game.mistakes = 1;
    game.message = 'The lead fish changed colour  +364'; game.messageUntil = now + 60000;
    game.lastFind = { id: 'leader', at: now - 900 };
    showLens(308, 486); // lens on the pearl clam
  } else if (name === 'play') {
    startLevel(game, 2, now); foundUpTo(3);
    game.score = 1840; game.streak = 3; game.timeLeft = 71; game.mistakes = 1;
    game.message = 'The banner sign changed  +299'; game.messageUntil = now + 60000;
    showLens(452, 286);
  } else if (name === 'hint') {
    // Desert Caravan with a pulsing hint ring and the lens on the camel
    startLevel(game, 7, now); foundUpTo(5);
    game.score = 4260; game.streak = 2; game.timeLeft = 104; game.hintsLeft = 2;
    game.hintId = LEVELS[7].diffs[7].id; game.hintUntil = now + 60000;
    game.message = 'Hint: look where the ring pulses  (−150)'; game.messageUntil = now + 60000;
    showLens(478, 238); // lens on the tent flag
  } else if (name === 'end') {
    startLevel(game, 7, now); foundUpTo(12);
    game.score = 14840; game.levelScore = 3210; game.bestStreak = 9; game.totalMistakes = 6;
    game.stars = [3, 3, 2, 3, 3, 2, 3, 3]; game.timeLeft = 52; game.screen = 'victory';
  } else if (name === 'bakery') {
    startLevel(game, 1, now); foundUpTo(2);
    game.score = 1120; game.streak = 2; game.timeLeft = 64;
    game.message = 'The clock tells another time  +253'; game.messageUntil = now + 60000;
    showLens(468, 430);
  } else if (name === 'alpine') {
    startLevel(game, 3, now); foundUpTo(3);
    game.score = 2380; game.streak = 3; game.timeLeft = 82;
    game.message = 'The icicles melted  +299'; game.messageUntil = now + 60000;
  } else if (name === 'title') {
    game.screen = 'title';
  }
  announce();
}
if (shot) poseForScreenshot(shot);

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!shot) tick(game, dt, now);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#171126'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(view.scale, 0, 0, view.scale, view.ox, view.oy);
  draw(ctx, game, now, reticle.active ? reticle : null, lens.active ? lens : null);
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);
