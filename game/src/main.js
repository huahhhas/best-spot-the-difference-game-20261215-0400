// main.js — input (mouse, keyboard reticle, buttons), the loop, shot staging.
import { LEVELS } from './levels.js';
import { game, startLevel, tryMark, useHint, tick, remaining, say, W, H } from './state.js';
import { render, pointerScene, BUTTONS } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
fitCanvas();
window.addEventListener('resize', fitCanvas);

function announce() {
  status.textContent = game.screen === 'play'
    ? `${LEVELS[game.level].name}: ${game.found.size} found, ${remaining()} still hiding, ${Math.ceil(game.timeLeft)} seconds left.`
    : `The Twin Gallery, ${game.screen} screen.`;
}

function toCanvas(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}

canvas.addEventListener('pointermove', (e) => {
  game.pointer = toCanvas(e);
  game.useReticle = false;
});
canvas.addEventListener('pointerdown', (e) => {
  const p = toCanvas(e);
  game.pointer = p;
  if (game.screen === 'title') {
    ['relaxed', 'classic', 'expert'].forEach((m, i) => {
      const x = 400 + i * 172;
      if (p.x >= x && p.x <= x + 156 && p.y >= 386 && p.y <= 442) { game.mode = m; sfx.click(); }
    });
    if (p.x >= 500 && p.x <= 780 && p.y >= 506 && p.y <= 574) { startLevel(0, false); announce(); }
    return;
  }
  if (game.screen === 'pause') { game.screen = 'play'; return; }
  if (game.screen === 'complete' || game.screen === 'victory') { advance(); return; }
  if (game.screen === 'over') { startLevel(game.level); return; }
  // bottom buttons
  for (const b of BUTTONS) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= 702 && p.y <= 764) { press(b.id); return; }
  }
  // level chips
  for (let i = 0; i < LEVELS.length; i++) {
    if (Math.hypot(p.x - (40 + i * 40), p.y - 92) <= 16) { startLevel(i); announce(); return; }
  }
  const spot = pointerScene();
  if (spot) { tryMark(spot.panel, spot.x, spot.y); announce(); }
});

function press(id) {
  if (id === 'pause' && game.screen === 'play') game.screen = 'pause';
  else if (id === 'restart') startLevel(game.level);
  else if (id === 'lens') { game.lens = !game.lens; say(game.lens ? 'Twin lens on — sweep either painting' : 'Twin lens off', 1500); }
  else if (id === 'hint') useHint();
  sfx.click();
  announce();
}

function advance() {
  if (game.screen === 'victory' || game.level >= LEVELS.length - 1) startLevel(0, false);
  else startLevel(game.level + 1);
  announce();
}

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k.startsWith('arrow')) {
    e.preventDefault();
    game.useReticle = true;
    const step = e.shiftKey ? 6 : 18;
    if (k === 'arrowleft') game.reticle.x = Math.max(8, game.reticle.x - step);
    if (k === 'arrowright') game.reticle.x = Math.min(592, game.reticle.x + step);
    if (k === 'arrowup') game.reticle.y = Math.max(8, game.reticle.y - step);
    if (k === 'arrowdown') game.reticle.y = Math.min(532, game.reticle.y + step);
    return;
  }
  if (k === 'enter' || k === ' ') {
    e.preventDefault();
    if (game.screen === 'title') { startLevel(0, false); }
    else if (game.screen === 'complete' || game.screen === 'victory') advance();
    else if (game.screen === 'over') startLevel(game.level);
    else if (game.screen === 'pause') game.screen = 'play';
    else if (game.useReticle) tryMark(game.reticle.panel, game.reticle.x, game.reticle.y);
    announce();
    return;
  }
  if (k >= '1' && k <= '6') { startLevel(Number(k) - 1, game.screen !== 'title'); announce(); return; }
  if (k === 'h') useHint();
  else if (k === 'l') press('lens');
  else if (k === 'p') { if (game.screen === 'play') game.screen = 'pause'; else if (game.screen === 'pause') game.screen = 'play'; }
  else if (k === 'r') startLevel(game.level);
  else if (k === 's') { setMuted(!isMuted()); say(isMuted() ? 'Sound off' : 'Sound on', 1200); }
  else if (k === 'escape') game.screen = 'title';
  announce();
});

// Screenshot staging: ?shot=cover|play|hint|end freezes a composed moment of
// real gameplay (found markers, counter, caption) for the entry dossier.
function stageShot(name) {
  game.frozen = true;
  const setup = (level, foundIds, timeLeft, score, streak, caption) => {
    game.mode = 'classic';
    startLevel(level, false);
    game.found = new Set(foundIds);
    game.timeLeft = timeLeft;
    game.score = score;
    game.streak = streak;
    game.bestStreak = streak;
    game.caption = caption;
    game.captionUntil = performance.now() + 60000;
    game.screen = 'play';
  };
  if (name === 'cover') {
    setup(1, ['lantern', 'fruit', 'moon', 'balloon'], 86, 2140, 4, 'The grand lantern turned teal  +168');
  } else if (name === 'play') {
    setup(0, ['lighthouse', 'sail'], 74, 860, 2, 'The big sail turned violet  +132');
  } else if (name === 'hint') {
    setup(4, ['turtle', 'jelly', 'hero-fish', 'coral'], 118, 3120, 4, 'The dashed ring is hiding something…');
    game.hintsLeft = 2;
    game.hintId = 'starfish';
    game.hintUntil = performance.now() + 60000;
    game.lens = true;
    game.pointer = { x: 654 + 2 + 498, y: 116 + 26 + 258 };
  } else if (name === 'alpine') {
    setup(2, ['scarf', 'window', 'sled'], 92, 1540, 3, 'The snowman scarf turned violet  +156');
  } else if (name === 'glass') {
    setup(3, ['parrot-wing', 'tulips', 'pot'], 101, 1680, 3, 'The parrot wing turned teal  +156');
  } else if (name === 'end') {
    setup(5, LEVELS[5].diffs.map((d) => d.id), 63, 9860, 10, 'Painting complete! Time bonus +504');
    game.stars = [3, 3, 2, 3, 2, 3];
  }
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
announce();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  tick(dt);
  render(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
