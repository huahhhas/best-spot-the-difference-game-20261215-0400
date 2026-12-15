// Render — the atelier frame: HUD, the two framed paintings, markers,
// hint pulse, timer pressure and every overlay screen.
import { circle, ellipse, gradient, line, poly, rect, roundRect, star, text } from './brush.js';
import { LEVELS, SCENE, TOTAL_DIFFS } from './levels.js';
import { level, rankTitle, remaining } from './state.js';
import { paintAlpine, paintHarbor, paintMarket } from './scenes-outdoor.js';
import { paintBakery, paintGlasshouse, paintLibrary } from './scenes-indoor.js';

export const VIEW = { w: 1280, h: 840 };
export const PANELS = [
  { x: 34, y: 142, size: 584, label: 'ORIGINAL' },
  { x: 662, y: 142, size: 584, label: 'THE TWIN' },
];
const PAINTERS = {
  harbor: paintHarbor, bakery: paintBakery, market: paintMarket,
  alpine: paintAlpine, glasshouse: paintGlasshouse, library: paintLibrary,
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
    b.push({ id: 'start', x: 490, y: 560, w: 300, h: 64, label: '▶  Start the hunt' });
    LEVELS.forEach((lv, i) => b.push({ id: `level:${i}`, x: 250 + i * 132, y: 656, w: 118, h: 44, label: `${i + 1}. ${lv.name.split(' ').pop()}` }));
  } else if (game.screen === 'playing' || game.screen === 'paused') {
    b.push({ id: 'hint', x: 1046, y: 742, w: 200, h: 52, label: `◎ Hint (${game.hintsLeft})  H` });
    b.push({ id: 'pause', x: 34, y: 742, w: 150, h: 52, label: game.screen === 'paused' ? '▶ Resume' : '❚❚ Pause  P' });
    b.push({ id: 'restart', x: 198, y: 742, w: 170, h: 52, label: '↻ Restart  R' });
    if (game.screen === 'paused') b.push({ id: 'resume', x: 490, y: 430, w: 300, h: 64, label: '▶  Keep hunting' });
  } else if (game.screen === 'levelComplete') {
    b.push({ id: 'next', x: 490, y: 540, w: 300, h: 64, label: 'Next painting  →' });
    b.push({ id: 'replay', x: 490, y: 620, w: 300, h: 50, label: 'Replay for more stars' });
  } else if (game.screen === 'timeUp') {
    b.push({ id: 'retry', x: 490, y: 540, w: 300, h: 64, label: '↻  Try this painting again' });
  } else if (game.screen === 'victory') {
    b.push({ id: 'again', x: 490, y: 600, w: 300, h: 64, label: '↻  Hunt again' });
  }
  return b;
}

function drawPanel(ctx, game, panelIndex, now) {
  const p = PANELS[panelIndex];
  const twin = panelIndex === 1;
  // gilded frame
  roundRect(ctx, p.x - 10, p.y - 34, p.size + 20, p.size + 46, 16, '#8a5a2b');
  roundRect(ctx, p.x - 5, p.y - 29, p.size + 10, p.size + 36, 12, '#c9973f');
  text(ctx, twin ? '✦ THE TWIN ✦' : 'ORIGINAL', p.x + p.size / 2, p.y - 15, 19, '#2b1d3f');
  ctx.save();
  ctx.beginPath(); ctx.rect(p.x, p.y, p.size, p.size); ctx.clip();
  ctx.translate(p.x, p.y); ctx.scale(p.size / SCENE, p.size / SCENE);
  PAINTERS[level(game).id](ctx, (id) => twin && level(game).diffs.some((d) => d.id === id));
  // found markers on both panels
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
  // pulsing hint ring
  if (game.hintId && game.screen === 'playing') {
    const d = level(game).diffs.find((v) => v.id === game.hintId);
    if (d) {
      const pulse = d.r + 16 + Math.sin(now / 160) * 9;
      ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]);
      star(ctx, d.x, d.y - pulse - 14, 13, '#ffd166');
    }
  }
  // wrong-click crosses
  for (const m of game.wrongMarks) {
    if (m.panel !== panelIndex) continue;
    const a = Math.max(0, 1 - (now - m.at) / 900);
    ctx.strokeStyle = `rgba(239,71,111,${a})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 16, m.y - 16); ctx.lineTo(m.x + 16, m.y + 16);
    ctx.moveTo(m.x + 16, m.y - 16); ctx.lineTo(m.x - 16, m.y + 16);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHud(ctx, game, now) {
  text(ctx, 'TWINLIGHT ATELIER', 34, 34, 30, '#ffd166', 'left');
  text(ctx, `${level(game).name} — ${level(game).place}`, 34, 68, 19, '#e9e4ff', 'left', 400);
  // campaign progress dots
  LEVELS.forEach((lv, i) => {
    const x = 40 + i * 34;
    circle(ctx, x, 96, 11, i < game.levelIndex || game.stars[i] ? '#06d6a0' : i === game.levelIndex ? '#ffd166' : '#4a3f6b');
    text(ctx, String(i + 1), x, 97, 13, '#241a38');
  });
  // the big counter the whole game turns on
  roundRect(ctx, 430, 16, 420, 86, 16, 'rgba(255,255,255,0.09)');
  text(ctx, `FOUND ${game.found.size} / ${level(game).diffs.length}`, 640, 44, 36, '#ffffff');
  const left = remaining(game);
  text(ctx, left === 0 ? 'ALL DIFFERENCES FOUND!' : `${left} difference${left === 1 ? '' : 's'} still hiding`, 640, 80, 21, left <= 2 && left > 0 ? '#ffd166' : '#b8f1dd');
  level(game).diffs.forEach((d, i) => {
    const x = 640 + (i - (level(game).diffs.length - 1) / 2) * 26;
    circle(ctx, x, 94, 7, game.found.has(d.id) ? '#06d6a0' : '#5b4a8a');
  });
  // score, streak, mistakes
  text(ctx, `SCORE ${game.score.toLocaleString('en-US')}`, 1246, 34, 27, '#ffffff', 'right');
  text(ctx, game.streak >= 2 ? `🔥 streak ×${game.streak}` : `mistakes ${game.mistakes} · −4s each`, 1246, 66, 18, game.streak >= 2 ? '#ffb703' : '#c9bfe8', 'right', 400);
  // timer bar with felt pressure
  const frac = Math.max(0, game.timeLeft / level(game).time);
  roundRect(ctx, 940, 84, 306, 20, 10, 'rgba(255,255,255,0.14)');
  const urgent = game.timeLeft <= 15 && game.screen === 'playing';
  const barColour = urgent ? (Math.sin(now / 130) > 0 ? '#ef476f' : '#ff8fa3') : frac < 0.35 ? '#ffb703' : '#06d6a0';
  if (frac > 0) roundRect(ctx, 940, 84, Math.max(20, 306 * frac), 20, 10, barColour);
  text(ctx, `⏱ ${Math.ceil(game.timeLeft)}s`, 928, 94, 20, urgent ? '#ff8fa3' : '#e9e4ff', 'right');
}

function drawButton(ctx, b, primary) {
  roundRect(ctx, b.x, b.y, b.w, b.h, 14, primary ? '#ffd166' : 'rgba(255,255,255,0.12)');
  ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 14);
  ctx.strokeStyle = primary ? '#c9973f' : 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.h >= 60 ? 25 : 19, primary ? '#2b1d3f' : '#f2ecff');
}

function overlayCard(ctx, title, lines) {
  rect(ctx, 0, 0, VIEW.w, VIEW.h, 'rgba(18,11,34,0.72)');
  roundRect(ctx, 330, 190, 620, 520, 24, '#2b1d47');
  ctx.beginPath(); ctx.roundRect(330, 190, 620, 520, 24);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, title, 640, 262, 44, '#ffd166');
  lines.forEach((entry, i) => {
    const [value, size, colour] = Array.isArray(entry) ? entry : [entry, 22, '#e9e4ff'];
    text(ctx, value, 640, 322 + i * 42, size, colour, 'center', size >= 30 ? 700 : 400);
  });
}

function starsRow(ctx, count, cx, y, size = 30) {
  for (let i = 0; i < 3; i++) star(ctx, cx + (i - 1) * (size * 2.2), y, size, i < count ? '#ffd166' : '#4a3f6b');
}

export function draw(ctx, game, now, reticle) {
  gradient(ctx, 0, 0, VIEW.w, VIEW.h, [[0, '#241a38'], [0.6, '#2e2150'], [1, '#1b1230']]);
  const rngDots = [[90, 790], [1180, 60], [640, 828], [1200, 800], [60, 60]];
  rngDots.forEach(([x, y], i) => star(ctx, x, y, 7 + i, 'rgba(255,209,102,0.35)'));
  drawHud(ctx, game, now);
  drawPanel(ctx, game, 0, now);
  drawPanel(ctx, game, 1, now);
  // keyboard reticle, mirrored on both panels
  if (reticle && game.screen === 'playing') {
    for (const p of PANELS) {
      const x = p.x + (reticle.x / SCENE) * p.size, y = p.y + (reticle.y / SCENE) * p.size;
      ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.5; ctx.stroke();
      line(ctx, x - 36, y, x - 14, y, '#ffd166', 3.5); line(ctx, x + 14, y, x + 36, y, '#ffd166', 3.5);
      line(ctx, x, y - 36, x, y - 14, '#ffd166', 3.5); line(ctx, x, y + 14, x, y + 36, '#ffd166', 3.5);
    }
  }
  // footer: message + how to play
  if (game.message && now < game.messageUntil) {
    roundRect(ctx, 390, 744, 500, 48, 24, 'rgba(255,209,102,0.16)');
    text(ctx, game.message, 640, 769, 20, '#ffe8a3');
  } else {
    text(ctx, 'Click a difference on either painting · arrows + Enter · H hint · P pause', 640, 769, 18, '#a99ad1', 'center', 400);
  }
  const buttons = layoutButtons(game);
  buttons.forEach((b, i) => drawButton(ctx, b, i === 0 && game.screen !== 'playing' && game.screen !== 'paused'));

  if (game.screen === 'title') {
    rect(ctx, 0, 0, VIEW.w, VIEW.h, 'rgba(18,11,34,0.55)');
    roundRect(ctx, 240, 120, 800, 620, 26, 'rgba(36,26,63,0.96)');
    ctx.beginPath(); ctx.roundRect(240, 120, 800, 620, 26);
    ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
    text(ctx, '✦ TWINLIGHT ATELIER ✦', 640, 196, 52, '#ffd166');
    text(ctx, 'Six paired paintings. Forty-five little lies.', 640, 248, 25, '#e9e4ff', 'center', 400);
    text(ctx, 'Each twin hides differences from its original — a repainted lighthouse,', 640, 310, 21, '#c9bfe8', 'center', 400);
    text(ctx, 'a cat without its bow, a moon that waned. Click every one before time runs out.', 640, 342, 21, '#c9bfe8', 'center', 400);
    text(ctx, 'Wrong clicks cost 4 seconds · streaks earn bonus · hints cost 150', 640, 392, 20, '#b8f1dd', 'center', 400);
    text(ctx, 'Mouse, or arrow keys + Enter · H hint · P pause · R restart', 640, 428, 20, '#b8f1dd', 'center', 400);
    LEVELS.forEach((lv, i) => text(ctx, `${lv.diffs.length} diffs · ${lv.time}s`, 309 + i * 132, 722, 15, '#a99ad1', 'center', 400));
    buttons.forEach((b, i) => drawButton(ctx, b, i === 0));
  } else if (game.screen === 'paused') {
    overlayCard(ctx, 'Paused', ['The paintings wait, patiently.', `Found ${game.found.size} of ${level(game).diffs.length} · ${Math.ceil(game.timeLeft)}s left`]);
    buttons.filter((b) => b.id === 'resume').forEach((b) => drawButton(ctx, b, true));
  } else if (game.screen === 'levelComplete') {
    overlayCard(ctx, `${level(game).name} — solved!`, [
      [`+${game.levelScore.toLocaleString('en-US')} points`, 34, '#ffffff'],
      `Mistakes ${game.mistakes} · time to spare ${Math.ceil(game.timeLeft)}s`,
      `Score ${game.score.toLocaleString('en-US')}`,
    ]);
    starsRow(ctx, game.stars[game.levelIndex] || 1, 640, 470);
    buttons.forEach((b, i) => drawButton(ctx, b, i === 0));
  } else if (game.screen === 'timeUp') {
    overlayCard(ctx, 'Time is up', [
      `You found ${game.found.size} of ${level(game).diffs.length} in ${level(game).name}.`,
      `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} still hiding in the twin.`,
      'The rings show what you caught — hunt the rest.',
    ]);
    buttons.forEach((b) => drawButton(ctx, b, true));
  } else if (game.screen === 'victory') {
    const stars = game.stars.reduce((a, b) => a + (b || 0), 0);
    overlayCard(ctx, 'The Atelier is yours!', [
      [`${TOTAL_DIFFS} differences found across six paintings`, 25, '#ffffff'],
      [`Final score ${game.score.toLocaleString('en-US')} · best streak ×${game.bestStreak}`, 25, '#ffffff'],
      [`${stars} of 18 stars — ${rankTitle(game)}`, 28, '#ffd166'],
    ]);
    starsRow(ctx, Math.min(3, Math.round(stars / 6)), 640, 486);
    buttons.forEach((b) => drawButton(ctx, b, true));
  }
}
