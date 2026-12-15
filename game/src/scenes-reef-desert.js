// scenes-reef-desert.js — Painting V (Coral Reef) and Painting VI (Desert Caravan).
import { makeRng, vgrad, glow, rr, circ, ell, poly, line, star, heart, flower, lantern, grainAndVignette, sparkleField } from './brush.js';

export function paintReef(c, D) {
  vgrad(c, 0, 0, 600, 540, [[0, '#7fd0e8'], [0.35, '#2e8fb8'], [0.75, '#17648c'], [1, '#0e4a6e']]);
  // god rays
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 105;
    poly(c, [[x, 0], [x + 44, 0], [x + 96, 420], [x + 30, 420]], 'rgba(255,255,220,.10)');
  }
  // distant reef silhouettes
  poly(c, [[0, 430], [90, 350], [180, 420], [280, 360], [390, 430], [480, 355], [600, 425], [600, 540], [0, 540]], 'rgba(14,80,110,.55)');
  // sandy floor
  vgrad(c, 0, 462, 600, 78, [[0, '#e8d9a8'], [1, '#cbb37e']]);
  const rng = makeRng(515);
  for (let i = 0; i < 60; i++) ell(c, rng() * 600, 470 + rng() * 62, 3 + rng() * 6, 2, 'rgba(160,130,80,.4)');
  // seaweed forests
  const weed = (x, h, col) => {
    c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 500);
    c.bezierCurveTo(x - 14, 500 - h * 0.4, x + 16, 500 - h * 0.7, x - 4, 500 - h);
    c.stroke();
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(x + 12, 500);
    c.bezierCurveTo(x + 24, 500 - h * 0.35, x + 2, 500 - h * 0.6, x + 14, 500 - h * 0.82);
    c.stroke();
  };
  weed(36, 190, '#1f7a5c'); weed(84, 140, '#2e9e6b'); weed(520, 200, '#1f7a5c'); weed(566, 150, '#2e9e6b');
  weed(238, 96, '#2e9e6b');
  // coral formations
  const branchCoral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, ang, len, w, depth) => {
      if (!depth) { circ(c, bx, by, w * 0.9, col); return; }
      const nx = bx + Math.cos(ang) * len, ny = by + Math.sin(ang) * len;
      c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(nx, ny); c.stroke();
      branch(nx, ny, ang - 0.45, len * 0.78, w * 0.75, depth - 1);
      branch(nx, ny, ang + 0.4, len * 0.8, w * 0.75, depth - 1);
    };
    branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 4);
  };
  branchCoral(140, 496, 1.15, '#ff8a7a');
  branchCoral(462, 500, 1.0, D('coral') ? '#3fd0c9' : '#e88ca0');
  // brain / fan corals + anemone
  const brain = (x, y, r, col) => {
    ell(c, x, y, r, r * 0.72, col);
    c.strokeStyle = 'rgba(120,60,40,.45)'; c.lineWidth = 2.4;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.ellipse(x, y, r * i / 4, r * 0.72 * i / 4, 0, 0, 7); c.stroke(); }
  };
  brain(216, 492, 34, '#f2a65a'); brain(392, 500, 28, '#e88ca0');
  const anemone = (x, y, col) => {
    for (let i = 0; i < 14; i++) {
      const a = Math.PI + (i / 13) * Math.PI;
      line(c, x, y, x + Math.cos(a) * 26, y + Math.sin(a) * 30, col, 5);
      circ(c, x + Math.cos(a) * 27, y + Math.sin(a) * 31, 4, col);
    }
    ell(c, x, y + 4, 20, 9, col);
  };
  anemone(280, 494, '#8b5cf6');
  // starfish (diff: one turns blue)
  star(c, 96, 512, 17, D('starfish') ? '#3f8fe0' : '#ff9d3d');
  circ(c, 96, 512, 4, 'rgba(255,255,255,.6)');
  star(c, 502, 522, 13, '#e88ca0');
  // shells
  for (const [x, y, col] of [[176, 522, '#f6d8e0'], [348, 526, '#ffe9b0'], [440, 514, '#f6d8e0']]) {
    ell(c, x, y, 13, 9, col);
    c.strokeStyle = 'rgba(180,120,110,.6)'; c.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) line(c, x, y + 7, x + i * 6, y - 7, 'rgba(180,120,110,.6)', 1.6);
  }
  // turtle (diff: shell pattern stars vs spots)
  const turtle = (x, y) => {
    ell(c, x - 52, y + 16, 20, 9, '#5d9e6b', 0.6);
    ell(c, x + 48, y + 18, 20, 9, '#5d9e6b', -0.6);
    ell(c, x, y, 56, 40, D('turtle') ? '#7c5cb8' : '#3f8a5c');
    ell(c, x, y - 4, 46, 31, D('turtle') ? '#9378cc' : '#57a873');
    if (D('turtle')) { star(c, x - 20, y - 10, 9, '#ffd94d'); star(c, x + 14, y + 4, 9, '#ffd94d'); star(c, x - 2, y - 22, 7, '#ffd94d'); }
    else { circ(c, x - 20, y - 10, 8, '#2e6b45'); circ(c, x + 14, y + 4, 8, '#2e6b45'); circ(c, x - 2, y - 22, 6, '#2e6b45'); }
    circ(c, x + 66, y - 8, 15, '#6db87f');
    circ(c, x + 71, y - 12, 2.6, '#16302a');
    c.strokeStyle = '#16302a'; c.lineWidth = 2;
    c.beginPath(); c.arc(x + 70, y - 4, 5, 0.2, 1.6); c.stroke();
  };
  turtle(150, 196);
  // jellyfish (diff: repainted violet)
  const jelly = (x, y, col) => {
    glow(c, x, y, 52, 'rgba(255,190,220,.25)');
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, 27, Math.PI, 0); c.closePath(); c.fill();
    ell(c, x, y, 27, 8, col);
    c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(x + i * 10, y + 6);
      c.bezierCurveTo(x + i * 10 - 8, y + 30, x + i * 10 + 8, y + 48, x + i * 10 - 4, y + 74);
      c.stroke();
    }
    circ(c, x - 8, y - 10, 2.6, '#40284a'); circ(c, x + 8, y - 10, 2.6, '#40284a');
  };
  jelly(330, 130, D('jelly') ? '#9b6bff' : '#ff9ec4');
  jelly(516, 210, '#7fd0f0');
  // fish school + hero fish (diff: hero fish colour; diff: one small fish gone)
  const fish = (x, y, s, col, flip = 1) => {
    ell(c, x, y, 20 * s, 11 * s, col);
    poly(c, [[x - 18 * s * flip, y], [x - 32 * s * flip, y - 11 * s], [x - 32 * s * flip, y + 11 * s]], col);
    circ(c, x + 11 * s * flip, y - 2 * s, 2.6 * s, '#16302a');
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4 * s;
    c.beginPath(); c.arc(x + 2 * s * flip, y, 9 * s, -1, 1); c.stroke();
  };
  fish(268, 268, 1.35, D('hero-fish') ? '#3f6bd8' : '#ffb347');
  const school = [[120, 320, '#ff8a7a'], [180, 344, '#ffd94d'], [240, 330, '#7fd0f0'], [330, 348, '#e88ca0'],
    [396, 326, '#7fe0c3'], [452, 350, '#ffd94d'], [150, 384, '#7fd0f0'], [420, 392, '#ff8a7a'], [300, 398, '#ffd94d']];
  school.forEach(([x, y, col], i) => { if (!(D('school-fish') && i === 4)) fish(x, y, 0.72, col, i % 3 === 2 ? -1 : 1); });
  fish(478, 128, 0.9, '#ff8a7a', -1);
  // seahorse (diff: crown missing)
  const seahorse = (x, y) => {
    c.strokeStyle = '#f2b63d'; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y - 44);
    c.bezierCurveTo(x + 22, y - 20, x + 20, y + 16, x - 2, y + 34);
    c.bezierCurveTo(x - 20, y + 48, x - 4, y + 66, x + 10, y + 60);
    c.stroke();
    ell(c, x + 4, y - 52, 15, 12, '#f2b63d', -0.3);
    poly(c, [[x + 16, y - 56], [x + 34, y - 50], [x + 16, y - 44]], '#f2b63d');
    circ(c, x + 8, y - 56, 2.8, '#402810');
    ell(c, x - 12, y - 18, 12, 7, '#ffd94d', -0.7);
    if (!D('seahorse-crown')) { star(c, x - 2, y - 72, 9, '#ffd94d'); }
    c.strokeStyle = 'rgba(160,100,20,.5)'; c.lineWidth = 2.4;
    for (let i = 0; i < 4; i++) line(c, x - 4, y - 30 + i * 18, x + 16, y - 26 + i * 18, 'rgba(160,100,20,.5)', 2.4);
  };
  seahorse(500, 330);
  // anchor + treasure chest (diff: chest gems)
  c.strokeStyle = '#5d6b7a'; c.lineWidth = 9; c.lineCap = 'round';
  line(c, 86, 398, 86, 472, '#5d6b7a', 9);
  c.beginPath(); c.arc(86, 390, 11, 0, 7); c.stroke();
  line(c, 62, 416, 110, 416, '#5d6b7a', 7);
  c.beginPath(); c.arc(86, 440, 34, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  poly(c, [[52, 462], [40, 444], [64, 446]], '#5d6b7a');
  poly(c, [[120, 462], [132, 444], [108, 446]], '#5d6b7a');
  const chest = (x, y) => {
    c.fillStyle = '#7a5230'; rr(c, x - 42, y, 84, 46, 6); c.fill();
    c.fillStyle = '#8a5f38';
    c.beginPath(); c.arc(x, y + 2, 42, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#5d3d22'; c.fillRect(x - 42, y - 3, 84, 7);
    for (const dx of [-28, 28]) { c.fillStyle = '#c9a227'; c.fillRect(x + dx - 5, y - 34, 10, 80); }
    rr(c, x - 10, y - 8, 20, 24, 4); c.fillStyle = '#e8b34b'; c.fill();
    circ(c, x, y + 2, 4.5, '#5d3d22');
    const gem = D('gems') ? '#3fd0c9' : '#e88ca0';
    poly(c, [[x - 28, y - 22], [x - 20, y - 30], [x - 12, y - 22], [x - 20, y - 13]], gem);
    poly(c, [[x + 14, y - 20], [x + 21, y - 27], [x + 28, y - 20], [x + 21, y - 12]], D('gems') ? '#e88ca0' : '#3fd0c9');
  };
  chest(374, 462);
  // bubbles (diff: one bubble cluster gone)
  const bubbles = (x, y, n, seed) => {
    const r2 = makeRng(seed);
    for (let i = 0; i < n; i++) {
      const bx = x + (r2() - 0.5) * 44, by = y - r2() * 90, br = 3 + r2() * 7;
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(bx, by, br, 0, 7); c.stroke();
      circ(c, bx - br * 0.35, by - br * 0.35, br * 0.28, 'rgba(255,255,255,.85)');
    }
  };
  bubbles(226, 190, 9, 3);
  if (!D('bubbles')) bubbles(430, 250, 8, 9);
  bubbles(90, 300, 7, 5);
  // clownfish in anemone (diff: stripes)
  fish(280, 460, 0.62, '#ff8a3d');
  if (!D('clown-stripes')) { c.fillStyle = '#ffffff'; c.fillRect(274, 450, 6, 20); c.fillRect(288, 452, 5, 16); }
  grainAndVignette(c, 600, 540, 29);
}

export function paintDesert(c, D) {
  vgrad(c, 0, 0, 600, 540, [[0, '#2c2a5e'], [0.38, '#8a4a7a'], [0.6, '#e8845c'], [0.72, '#f7c873'], [1, '#e8b878']]);
  sparkleField(c, 600, 210, 71, 70, '#ffe9b0', 0.42);
  glow(c, 300, 328, 170, 'rgba(255,180,90,.55)');
  circ(c, 300, 328, 50, '#ffd98a');
  circ(c, 300, 328, 41, '#ffe9b0');
  if (D('sun-face')) { circ(c, 286, 320, 4, '#c97a3d'); circ(c, 314, 320, 4, '#c97a3d'); c.strokeStyle = '#c97a3d'; c.lineWidth = 3; c.beginPath(); c.arc(300, 330, 14, 0.25, Math.PI - 0.25); c.stroke(); }
  // crescent moon + planet (diff: ringed planet)
  circ(c, 86, 76, 24, '#f7ead0'); circ(c, 98, 68, 21, '#35306a');
  circ(c, 512, 92, 15, '#e8a87a');
  if (D('planet-ring')) { c.strokeStyle = '#ffd9a0'; c.lineWidth = 4; c.beginPath(); c.ellipse(512, 92, 30, 9, -0.35, 0, 7); c.stroke(); }
  // shooting star + distant caravan on the ridge
  line(c, 392, 66, 448, 96, 'rgba(255,240,200,.85)', 3);
  circ(c, 392, 66, 3.4, '#fff3c9');
  c.fillStyle = 'rgba(60,32,64,.55)';
  for (const [cx, cy] of [[120, 352], [168, 358], [210, 350]]) {
    ell(c, cx, cy, 17, 8, 'rgba(60,32,64,.55)');
    ell(c, cx - 4, cy - 8, 8, 6, 'rgba(60,32,64,.55)');
    ell(c, cx + 20, cy - 13, 7, 5, 'rgba(60,32,64,.55)');
    line(c, cx + 12, cy - 4, cx + 18, cy - 12, 'rgba(60,32,64,.55)', 5);
    for (const dx of [-11, 9]) c.fillRect(cx + dx, cy + 5, 3.4, 15);
  }
  // dune layers
  const dune = (y, amp, col, seed) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 540); c.lineTo(0, y);
    for (let x = 0; x <= 600; x += 30) c.lineTo(x, y + Math.sin(x / 130 + seed) * amp);
    c.lineTo(600, 540); c.closePath(); c.fill();
  };
  dune(368, 20, '#d99a68', 1);
  dune(414, 24, '#e8b878', 3);
  dune(470, 20, '#f0c98c', 5);
  // dune crest highlights + ripples
  c.strokeStyle = 'rgba(255,240,210,.5)'; c.lineWidth = 2.4;
  for (const [y, seed] of [[414, 3], [470, 5]]) {
    c.beginPath();
    for (let x = 0; x <= 600; x += 30) { const yy = y + Math.sin(x / 130 + seed) * (y === 414 ? 24 : 20); x ? c.lineTo(x, yy) : c.moveTo(x, yy); }
    c.stroke();
  }
  const rng = makeRng(97);
  c.strokeStyle = 'rgba(190,130,70,.4)'; c.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = rng() * 560, y = 430 + rng() * 96;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 18, y - 5, x + 38, y); c.stroke();
  }
  // ruined arch, left (diff: keystone gem)
  c.fillStyle = '#b98a68';
  c.fillRect(52, 300, 26, 150); c.fillRect(150, 300, 26, 150);
  c.beginPath(); c.arc(114, 302, 62, Math.PI, 0); c.lineTo(176, 302); c.lineTo(150, 302);
  c.arc(114, 302, 36, 0, Math.PI, true); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,80,50,.55)'; c.lineWidth = 2;
  for (let y = 322; y < 446; y += 24) { line(c, 52, y, 78, y, 'rgba(120,80,50,.55)', 2); line(c, 150, y, 176, y, 'rgba(120,80,50,.55)', 2); }
  poly(c, [[114, 228], [126, 244], [114, 262], [102, 244]], D('arch-gem') ? '#3fd0c9' : '#c9a06a');
  ell(c, 114, 456, 84, 10, 'rgba(160,105,55,.4)');
  // oasis pool + palms (diff: dates cluster colour)
  ell(c, 452, 486, 112, 30, '#3fa8b8');
  ell(c, 452, 482, 96, 24, '#6fd0d8');
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.4;
  for (const [x, y, w] of [[392, 484, 56], [452, 494, 72], [486, 476, 40]]) line(c, x, y, x + w, y, 'rgba(255,255,255,.7)', 2.4);
  const palm = (x, y, h, lean, dates) => {
    c.strokeStyle = '#8a5f38'; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h); c.stroke();
    c.strokeStyle = 'rgba(110,70,35,.6)'; c.lineWidth = 2.4;
    for (let i = 1; i < 6; i++) line(c, x + lean * i / 6 - 6, y - h * i / 6, x + lean * i / 6 + 6, y - h * i / 6, 'rgba(110,70,35,.6)', 2.4);
    const tx = x + lean, ty = y - h;
    c.strokeStyle = '#2e8a4f'; c.lineWidth = 6;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.14);
      c.beginPath(); c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + Math.cos(a) * 52, ty - Math.sin(a) * 44, tx + Math.cos(a) * 78, ty - Math.sin(a) * 30 + 26);
      c.stroke();
    }
    if (dates) for (let i = 0; i < 7; i++) circ(c, tx - 10 + (i % 3) * 10, ty + 12 + Math.floor(i / 3) * 10, 5.5, dates);
    circ(c, tx + 14, ty + 10, 6, '#8a5f38'); circ(c, tx - 14, ty + 8, 6, '#8a5f38');
  };
  palm(372, 492, 168, 34, D('dates') ? '#8b5cf6' : '#ff9d3d');
  palm(505, 496, 140, -30, '#ff9d3d');
  // tents with lanterns (diff: tent stripe; diff: flag)
  const tent = (x, y, s, col, stripe) => {
    poly(c, [[x - 62 * s, y], [x + 62 * s, y], [x, y - 78 * s]], col);
    poly(c, [[x - 62 * s, y], [x - 20 * s, y], [x, y - 78 * s]], stripe);
    poly(c, [[x + 20 * s, y], [x + 62 * s, y], [x, y - 78 * s]], stripe);
    poly(c, [[x - 17 * s, y], [x + 17 * s, y], [x, y - 44 * s]], '#3a2440');
    glow(c, x, y - 14 * s, 30 * s, 'rgba(255,190,100,.5)');
    line(c, x, y - 78 * s, x, y - 96 * s, '#6e4f30', 3);
  };
  tent(215, 485, 1, '#e8d9b8', D('tent-stripe') ? '#1f9e8f' : '#c95a4a');
  poly(c, [[215, 389], [239, 396], [215, 404]], D('tent-flag') ? '#ffd94d' : '#e2483d');
  tent(96, 512, 0.78, '#dcc49e', '#7a6ab8');
  lantern(c, 192, 460, 12, '#ffb347', 'rgba(255,170,60,.45)');
  line(c, 192, 500, 192, 448, '#6e4f30', 4);
  // camels (diff: saddle blanket; diff: second camel's bell)
  const camel = (x, y, s, blanket, bell) => {
    ell(c, x, y, 42 * s, 22 * s, '#c9975e');
    ell(c, x - 12 * s, y - 22 * s, 17 * s, 15 * s, '#c9975e');
    ell(c, x + 16 * s, y - 22 * s, 17 * s, 15 * s, '#c9975e');
    rr(c, x - 20 * s, y - 34 * s, 40 * s, 18 * s, 5 * s); c.fillStyle = blanket; c.fill();
    star(c, x, y - 25 * s, 7 * s, '#ffd94d');
    c.strokeStyle = '#c9975e'; c.lineWidth = 13 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 36 * s, y - 12 * s);
    c.quadraticCurveTo(x + 58 * s, y - 34 * s, x + 56 * s, y - 58 * s); c.stroke();
    ell(c, x + 62 * s, y - 62 * s, 14 * s, 9 * s, '#d8a86e', -0.25);
    circ(c, x + 66 * s, y - 65 * s, 2.4 * s, '#402810');
    poly(c, [[x + 52 * s, y - 70 * s], [x + 56 * s, y - 80 * s], [x + 60 * s, y - 69 * s]], '#c9975e');
    for (const dx of [-30, -16, 22, 34]) {
      line(c, x + dx * s, y + 16 * s, x + dx * s, y + 52 * s, '#b98a52', 7 * s);
      ell(c, x + dx * s + 3 * s, y + 54 * s, 8 * s, 3.4 * s, '#a87c48');
    }
    c.strokeStyle = '#a87c48'; c.lineWidth = 5 * s;
    c.beginPath(); c.moveTo(x - 42 * s, y - 8 * s);
    c.quadraticCurveTo(x - 54 * s, y + 14 * s, x - 48 * s, y + 32 * s); c.stroke();
    if (bell) { circ(c, x + 50 * s, y - 38 * s, 6 * s, '#e8b34b'); circ(c, x + 50 * s, y - 35 * s, 2 * s, '#8a5a10'); }
  };
  camel(322, 438, 0.9, D('blanket') ? '#1f9e8f' : '#c93a5e', true);
  camel(452, 400, 0.7, '#7a6ab8', !D('camel-bell'));
  // cactus + desert flowers (diff: cactus flower)
  const cactus = (x, y, s, bloom) => {
    c.fillStyle = '#2e8a5c';
    rr(c, x - 11 * s, y - 78 * s, 22 * s, 78 * s, 11 * s); c.fill();
    rr(c, x - 34 * s, y - 56 * s, 15 * s, 34 * s, 7 * s); c.fill();
    rr(c, x - 34 * s, y - 34 * s, 26 * s, 13 * s, 6 * s); c.fill();
    rr(c, x + 20 * s, y - 66 * s, 15 * s, 40 * s, 7 * s); c.fill();
    rr(c, x + 8 * s, y - 38 * s, 27 * s, 13 * s, 6 * s); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2;
    for (const dx of [-5, 0, 5]) line(c, x + dx * s, y - 72 * s, x + dx * s, y - 8 * s, 'rgba(255,255,255,.35)', 2);
    if (bloom) flower(c, x, y - 84 * s, 8 * s, bloom);
  };
  cactus(566, 452, 1, D('cactus-flower') ? null : '#e88ca0');
  cactus(36, 528, 0.8, '#ffd94d');
  flower(c, 330, 522, 6, '#e88ca0'); flower(c, 352, 530, 5, '#ffffff');
  // jars + carpet by the tent (diff: carpet pattern heart)
  ell(c, 118, 518, 46, 11, '#c93a5e');
  ell(c, 118, 518, 36, 8, '#e88ca0');
  if (D('carpet')) heart(c, 118, 516, 7, '#ffd94d'); else star(c, 118, 518, 8, '#ffd94d');
  const jar = (x, y, s, col) => {
    ell(c, x, y, 15 * s, 19 * s, col);
    c.fillStyle = col; c.fillRect(x - 7 * s, y - 26 * s, 14 * s, 10 * s);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(x, y - 4 * s, 14 * s, 5 * s, 0, 0, Math.PI); c.stroke();
  };
  jar(262, 508, 1, '#b85c3d'); jar(290, 514, 0.75, '#3f7a8c');
  grainAndVignette(c, 600, 540, 37);
}
