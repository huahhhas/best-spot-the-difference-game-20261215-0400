// scenes-alpine-glass.js — Painting III (Alpine Cabin) and Painting IV (Botanical Glasshouse).
import { makeRng, vgrad, glow, rr, circ, ell, poly, line, star, pine, flower, leafSprig, lantern, grainAndVignette, sparkleField } from './brush.js';

export function paintAlpine(c, D) {
  vgrad(c, 0, 0, 600, 540, [[0, '#101c3f'], [0.45, '#274b73'], [0.72, '#7fb5c9'], [1, '#dceef5']]);
  sparkleField(c, 600, 260, 55, 80, '#ffffff', 0.55);
  // aurora ribbons
  for (let band = 0; band < 3; band++) {
    c.beginPath();
    for (let x = 0; x <= 600; x += 20) {
      const y = 62 + band * 26 + Math.sin(x / 95 + band) * 22;
      x ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    for (let x = 600; x >= 0; x -= 20) c.lineTo(x, 104 + band * 26 + Math.sin(x / 95 + band) * 22);
    c.closePath();
    c.fillStyle = ['rgba(90,255,190,.20)', 'rgba(110,200,255,.16)', 'rgba(190,140,255,.13)'][band];
    c.fill();
  }
  glow(c, 516, 84, 62, 'rgba(255,240,200,.45)');
  circ(c, 516, 84, 26, '#f7ead0');
  circ(c, 506, 78, 5, '#e3d3ae'); circ(c, 526, 94, 4, '#e3d3ae');
  // mountain ranges
  const range = (base, peaks, col, snowCol) => {
    poly(c, [[0, base], ...peaks, [600, base]], col);
    for (const [px, py] of peaks) if (py < base - 60)
      poly(c, [[px - 26, py + 34], [px, py], [px + 26, py + 34], [px + 10, py + 26], [px, py + 36], [px - 12, py + 25]], snowCol);
  };
  range(340, [[70, 210], [170, 150], [280, 225], [390, 140], [500, 215], [575, 175]], '#3d5a80', '#eaf6fb');
  range(392, [[40, 300], [150, 238], [260, 315], [370, 245], [480, 320], [570, 272]], '#2c4767', '#dceef5');
  // pine forest bands
  const rng = makeRng(31);
  for (let i = 0; i < 26; i++) pine(c, rng() * 600, 372 + rng() * 26, 52 + rng() * 40, '#1e3d33', 'rgba(240,250,255,.75)');
  // snow field + frozen lake
  vgrad(c, 0, 388, 600, 152, [[0, '#eef7fb'], [1, '#c4dcea']]);
  ell(c, 420, 492, 168, 40, '#a8d4e8');
  ell(c, 420, 488, 150, 33, '#bfe2f2');
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2;
  for (const [x, y, w] of [[330, 486, 70], [420, 500, 96], [470, 478, 54]]) line(c, x, y, x + w, y + 4, 'rgba(255,255,255,.75)', 2.4);
  // cabin (diff: window goes dark; diff: smoke puff missing)
  c.fillStyle = '#7a5230'; c.fillRect(92, 356, 168, 104);
  c.fillStyle = '#8a5f38';
  for (let y = 364; y < 456; y += 15) c.fillRect(92, y, 168, 3);
  poly(c, [[76, 362], [276, 362], [176, 292]], '#5d3d22');
  poly(c, [[76, 362], [276, 362], [252, 340], [100, 340]], '#f2f9fc');
  poly(c, [[140, 318], [212, 318], [176, 292]], '#f2f9fc');
  c.fillStyle = '#6e6a80'; c.fillRect(222, 300, 20, 42);
  c.fillStyle = '#f2f9fc'; c.fillRect(219, 295, 26, 8);
  const smoke = [[232, 282, 10], [240, 262, 13], [252, 240, 16]];
  smoke.forEach(([x, y, r], i) => { if (!(D('smoke') && i === 2)) circ(c, x, y, r, 'rgba(240,246,250,.85)'); });
  c.fillStyle = '#4a3420'; rr(c, 158, 398, 36, 62, 4); c.fill();
  circ(c, 186, 430, 3.4, '#e8b34b');
  // wreath on door (diff: berries vanish)
  c.strokeStyle = '#2e6b4f'; c.lineWidth = 7;
  c.beginPath(); c.arc(176, 416, 13, 0, 7); c.stroke();
  if (!D('wreath')) for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    circ(c, 176 + Math.cos(a) * 13, 416 + Math.sin(a) * 13, 3, '#e2483d');
  }
  const win = (x, y, lit) => {
    glow(c, x + 16, y + 16, 34, lit ? 'rgba(255,200,100,.4)' : 'rgba(0,0,0,0)');
    c.fillStyle = lit ? '#ffd98a' : '#33506e'; c.fillRect(x, y, 32, 32);
    c.strokeStyle = '#4a3420'; c.lineWidth = 3; c.strokeRect(x, y, 32, 32);
    line(c, x + 16, y, x + 16, y + 32, '#4a3420', 2.4);
    line(c, x, y + 16, x + 32, y + 16, '#4a3420', 2.4);
    c.fillStyle = '#f2f9fc'; c.fillRect(x - 3, y - 6, 38, 7);
  };
  win(112, 384, true);
  win(212, 384, !D('window'));
  lantern(c, 80, 402, 11, '#ffb347', 'rgba(255,170,60,.4)');
  line(c, 80, 460, 80, 390, '#4a3420', 4);
  // wood pile + sled (diff: sled repainted)
  for (let i = 0; i < 6; i++) {
    const x = 278 + (i % 3) * 17, y = 442 - Math.floor(i / 3) * 15;
    circ(c, x, y, 8, '#a97c4f'); circ(c, x, y, 4.5, '#c9a06a');
  }
  const sledCol = D('sled') ? '#1f9e8f' : '#e2483d';
  c.strokeStyle = sledCol; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(316, 486); c.lineTo(386, 486); c.quadraticCurveTo(402, 486, 400, 470); c.stroke();
  line(c, 330, 486, 330, 468, '#8a5f38', 4); line(c, 372, 486, 372, 468, '#8a5f38', 4);
  c.fillStyle = sledCol; rr(c, 318, 458, 72, 11, 5); c.fill();
  // snowman (diff: scarf colour; diff: carrot nose flips up)
  circ(c, 512, 468, 30, '#ffffff'); circ(c, 512, 420, 21, '#ffffff'); circ(c, 512, 388, 15, '#ffffff');
  ell(c, 512, 494, 34, 7, 'rgba(140,180,205,.5)');
  circ(c, 507, 384, 2.2, '#22222e'); circ(c, 517, 384, 2.2, '#22222e');
  poly(c, D('nose') ? [[512, 390], [512, 372], [518, 390]] : [[512, 388], [534, 392], [512, 395]], '#ff8a3d');
  c.fillStyle = D('scarf') ? '#8b5cf6' : '#e2483d';
  rr(c, 494, 398, 36, 10, 5); c.fill();
  rr(c, 520, 404, 11, 30, 5); c.fill();
  circ(c, 512, 424, 3, '#22222e'); circ(c, 512, 438, 3, '#22222e');
  line(c, 494, 420, 466, 398, '#6e4f30', 4); line(c, 530, 420, 556, 402, '#6e4f30', 4);
  // deer at the treeline (diff: one antler missing)
  const deer = (x, y, s) => {
    ell(c, x, y, 30 * s, 17 * s, '#9c6b42');
    poly(c, [[x + 22 * s, y - 8 * s], [x + 38 * s, y - 34 * s], [x + 48 * s, y - 30 * s], [x + 34 * s, y - 2 * s]], '#9c6b42');
    ell(c, x + 46 * s, y - 34 * s, 11 * s, 8 * s, '#b07d4f', -0.4);
    circ(c, x + 50 * s, y - 37 * s, 2 * s, '#22222e');
    c.strokeStyle = '#6e4f30'; c.lineWidth = 3 * s; c.lineCap = 'round';
    const antler = (dx) => {
      c.beginPath(); c.moveTo(x + dx * s, y - 42 * s);
      c.lineTo(x + (dx - 4) * s, y - 60 * s);
      c.moveTo(x + (dx - 2) * s, y - 52 * s); c.lineTo(x + (dx - 12) * s, y - 58 * s);
      c.moveTo(x + (dx - 3) * s, y - 57 * s); c.lineTo(x + (dx + 5) * s, y - 66 * s);
      c.stroke();
    };
    antler(40);
    if (!D('antler')) antler(48);
    for (const dx of [-20, -10, 16, 26]) line(c, x + dx * s, y + 12 * s, x + dx * s, y + 38 * s, '#8a5f38', 4.4 * s);
    circ(c, x - 30 * s, y - 6 * s, 6 * s, '#f2f9fc');
  };
  deer(330, 404, 0.92);
  // foreground pines framing (diff: star on the tall pine)
  pine(c, 34, 540, 210, '#17382c', 'rgba(240,250,255,.8)');
  pine(c, 572, 540, 190, '#17382c', 'rgba(240,250,255,.8)');
  if (D('pine-star')) star(c, 34, 322, 13, '#ffd94d');
  else star(c, 572, 342, 13, '#ffd94d');
  // footprints in snow (diff: trail ends early)
  c.fillStyle = 'rgba(140,180,205,.65)';
  const steps = D('prints') ? 4 : 7;
  for (let i = 0; i < steps; i++) ell(c, 196 + i * 17, 492 + (i % 2) * 9, 6, 3.4, 'rgba(140,180,205,.65)', 0.3);
  // falling snow
  const rng2 = makeRng(2024);
  c.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 120; i++) circ(c, rng2() * 600, rng2() * 540, 1 + rng2() * 2.4, 'rgba(255,255,255,.8)');
  grainAndVignette(c, 600, 540, 19);
}

export function paintGlasshouse(c, D) {
  vgrad(c, 0, 0, 600, 540, [[0, '#bfe8d8'], [0.5, '#e6f5df'], [1, '#cfe8c0']]);
  glow(c, 300, 90, 190, 'rgba(255,246,190,.65)');
  circ(c, 300, 78, 34, '#fff3b0');
  // glass dome arcs + panes
  c.strokeStyle = 'rgba(90,140,130,.55)'; c.lineWidth = 3;
  for (const rx of [120, 200, 280, 360]) { c.beginPath(); c.ellipse(300, 470, rx, 430, 0, Math.PI, 2 * Math.PI); c.stroke(); }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i * Math.PI) / 8;
    line(c, 300, 470, 300 + Math.cos(a) * 370, 470 + Math.sin(a) * 440, 'rgba(90,140,130,.4)', 2.4);
  }
  c.fillStyle = 'rgba(255,255,255,.16)';
  poly(c, [[120, 60], [210, 30], [150, 300], [70, 320]], 'rgba(255,255,255,.15)');
  poly(c, [[430, 40], [490, 70], [520, 280], [470, 300]], 'rgba(255,255,255,.12)');
  // distant tree silhouettes through glass
  const rng = makeRng(64);
  for (let i = 0; i < 14; i++) {
    const x = rng() * 600, y = 330 + rng() * 40, r = 34 + rng() * 40;
    circ(c, x, y - r, r, 'rgba(90,160,110,.35)');
    c.fillStyle = 'rgba(90,120,90,.4)'; c.fillRect(x - 4, y - r, 8, r);
  }
  // lush layered planting
  const bush = (x, y, r, col) => {
    for (const [dx, dy, rr2] of [[0, 0, r], [-r * 0.7, r * 0.25, r * 0.7], [r * 0.7, r * 0.25, r * 0.75], [0, -r * 0.45, r * 0.72]])
      circ(c, x + dx, y + dy, rr2, col);
  };
  bush(70, 400, 62, '#2e7d4f'); bush(160, 430, 52, '#37955f');
  bush(530, 400, 62, '#2e7d4f'); bush(440, 432, 50, '#37955f');
  bush(300, 452, 44, '#2e7d4f');
  // monstera leaves + sprigs
  const monstera = (x, y, s, col, flip = 1) => {
    ell(c, x, y, 30 * s, 38 * s, col, 0.5 * flip);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2;
    line(c, x - 16 * s * flip, y + 30 * s, x + 14 * s * flip, y - 32 * s, 'rgba(255,255,255,.35)', 2);
    for (let i = 0; i < 4; i++) line(c, x, y + 18 * s - i * 13 * s, x + (i % 2 ? 24 : -22) * s * flip, y + 8 * s - i * 13 * s, 'rgba(20,70,40,.35)', 3);
  };
  monstera(96, 330, 1.15, '#1f7a4d'); monstera(504, 330, 1.15, '#1f7a4d', -1);
  monstera(196, 392, 0.85, '#2e9e63'); monstera(404, 392, 0.85, '#2e9e63', -1);
  leafSprig(c, 150, 470, 1.3, '#2e9e63'); leafSprig(c, 456, 470, 1.3, '#2e9e63', -1);
  leafSprig(c, 250, 486, 1.1, '#37955f'); leafSprig(c, 352, 486, 1.1, '#37955f', -1);
  // hanging pots (diff: one pot repainted)
  const pot = (x, y, col, bloom) => {
    line(c, x, 60, x, y - 16, 'rgba(90,110,90,.7)', 2);
    poly(c, [[x - 20, y - 16], [x + 20, y - 16], [x + 13, y + 16], [x - 13, y + 16]], col);
    c.fillStyle = col; c.fillRect(x - 22, y - 22, 44, 9);
    for (let i = -2; i <= 2; i++) leafSprig(c, x + i * 9, y - 18, 0.75, '#2e9e63', i < 0 ? -1 : 1);
    flower(c, x - 12, y - 44, 6, bloom); flower(c, x + 13, y - 50, 6, bloom);
  };
  pot(128, 190, '#c96f4a', '#e88ca0');
  pot(472, 190, D('pot') ? '#7c4dff' : '#c96f4a', '#ffd94d');
  pot(300, 150, '#3f7a8c', '#ff9d5c');
  // stone path + flower beds (diff: bed of tulips changes colour)
  poly(c, [[262, 540], [338, 540], [318, 448], [282, 448]], '#d8cdb4');
  c.strokeStyle = 'rgba(140,125,95,.6)'; c.lineWidth = 2;
  for (let i = 0; i < 5; i++) line(c, 268 + i * 3, 528 - i * 19, 332 - i * 3, 528 - i * 19, 'rgba(140,125,95,.55)', 2);
  if (D('path-heart')) { c.fillStyle = '#e88ca0'; c.beginPath(); c.moveTo(300, 508); c.bezierCurveTo(286, 494, 294, 482, 300, 490); c.bezierCurveTo(306, 482, 314, 494, 300, 508); c.fill(); }
  const bed = (x0, cols) => {
    ell(c, x0 + 70, 502, 86, 30, '#5d8a4a');
    const r2 = makeRng(x0);
    for (let i = 0; i < 22; i++) {
      const x = x0 + 8 + r2() * 124, y = 486 + r2() * 30;
      line(c, x, y + 12, x, y, '#2e7d4f', 2);
      flower(c, x, y - 3, 5.5, cols[i % cols.length]);
    }
  };
  bed(18, D('tulips') ? ['#8b5cf6', '#b18cff', '#7c4dff'] : ['#e2483d', '#ff8a7a', '#e88ca0']);
  bed(442, ['#ffd94d', '#ff9d5c', '#f2c14e']);
  // fountain centre (diff: top droplet jet missing)
  ell(c, 300, 448, 74, 17, '#9db8b0');
  ell(c, 300, 442, 66, 14, '#bfe8f2');
  c.fillStyle = '#8aa89e'; c.fillRect(290, 382, 20, 58);
  ell(c, 300, 384, 42, 10, '#9db8b0');
  ell(c, 300, 380, 36, 8, '#bfe8f2');
  c.strokeStyle = 'rgba(120,200,235,.9)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const dx of [-30, -16, 16, 30]) {
    c.beginPath(); c.moveTo(300, 372);
    c.quadraticCurveTo(300 + dx, 344, 300 + dx * 1.7, 440); c.stroke();
  }
  if (!D('jet')) { c.beginPath(); c.moveTo(300, 372); c.quadraticCurveTo(300, 322, 300, 300); c.stroke(); circ(c, 300, 294, 5, '#7fd0f0'); }
  circ(c, 300, 368, 8, '#8aa89e');
  for (let i = 0; i < 12; i++) circ(c, 252 + (i * 37) % 96, 436 + (i % 3) * 5, 2.4, 'rgba(255,255,255,.9)');
  // parrot on a branch (diff: wing repainted)
  line(c, 404, 262, 540, 238, '#6e4f30', 7);
  leafSprig(c, 520, 244, 1.1, '#2e9e63', -1); leafSprig(c, 430, 258, 0.9, '#37955f');
  const parrot = (x, y) => {
    ell(c, x, y, 17, 26, '#e2483d', 0.25);
    circ(c, x + 12, y - 26, 13, '#e2483d');
    circ(c, x + 12, y - 26, 8, '#f6f1e3');
    poly(c, [[x + 22, y - 30], [x + 34, y - 24], [x + 21, y - 18]], '#f2c14e');
    circ(c, x + 14, y - 28, 2.4, '#22222e');
    ell(c, x - 3, y + 2, 11, 19, D('parrot-wing') ? '#1f9e8f' : '#2e6bd8', 0.35);
    poly(c, [[x - 8, y + 22], [x + 2, y + 22], [x - 6, y + 66]], '#2e6bd8');
    poly(c, [[x + 2, y + 22], [x + 10, y + 20], [x + 8, y + 58]], '#e2483d');
  };
  parrot(472, 232);
  // butterflies + bee (diff: one butterfly gone; diff: bee stripes)
  const butterfly = (x, y, col) => {
    ell(c, x - 11, y - 6, 12, 8, col, -0.6); ell(c, x + 11, y - 6, 12, 8, col, 0.6);
    ell(c, x - 9, y + 7, 9, 6, col, 0.5); ell(c, x + 9, y + 7, 9, 6, col, -0.5);
    ell(c, x, y, 3, 11, '#33334a');
    line(c, x, y - 10, x - 8, y - 19, '#33334a', 1.6); line(c, x, y - 10, x + 8, y - 19, '#33334a', 1.6);
  };
  butterfly(168, 262, '#8b5cf6');
  if (!D('butterfly')) butterfly(392, 300, '#ff9d5c');
  butterfly(238, 200, '#e88ca0');
  const bee = (x, y) => {
    ell(c, x, y, 13, 10, '#ffd94d');
    c.fillStyle = '#33334a';
    c.fillRect(x - 6, y - 9, 5, 18);
    if (!D('bee')) c.fillRect(x + 3, y - 9, 5, 18);
    ell(c, x - 2, y - 13, 9, 5, 'rgba(255,255,255,.75)', -0.5);
    circ(c, x + 11, y - 2, 2, '#22222e');
  };
  bee(108, 452);
  // watering can + sign (diff: sign flower)
  c.fillStyle = D('watering-can') ? '#c93a5e' : '#3f7a8c'; rr(c, 528, 478, 40, 30, 6); c.fill();
  line(c, 528, 486, 506, 472, D('watering-can') ? '#c93a5e' : '#3f7a8c', 6); circ(c, 504, 470, 6, D('watering-can') ? '#c93a5e' : '#3f7a8c');
  c.strokeStyle = D('watering-can') ? '#c93a5e' : '#3f7a8c'; c.lineWidth = 4;
  c.beginPath(); c.arc(548, 478, 14, Math.PI, 2 * Math.PI); c.stroke();
  c.fillStyle = '#7a5230'; c.fillRect(206, 452, 6, 34);
  c.fillStyle = '#a97c4f'; rr(c, 182, 428, 54, 28, 5); c.fill();
  flower(c, 209, 442, D('sign') ? 9 : 6, D('sign') ? '#8b5cf6' : '#e2483d');
  // scattered blooms in bushes
  const r3 = makeRng(808);
  for (let i = 0; i < 30; i++) {
    const x = r3() * 600, y = 360 + r3() * 130;
    if (Math.abs(x - 300) < 80 && y > 420) continue;
    flower(c, x, y, 4.5, ['#e88ca0', '#ffd94d', '#ffffff', '#ff9d5c'][i % 4]);
  }
  grainAndVignette(c, 600, 540, 23);
}
