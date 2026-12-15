// Render — the atelier frame: HUD, the two framed paintings, the twin
// magnifier lens, markers, hint pulse, combo meter and every overlay.
import { circle, ellipse, glow, gradient, line, makeRng, rect, roundRect, star, text } from './brush.js';
import { LEVELS, SCENE, TOTAL_DIFFS } from './levels.js';
import { DIFFICULTIES, comboMultiplier, difficulty, level, rankTitle, remaining } from './state.js';
import { paintAlpine, paintHarbor, paintMarket } from './scenes-outdoor.js';
import { paintBakery, paintGlasshouse, paintLibrary } from './scenes-indoor.js';
import { paintDesert, paintReef } from './scenes-extra.js';
import { finishPainting } from './scenes-detail.js';

export const VIEW = { w: 1280, h: 840 };
export const PANELS = [
  { x: 34, y: 142, size: 584, label: 'ORIGINAL' },
  { x: 662, y: 142, size: 584, label: 'THE TWIN' },
];
const PAINTERS = {
  harbor: paintHarbor, bakery: paintBakery, market: paintMarket,
  alpine: paintAlpine, glasshouse: paintGlasshouse, library: paintLibrary,
  reef: paintReef, desert: paintDesert,
};

export function panelScenePoint(panel, px, py) {
  const p = PANELS[panel];
  return { x: ((px - p.x) / p.size) * SCENE, y: ((py - p.y) / p.size) * SCENE };
}
export function inPanel(px, py) {
  return PANELS.findIndex((p) => px >= p.x && px <= p.x + p.size && py >= p.y && py <= p.y + p.size);
}

export function layoutButtons(game) {
  const b = [];
  if (game.screen === 'title') {
    Object.values(DIFFICULTIES).forEach((mode, i) => b.push({
      id: `difficulty:${mode.id}`, x: 248 + i * 272, y: 392, w: 240, h: 56,
      label: { relaxed: 'Relaxed · 1.5× time', classic: 'Classic · original hunt', expert: 'Expert · 1.5× score' }[mode.id],
    }));
    b.push({ id: 'start', x: 465, y: 470, w: 350, h: 66, label: '▶  Start the grand tour' });
    LEVELS.forEach((lv, i) => b.push({
      id: `level:${i}`, x: 223 + i * 105, y: 586, w: 98, h: 62,
      label: `${i + 1}. ${['Dawn','Bakery','Market','Cabin','Glass','Library','Reef','Caravan'][i]}`,
    }));
  } else if (game.screen === 'playing' || game.screen === 'paused') {
    b.push({ id: 'hint', x: 1046, y: 742, w: 200, h: 52, label: `◎ Hint (${game.hintsLeft})  H` });
    b.push({ id: 'lens', x: 862, y: 742, w: 168, h: 52, label: game.lensOn ? '⌕ Lens ON  M' : '⌕ Lens off  M' });
    b.push({ id: 'pause', x: 34, y: 742, w: 150, h: 52, label: game.screen === 'paused' ? '▶ Resume' : '❚❚ Pause  P' });
    b.push({ id: 'restart', x: 198, y: 742, w: 170, h: 52, label: '↻ Restart  R' });
    if (game.screen === 'paused') b.push({ id: 'resume', x: 490, y: 430, w: 300, h: 64, label: '▶  Keep hunting' });
  } else if (game.screen === 'levelComplete') {
    b.push({ id: 'next', x: 490, y: 556, w: 300, h: 64, label: 'Next painting  →' });
    b.push({ id: 'replay', x: 490, y: 632, w: 300, h: 50, label: 'Replay for more stars' });
  } else if (game.screen === 'timeUp') {
    b.push({ id: 'retry', x: 490, y: 556, w: 300, h: 64, label: '↻  Try this painting again' });
    b.push({ id: 'gallery', x: 490, y: 632, w: 300, h: 50, label: 'Back to the gallery' });
  } else if (game.screen === 'victory') {
    b.push({ id: 'again', x: 490, y: 616, w: 300, h: 64, label: '↻  Tour again' });
  }
  return b;
}

function paintScene(ctx, game, twin) {
  PAINTERS[level(game).id](ctx, (id) => twin && level(game).diffs.some((d) => d.id === id));
  finishPainting(ctx, level(game));
}

function drawMarkers(ctx, game, panelIndex, now) {
  for (const d of level(game).diffs) {
    if (!game.found.has(d.id)) continue;
    const age = game.lastFind && game.lastFind.id === d.id ? now - game.lastFind.at : 9999;
    const pop = age < 450 ? 1 + 0.55 * Math.sin((age / 450) * Math.PI) : 1;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * pop, 0, Math.PI * 2);
    ctx.strokeStyle = '#06d6a0'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * pop + 6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
    circle(ctx, d.x + d.r * 0.72, d.y - d.r * 0.72, 15, '#06d6a0');
    line(ctx, d.x + d.r * 0.72 - 7, d.y - d.r * 0.72, d.x + d.r * 0.72 - 2, d.y - d.r * 0.72 + 6, '#ffffff', 4);
    line(ctx, d.x + d.r * 0.72 - 2, d.y - d.r * 0.72 + 6, d.x + d.r * 0.72 + 8, d.y - d.r * 0.72 - 6, '#ffffff', 4);
  }
  if (game.hintId && game.screen === 'playing') {
    const d = level(game).diffs.find((v) => v.id === game.hintId);
    if (d) {
      const pulse = d.r + 16 + Math.sin(now / 160) * 9;
      ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]);
      star(ctx, d.x, d.y - pulse - 14, 13, '#ffd166');
    }
  }
  for (const m of game.wrongMarks) {
    if (m.panel !== panelIndex) continue;
    const a = Math.max(0, 1 - (now - m.at) / 900);
    ctx.strokeStyle = `rgba(239,71,111,${a})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 16, m.y - 16); ctx.lineTo(m.x + 16, m.y + 16);
    ctx.moveTo(m.x + 16, m.y - 16); ctx.lineTo(m.x - 16, m.y + 16);
    ctx.stroke();
  }
}

// The twin lens: a magnifying glass at the SAME spot on both paintings at
// once, so a difference can be compared enlarged side by side.
function drawLens(ctx, game, twin, now, lens) {
  if (!lens || !game.lensOn || game.screen !== 'playing') return;
  const R = 80, zoom = 1.75;
  const cx = Math.max(R * 0.55, Math.min(SCENE - R * 0.55, lens.x));
  const cy = Math.max(R * 0.55, Math.min(SCENE - R * 0.55, lens.y));
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-lens.x, -lens.y);
  paintScene(ctx, game, twin);
  drawMarkers(ctx, game, twin ? 1 : 0, now);
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ellipse(ctx, cx - 34, cy - 48, 52, 24, 'rgba(255,255,255,0.20)', -0.6);
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, R + 4, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 11; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, R + 4, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5; ctx.stroke();
  const hx = cx + (R + 6) * 0.72, hy = cy + (R + 6) * 0.72;
  line(ctx, hx, hy, hx + 44, hy + 44, '#8a5a2b', 17);
  line(ctx, hx, hy, hx + 44, hy + 44, '#c9973f', 9);
  const labelY = Math.max(8, cy - R - 34);
  roundRect(ctx, cx - 58, labelY, 116, 30, 15, 'rgba(27,18,48,0.88)');
  text(ctx, '⌕ TWIN LENS ×2', cx, labelY + 16, 16, '#ffd166');
  circle(ctx, lens.x, lens.y, 4, '#ffd166');
}

function drawPanel(ctx, game, panelIndex, now, lens) {
  const p = PANELS[panelIndex];
  const twin = panelIndex === 1;
  roundRect(ctx, p.x - 10, p.y - 34, p.size + 20, p.size + 46, 16, '#8a5a2b');
  roundRect(ctx, p.x - 5, p.y - 29, p.size + 10, p.size + 36, 12, '#c9973f');
  text(ctx, twin ? '✦ THE TWIN ✦' : 'ORIGINAL', p.x + p.size / 2, p.y - 15, 19, '#2b1d3f');
  ctx.save();
  ctx.beginPath(); ctx.rect(p.x, p.y, p.size, p.size); ctx.clip();
  ctx.translate(p.x, p.y); ctx.scale(p.size / SCENE, p.size / SCENE);
  paintScene(ctx, game, twin);
  drawMarkers(ctx, game, panelIndex, now);
  drawLens(ctx, game, twin, now, lens);
  ctx.restore();
}

function drawHud(ctx, game, now) {
  text(ctx, 'TWINLIGHT ATELIER', 34, 32, 29, '#ffd166', 'left');
  text(ctx, `${level(game).name} — ${level(game).place}`, 34, 64, 18, '#e9e4ff', 'left', 400);
  LEVELS.forEach((lv, i) => {
    const x = 40 + i * 32;
    circle(ctx, x, 94, 11, i < game.levelIndex || game.stars[i] ? '#06d6a0' : i === game.levelIndex ? '#ffd166' : '#4a3f6b');
    text(ctx, String(i + 1), x, 95, 13, '#241a38');
  });
  text(ctx, `${difficulty(game).label} tour`, 312, 95, 16, '#a99ad1', 'left', 400);
  roundRect(ctx, 430, 12, 420, 90, 16, 'rgba(255,255,255,0.09)');
  ctx.beginPath(); ctx.roundRect(430, 12, 420, 90, 16);
  ctx.strokeStyle = 'rgba(255,209,102,0.45)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, `FOUND ${game.found.size} / ${level(game).diffs.length}`, 640, 42, 37, '#ffffff');
  const left = remaining(game);
  text(ctx, left === 0 ? 'ALL DIFFERENCES FOUND!' : `${left} difference${left === 1 ? '' : 's'} still hiding`,
    640, 76, 21, left <= 2 && left > 0 ? '#ffd166' : '#b8f1dd');
  level(game).diffs.forEach((d, i) => {
    const x = 640 + (i - (level(game).diffs.length - 1) / 2) * 24;
    circle(ctx, x, 94, 6.5, game.found.has(d.id) ? '#06d6a0' : '#5b4a8a');
  });
  text(ctx, `SCORE ${game.score.toLocaleString('en-US')}`, 1246, 32, 27, '#ffffff', 'right');
  const combo = comboMultiplier(game);
  const hot = game.streak >= 3;
  roundRect(ctx, 1022, 48, 224, 26, 13, 'rgba(20,12,40,0.55)');
  const fill = Math.min(1, game.streak / 8);
  if (fill > 0) roundRect(ctx, 1030, 67, Math.max(10, 208 * fill), 5, 2.5, hot ? '#ff8c42' : '#ffd166');
  text(ctx, game.streak >= 2 ? `🔥 COMBO ×${combo.toFixed(1)} · streak ${game.streak}` : `mistakes ${game.mistakes} · −${difficulty(game).wrongPenalty}s each`,
    1134, 59, 16, game.streak >= 2 ? '#ffb703' : '#c9bfe8');
  const total = game.levelTime || level(game).time;
  const frac = Math.max(0, Math.min(1, game.timeLeft / total));
  roundRect(ctx, 940, 84, 306, 20, 10, 'rgba(255,255,255,0.14)');
  const urgent = game.timeLeft <= 15 && game.screen === 'playing';
  const barColour = urgent ? (Math.sin(now / 130) > 0 ? '#ef476f' : '#ff8fa3') : frac < 0.35 ? '#ffb703' : '#06d6a0';
  if (frac > 0) roundRect(ctx, 940, 84, Math.max(20, 306 * frac), 20, 10, barColour);
  text(ctx, `⏱ ${Math.ceil(game.timeLeft)}s`, 928, 94, 20, urgent ? '#ff8fa3' : '#e9e4ff', 'right');
}

function drawButton(ctx, b, primary, selected = false) {
  roundRect(ctx, b.x, b.y, b.w, b.h, 14,
    selected ? '#06d6a0' : primary ? '#ffd166' : 'rgba(255,255,255,0.12)');
  ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 14);
  ctx.strokeStyle = selected ? '#b8f1dd' : primary ? '#c9973f' : 'rgba(255,255,255,0.35)';
  ctx.lineWidth = selected ? 3.5 : 2; ctx.stroke();
  const size = b.w < 110 ? 17 : b.label.length > 26 ? 15.5 : b.h >= 60 ? 24 : 18;
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, size,
    selected || primary ? '#1d2b26' : '#f2ecff');
}

function overlayCard(ctx, title, lines) {
  rect(ctx, 0, 0, VIEW.w, VIEW.h, 'rgba(18,11,34,0.72)');
  roundRect(ctx, 310, 176, 660, 544, 24, '#2b1d47');
  ctx.beginPath(); ctx.roundRect(310, 176, 660, 544, 24);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, title, 640, 248, 44, '#ffd166');
  lines.forEach((entry, i) => {
    const [value, size, colour] = Array.isArray(entry) ? entry : [entry, 22, '#e9e4ff'];
    text(ctx, value, 640, 308 + i * 42, size, colour, 'center', size >= 30 ? 700 : 400);
  });
}

function starsRow(ctx, count, cx, y, size = 30) {
  for (let i = 0; i < 3; i++) star(ctx, cx + (i - 1) * (size * 2.2), y, size, i < count ? '#ffd166' : '#4a3f6b');
}

function confetti(ctx, now) {
  const rng = makeRng(2026);
  const colours = ['#ffd166', '#06d6a0', '#ff8fa3', '#4cc9f0', '#c77dff'];
  for (let i = 0; i < 90; i++) {
    const x = rng() * VIEW.w;
    const y = ((rng() * VIEW.h + now * (0.03 + rng() * 0.05)) % (VIEW.h + 30)) - 15;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rng() * 6 + now / 700);
    rect(ctx, -6, -3, 12, 6, colours[i % colours.length]);
    ctx.restore();
  }
}

export function draw(ctx, game, now, reticle, lens = null) {
  gradient(ctx, 0, 0, VIEW.w, VIEW.h, [[0, '#241a38'], [0.6, '#2e2150'], [1, '#1b1230']]);
  const rngDots = [[90, 790], [1180, 60], [640, 828], [1200, 800], [60, 60]];
  rngDots.forEach(([x, y], i) => star(ctx, x, y, 7 + i, 'rgba(255,209,102,0.35)'));
  glow(ctx, 640, 430, 560, 'rgba(120,90,220,0.16)');
  drawHud(ctx, game, now);
  drawPanel(ctx, game, 0, now, lens);
  drawPanel(ctx, game, 1, now, lens);
  if (reticle && game.screen === 'playing') {
    for (const p of PANELS) {
      const x = p.x + (reticle.x / SCENE) * p.size, y = p.y + (reticle.y / SCENE) * p.size;
      ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.5; ctx.stroke();
      line(ctx, x - 36, y, x - 14, y, '#ffd166', 3.5); line(ctx, x + 14, y, x + 36, y, '#ffd166', 3.5);
      line(ctx, x, y - 36, x, y - 14, '#ffd166', 3.5); line(ctx, x, y + 14, x, y + 36, '#ffd166', 3.5);
    }
  }
  if (game.message && now < game.messageUntil) {
    roundRect(ctx, 382, 744, 464, 48, 24, 'rgba(255,209,102,0.16)');
    text(ctx, game.message, 640, 769, 19, '#ffe8a3');
  } else if (game.screen === 'playing') {
    text(ctx, 'Click either painting · move for the twin lens · H hint · M lens · P pause', 640, 769, 17, '#a99ad1', 'center', 400);
  }
  const buttons = layoutButtons(game);
  buttons.forEach((b, i) => drawButton(ctx, b,
    i === 0 && game.screen !== 'playing' && game.screen !== 'paused' && game.screen !== 'title'));

  if (game.screen === 'title') {
    rect(ctx, 0, 0, VIEW.w, VIEW.h, 'rgba(18,11,34,0.55)');
    roundRect(ctx, 196, 56, 888, 728, 26, 'rgba(36,26,63,0.97)');
    ctx.beginPath(); ctx.roundRect(196, 56, 888, 728, 26);
    ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
    glow(ctx, 640, 150, 300, 'rgba(255,209,102,0.20)');
    text(ctx, '✦ TWINLIGHT ATELIER ✦', 640, 128, 50, '#ffd166');
    text(ctx, 'The Grand Tour — eight paired paintings, sixty-eight little lies.', 640, 176, 24, '#e9e4ff', 'center', 400);
    text(ctx, 'Each twin hides differences from its original: a repainted lighthouse, a cat', 640, 224, 20, '#c9bfe8', 'center', 400);
    text(ctx, 'without its bow, a pearl turned to gold, a duck on the oasis. Click them all!', 640, 252, 20, '#c9bfe8', 'center', 400);
    text(ctx, '⌕  Twin lens magnifies both paintings at once   ·   🔥 combos multiply finds', 640, 296, 20, '#b8f1dd');
    text(ctx, 'Wrong clicks cost seconds · hints pulse a ring · stars rate every painting', 640, 330, 19, '#b8f1dd', 'center', 400);
    text(ctx, 'CHOOSE YOUR TOUR', 640, 372, 17, '#a99ad1');
    text(ctx, '— or jump straight to a painting —', 640, 566, 17, '#a99ad1', 'center', 400);
    buttons.forEach((b) => {
      const selected = b.id === `difficulty:${game.difficulty}`;
      drawButton(ctx, b, b.id === 'start', selected);
      if (b.id.startsWith('level:')) {
        const lv = LEVELS[Number(b.id.slice(6))];
        text(ctx, `${lv.diffs.length} diffs`, b.x + b.w / 2, b.y + 48, 13.5, '#a99ad1', 'center', 400);
      }
    });
    text(ctx, 'Mouse or arrows + Enter · H hint · M lens · P pause · R restart', 640, 688, 17, '#a99ad1', 'center', 400);
    text(ctx, 'Harbor · Bakery · Market · Alpine · Glasshouse · Library · Reef · Desert', 640, 722, 17, '#ffd166', 'center', 400);
  } else if (game.screen === 'paused') {
    overlayCard(ctx, 'Paused', ['The paintings wait, patiently.',
      `Found ${game.found.size} of ${level(game).diffs.length} · ${Math.ceil(game.timeLeft)}s left`]);
    buttons.filter((b) => b.id === 'resume').forEach((b) => drawButton(ctx, b, true));
  } else if (game.screen === 'levelComplete') {
    confetti(ctx, now);
    overlayCard(ctx, `${level(game).name} — solved!`, [
      [`+${game.levelScore.toLocaleString('en-US')} points`, 34, '#ffffff'],
      `Mistakes ${game.mistakes} · best streak ×${game.bestStreak} · ${Math.ceil(game.timeLeft)}s to spare`,
      `Score ${game.score.toLocaleString('en-US')} · next: ${LEVELS[game.levelIndex + 1]?.name ?? ''}`,
    ]);
    starsRow(ctx, game.stars[game.levelIndex] || 1, 640, 472);
    buttons.forEach((b, i) => drawButton(ctx, b, i === 0));
  } else if (game.screen === 'timeUp') {
    overlayCard(ctx, 'Time is up', [
      `You found ${game.found.size} of ${level(game).diffs.length} in ${level(game).name}.`,
      `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} still hiding in the twin.`,
      'The rings show what you caught — hunt the rest.',
    ]);
    buttons.forEach((b, i) => drawButton(ctx, b, i === 0));
  } else if (game.screen === 'victory') {
    confetti(ctx, now);
    const stars = game.stars.reduce((a, b) => a + (b || 0), 0);
    overlayCard(ctx, 'The Atelier is yours!', [
      [`${TOTAL_DIFFS} differences found across eight paintings`, 25, '#ffffff'],
      [`Final score ${game.score.toLocaleString('en-US')} · best streak ×${game.bestStreak}`, 25, '#ffffff'],
      [`${stars} of 24 stars — ${rankTitle(game)}`, 28, '#ffd166'],
      [`${difficulty(game).label} tour · ${game.totalMistakes} mistakes in all`, 19, '#c9bfe8'],
    ]);
    starsRow(ctx, Math.min(3, Math.round(stars / 8)), 640, 500);
    LEVELS.forEach((lv, i) => {
      const x = 392 + i * 71;
      roundRect(ctx, x - 31, 532, 62, 52, 9, 'rgba(255,255,255,0.09)');
      text(ctx, lv.name.split(' ').pop(), x, 548, 12.5, '#e9e4ff');
      for (let s = 0; s < 3; s++) {
        star(ctx, x + (s - 1) * 17, 570, 8, s < (game.stars[i] || 0) ? '#ffd166' : '#4a3f6b');
      }
    });
    buttons.forEach((b) => drawButton(ctx, b, true));
  }
}
