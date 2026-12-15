// render.js — gallery wall, twin framed panels, HUD, markers, lens, overlays.
import { LEVELS, MODES } from './levels.js';
import { game, levelDef, remaining, comboMul, PANEL, SCENE, W, H } from './state.js';
import { makeRng, rr, circ, star } from './brush.js';
import { isMuted } from './audio.js';

const GOLD = '#e8b34b', CREAM = '#f6ead2', INK = '#241a38';

function text(c, str, x, y, size, col = CREAM, align = 'left', weight = 700, font = 'Georgia, "Times New Roman", serif') {
  c.fillStyle = col;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

export function panelSceneOrigin(panel) {
  return { x: (panel ? PANEL.rightX : PANEL.leftX) + 2, y: PANEL.y + PANEL.sceneDy };
}

function drawPanel(c, panel, now) {
  const px = panel ? PANEL.rightX : PANEL.leftX;
  const { x: sx, y: sy } = panelSceneOrigin(panel);
  // gilt frame
  const g = c.createLinearGradient(px, PANEL.y, px, PANEL.y + PANEL.h);
  g.addColorStop(0, '#c9973f'); g.addColorStop(0.5, '#8a6425'); g.addColorStop(1, '#c9973f');
  c.fillStyle = g;
  rr(c, px - 4, PANEL.y - 4, PANEL.w + 8, PANEL.h + 8, 14); c.fill();
  c.fillStyle = '#2c2145';
  rr(c, px, PANEL.y, PANEL.w, PANEL.h, 10); c.fill();
  // label strip
  text(c, panel ? '✦  THE TWIN  ✦' : 'ORIGINAL', px + PANEL.w / 2, PANEL.y + 13, 16, GOLD, 'center', 800);
  // scene, clipped
  c.save();
  rr(c, sx, sy, SCENE.w, SCENE.h, 6); c.clip();
  c.translate(sx, sy);
  const diffs = new Set(panel ? levelDef().diffs.map((d) => d.id) : []);
  levelDef().paint(c, (id) => diffs.has(id));
  c.restore();
  // found markers on both panels
  for (const df of levelDef().diffs) {
    if (!game.found.has(df.id)) continue;
    const pop = game.popMarks.find((p) => p.id === df.id);
    const age = pop ? Math.min(1, (now - pop.at) / 380) : 1;
    const scale = 1 + (1 - age) * 0.9;
    marker(c, sx + df.x, sy + df.y, Math.min(df.r, 46) * scale, '#2ee6a8');
    if (df.alt) marker(c, sx + df.alt[0], sy + df.alt[1], Math.min(df.r, 46) * scale, '#2ee6a8');
  }
  // hint ring pulses on both panels
  if (game.hintId && now < game.hintUntil) {
    const df = levelDef().diffs.find((d) => d.id === game.hintId);
    if (df) {
      const pulse = 1 + Math.sin(now / 160) * 0.14;
      c.strokeStyle = '#ffd94d'; c.lineWidth = 4; c.setLineDash([11, 8]);
      c.lineDashOffset = -now / 28;
      c.beginPath(); c.arc(sx + df.x, sy + df.y, Math.max(df.r, 40) * pulse, 0, 7); c.stroke();
      c.setLineDash([]);
    }
  }
  // miss marks
  for (const m of game.missMarks) {
    if (m.panel !== panel || now > m.until) continue;
    const a = (m.until - now) / 900;
    c.strokeStyle = `rgba(255,90,90,${a})`; c.lineWidth = 5; c.lineCap = 'round';
    const x = sx + m.x, y = sy + m.y, r = 15;
    c.beginPath();
    c.moveTo(x - r, y - r); c.lineTo(x + r, y + r);
    c.moveTo(x + r, y - r); c.lineTo(x - r, y + r);
    c.stroke();
  }
  // keyboard reticle, mirrored
  if (game.useReticle && game.screen === 'play') {
    const x = sx + game.reticle.x, y = sy + game.reticle.y;
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke();
    c.beginPath();
    c.moveTo(x - 25, y); c.lineTo(x - 9, y); c.moveTo(x + 9, y); c.lineTo(x + 25, y);
    c.moveTo(x, y - 25); c.lineTo(x, y - 9); c.moveTo(x, y + 9); c.lineTo(x, y + 25);
    c.stroke();
    circ(c, x, y, 2.6, '#ffffff');
  }
}

function marker(c, x, y, r, col) {
  c.strokeStyle = col; c.lineWidth = 5;
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 6;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.shadowBlur = 0;
  // check badge
  const bx = x + r * 0.74, by = y - r * 0.74;
  circ(c, bx, by, 13, col);
  c.strokeStyle = '#0c3527'; c.lineWidth = 3.6; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(bx - 6, by + 0.5); c.lineTo(bx - 1.6, by + 5); c.lineTo(bx + 6.5, by - 5);
  c.stroke();
}

function drawLens(c) {
  if (!game.lens || game.screen !== 'play') return;
  const focus = game.useReticle
    ? { x: game.reticle.x, y: game.reticle.y }
    : pointerScene();
  if (!focus) return;
  const R = 74, zoom = 2;
  for (const panel of [0, 1]) {
    const { x: sx, y: sy } = panelSceneOrigin(panel);
    const cx = sx + focus.x, cy = sy + focus.y;
    c.save();
    c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
    c.translate(cx, cy); c.scale(zoom, zoom); c.translate(-focus.x, -focus.y);
    const diffs = new Set(panel ? levelDef().diffs.map((d) => d.id) : []);
    levelDef().paint(c, (id) => diffs.has(id));
    c.restore();
    c.strokeStyle = GOLD; c.lineWidth = 6;
    c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2;
    c.beginPath(); c.arc(cx, cy, R - 5, 0, 7); c.stroke();
    // handle
    c.strokeStyle = '#8a5a2b'; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx + R * 0.68, cy + R * 0.68);
    c.lineTo(cx + R * 0.68 + 44, cy + R * 0.68 + 44);
    c.stroke();
    // label
    c.fillStyle = 'rgba(36,26,56,.88)';
    rr(c, cx - 52, cy - R - 26, 104, 22, 11); c.fill();
    text(c, 'TWIN LENS ×2', cx, cy - R - 15, 12.5, GOLD, 'center', 800);
  }
}

export function pointerScene() {
  if (!game.pointer) return null;
  for (const panel of [0, 1]) {
    const { x: sx, y: sy } = panelSceneOrigin(panel);
    const x = game.pointer.x - sx, y = game.pointer.y - sy;
    if (x >= 0 && x <= SCENE.w && y >= 0 && y <= SCENE.h) return { panel, x, y };
  }
  return null;
}

function drawHud(c, now) {
  const lvl = levelDef();
  text(c, 'THE TWIN GALLERY', 26, 30, 27, GOLD, 'left', 800);
  text(c, `${lvl.name} — ${lvl.sub}`, 26, 60, 16.5, '#d9cdea', 'left', 400);
  // level chips
  LEVELS.forEach((lv, i) => {
    const x = 26 + i * 40, y = 92;
    circ(c, x + 14, y, 14, i === game.level ? GOLD : game.stars[i] ? '#2ee6a8' : 'rgba(255,255,255,.16)');
    text(c, String(i + 1), x + 14, y + 1, 15, i === game.level ? INK : CREAM, 'center', 800);
    if (game.stars[i]) star(c, x + 14, y - 19, 6, GOLD);
  });
  text(c, `${MODES[game.mode].label} tour`, 282, 93, 15, '#b7a8d9', 'left', 400);
  // centre counter card
  c.fillStyle = 'rgba(58,44,92,.92)';
  rr(c, 452, 10, 376, 96, 16); c.fill();
  c.strokeStyle = 'rgba(232,179,75,.65)'; c.lineWidth = 2;
  rr(c, 452, 10, 376, 96, 16); c.stroke();
  text(c, `FOUND  ${game.found.size} / ${lvl.diffs.length}`, 640, 40, 37, '#ffffff', 'center', 800);
  const left = remaining();
  text(c, left === 0 ? 'Every difference found!' : `${left} difference${left === 1 ? '' : 's'} still hiding`,
    640, 74, 19, '#9fe8c9', 'center', 600);
  lvl.diffs.forEach((df, i) => {
    const x = 640 + (i - (lvl.diffs.length - 1) / 2) * 26;
    circ(c, x, 96, 6.5, game.found.has(df.id) ? '#2ee6a8' : 'rgba(255,255,255,.22)');
  });
  // score + combo + timer, right
  text(c, `SCORE ${game.score.toLocaleString('en-US')}`, 1254, 28, 26, '#ffffff', 'right', 800);
  if (game.streak >= 2) {
    c.fillStyle = 'rgba(255,140,60,.2)';
    rr(c, 1036, 46, 218, 30, 15); c.fill();
    text(c, `🔥 COMBO ×${comboMul().toFixed(1)} · streak ${game.streak}`, 1145, 62, 16.5, '#ffb347', 'center', 800);
  } else {
    text(c, 'streak builds your combo', 1254, 61, 15, '#b7a8d9', 'right', 400);
  }
  const secs = Math.max(0, Math.ceil(game.timeLeft));
  const frac = Math.max(0, game.timeLeft / game.timeTotal);
  const danger = game.timeLeft <= 15 && game.screen === 'play';
  text(c, `⏱ ${secs}s`, 966, 93, 20, danger && Math.floor(now / 300) % 2 ? '#ff7a7a' : CREAM, 'right', 800);
  c.fillStyle = 'rgba(255,255,255,.16)';
  rr(c, 978, 83, 276, 19, 9); c.fill();
  c.fillStyle = danger ? '#ff5a5a' : frac > 0.4 ? '#2ee6a8' : '#ffb347';
  if (frac > 0.01) { rr(c, 978, 83, Math.max(19, 276 * frac), 19, 9); c.fill(); }
}

export const BUTTONS = [
  { id: 'pause', label: () => '❚❚  Pause   P', x: 26, w: 168 },
  { id: 'restart', label: () => '↻  Restart   R', x: 206, w: 178 },
  { id: 'lens', label: () => `◎  Lens ${game.lens ? 'ON' : 'OFF'}   L`, x: 896, w: 178 },
  { id: 'hint', label: () => `✦  Hint (${game.hintsLeft})   H`, x: 1086, w: 168 },
];

function drawBottom(c, now) {
  for (const b of BUTTONS) {
    c.fillStyle = 'rgba(58,44,92,.92)';
    rr(c, b.x, 702, b.w, 62, 14); c.fill();
    c.strokeStyle = 'rgba(217,205,234,.5)'; c.lineWidth = 1.8;
    rr(c, b.x, 702, b.w, 62, 14); c.stroke();
    text(c, b.label(), b.x + b.w / 2, 734, 19, CREAM, 'center', 700);
  }
  // caption pill
  c.fillStyle = 'rgba(74,56,110,.95)';
  rr(c, 398, 702, 484, 62, 31); c.fill();
  const msg = now < game.captionUntil ? game.caption
    : 'Click a difference on either painting';
  text(c, msg, 640, 734, 19.5, '#ffe9b0', 'center', 700);
  text(c, `sound ${isMuted() ? 'off' : 'on'} · S`, 640, 786, 13.5, 'rgba(217,205,234,.55)', 'center', 400);
}

function overlayCard(c, title, lines, accent = GOLD) {
  c.fillStyle = 'rgba(16,10,34,.72)';
  c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(44,33,72,.97)';
  rr(c, 340, 196, 600, 408, 24); c.fill();
  c.strokeStyle = accent; c.lineWidth = 3;
  rr(c, 340, 196, 600, 408, 24); c.stroke();
  text(c, title, 640, 262, 44, accent, 'center', 800);
  lines.forEach((ln, i) => text(c, ln, 640, 326 + i * 38, 21, CREAM, 'center', 500));
}

function drawOverlay(c, now) {
  const lvl = levelDef();
  if (game.screen === 'title') {
    c.fillStyle = 'rgba(16,10,34,.66)';
    c.fillRect(0, 0, W, H);
    text(c, 'THE TWIN GALLERY', 640, 210, 64, GOLD, 'center', 800);
    text(c, 'Six paired paintings · fifty-six quiet lies', 640, 262, 24, CREAM, 'center', 500);
    text(c, 'Each twin hides differences. Click them on either panel before the timer runs out.', 640, 308, 20, '#d9cdea', 'center', 400);
    text(c, 'Sweep the Twin Lens (L) to magnify the same spot on both paintings at once.', 640, 340, 20, '#d9cdea', 'center', 400);
    // mode buttons
    ['relaxed', 'classic', 'expert'].forEach((m, i) => {
      const x = 400 + i * 172;
      c.fillStyle = game.mode === m ? GOLD : 'rgba(58,44,92,.95)';
      rr(c, x, 386, 156, 56, 14); c.fill();
      text(c, MODES[m].label, x + 78, 415, 22, game.mode === m ? INK : CREAM, 'center', 800);
    });
    text(c, 'Relaxed: 1.5× time, 5 hints · Classic: 3 hints · Expert: 0.72× time, 1 hint, 1.5× score', 640, 472, 16.5, '#b7a8d9', 'center', 400);
    c.fillStyle = '#2ee6a8';
    rr(c, 500, 506, 280, 68, 18); c.fill();
    text(c, '▶  ENTER THE GALLERY', 640, 541, 24, '#0c3527', 'center', 800);
    text(c, 'or press 1–6 to jump to a painting · arrows + Enter also mark', 640, 612, 17, '#d9cdea', 'center', 400);
  } else if (game.screen === 'pause') {
    overlayCard(c, 'Paused', ['The paintings hold their breath.', '', 'Press P or click to keep hunting.']);
  } else if (game.screen === 'complete') {
    const stars = game.stars[game.level];
    overlayCard(c, `${lvl.name} — Complete!`, [
      `All ${lvl.diffs.length} differences found`,
      `Score ${game.score.toLocaleString('en-US')} · best streak ${game.bestStreak}`,
      '',
      game.level < LEVELS.length - 1 ? 'Press Enter for the next painting' : 'Press Enter to finish the tour',
    ], '#2ee6a8');
    for (let i = 0; i < 3; i++) star(c, 640 + (i - 1) * 64, 300, 26, i < stars ? GOLD : 'rgba(255,255,255,.2)');
  } else if (game.screen === 'over') {
    overlayCard(c, 'Time’s Up', [
      `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${lvl.name}.`,
      `Score ${game.score.toLocaleString('en-US')}`,
      '',
      'Press R to try this painting again',
    ], '#ff8a7a');
  } else if (game.screen === 'victory') {
    const total = game.stars.reduce((a, b) => a + b, 0);
    overlayCard(c, '🏆 Grand Tour Complete!', [
      `All six paintings solved · ${total} of 18 stars`,
      `Final score ${game.score.toLocaleString('en-US')} · best streak ${game.bestStreak}`,
      '',
      'Press Enter to walk the gallery again',
    ], GOLD);
    // confetti
    const rng = makeRng(4242);
    const cols = ['#e2483d', '#f2c14e', '#2ee6a8', '#e88ca0', '#88a8d8'];
    for (let i = 0; i < 130; i++) {
      const x = rng() * W, y = (rng() * H + now / 14) % H;
      c.save(); c.translate(x, y); c.rotate(rng() * 3 + now / 500);
      c.fillStyle = cols[i % cols.length];
      c.fillRect(-5, -3, 10, 6);
      c.restore();
    }
  }
}

export function render(c, now) {
  // gallery wall
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241a3e'); g.addColorStop(0.6, '#1d1533'); g.addColorStop(1, '#150f28');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const rng = makeRng(11);
  for (let i = 0; i < 46; i++) star(c, rng() * W, rng() * H, 3 + rng() * 4, 'rgba(232,179,75,.16)');
  c.save();
  if (now < game.shakeUntil) {
    const s = (game.shakeUntil - now) / 260;
    c.translate((Math.random() - 0.5) * 7 * s, (Math.random() - 0.5) * 5 * s);
  }
  drawHud(c, now);
  drawPanel(c, 0, now);
  drawPanel(c, 1, now);
  drawLens(c);
  drawBottom(c, now);
  c.restore();
  if (game.screen !== 'play') drawOverlay(c, now);
}
