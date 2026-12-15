// scenes-harbor-market.js — Painting I (Harbor Dawn) and Painting II (Night Market).
// Each painter draws in a 600x540 box; D(id) is true only on the twin panel,
// where that one detail has been quietly repainted.
import { makeRng, vgrad, glow, rr, circ, ell, poly, line, star, cloud, bird, flower, lantern, cat, grainAndVignette, sparkleField } from './brush.js';

export function paintHarbor(c, D) {
  vgrad(c, 0, 0, 600, 540, [[0, '#2e5f8a'], [0.42, '#e8906f'], [0.62, '#f7c873'], [0.63, '#3d7ea6'], [1, '#1d4e6e']]);
  // rising sun + halo (diff: sun wears a ring on the twin)
  glow(c, 452, 300, 150, 'rgba(255,190,90,.55)');
  circ(c, 452, 300, 44, '#ffd98a');
  circ(c, 452, 300, 36, '#ffe9b0');
  if (D('sun-ring')) { c.strokeStyle = '#ff9d5c'; c.lineWidth = 5; c.beginPath(); c.arc(452, 300, 56, 0, 7); c.stroke(); }
  cloud(c, 130, 84, 1.15, 'rgba(255,214,190,.92)');
  cloud(c, 330, 56, 0.85, 'rgba(255,226,205,.85)');
  cloud(c, 520, 120, 0.95, 'rgba(255,205,180,.8)');
  cloud(c, 220, 150, 0.6, 'rgba(255,220,200,.65)');
  // gulls (diff: one gull vanishes)
  bird(c, 90, 180, 1, '#33475e'); bird(c, 150, 205, 0.8, '#33475e');
  if (!D('gull')) bird(c, 255, 120, 0.9, '#33475e');
  bird(c, 380, 165, 0.75, '#33475e'); bird(c, 540, 210, 0.85, '#33475e');
  // far headland + tiny far lighthouse
  poly(c, [[0, 338], [120, 292], [250, 330], [340, 338], [0, 338]], '#4a6b8a');
  poly(c, [[600, 338], [500, 300], [420, 338]], '#55779a');
  // harbor houses row
  const houses = [
    [18, '#e2725b', '#8a3b2e'], [78, '#f2c14e', '#9c5a24'], [138, '#7fb5a8', '#3f6b62'],
    [198, '#e8e3d5', '#7a6a55'], [258, '#d97b8f', '#8a4257'], [318, '#88a8d8', '#46648f'],
  ];
  houses.forEach(([x, wall, roof], i) => {
    c.fillStyle = wall; c.fillRect(x, 268, 52, 72);
    poly(c, [[x - 5, 270], [x + 57, 270], [x + 26, 240]], roof);
    c.fillStyle = '#5a4632'; c.fillRect(x + 20, 306, 13, 34);
    for (const [wx, wy] of [[8, 282], [32, 282], [8, 306], [34, 306]]) {
      const lit = (i + wx + wy) % 3 === 0 || (D('window') && i === 3 && wx === 32);
      c.fillStyle = lit ? '#ffe08a' : '#33506e';
      c.fillRect(x + wx, wy, 11, 14);
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; c.strokeRect(x + wx, wy, 11, 14);
    }
    if (i % 2 === 0) { c.fillStyle = roof; c.fillRect(x + 38, 244, 8, 16); }
  });
  // main lighthouse on rocks, right (diff: stripes repainted teal)
  poly(c, [[478, 372], [600, 372], [600, 340], [540, 322], [500, 340]], '#5d5a6e');
  poly(c, [[492, 372], [540, 330], [575, 372]], '#6e6a80');
  const stripe = D('lighthouse') ? '#1f9e8f' : '#e2483d';
  for (let i = 0; i < 5; i++) {
    const y = 338 - i * 26, w = 34 - i * 2.4;
    c.fillStyle = i % 2 ? '#f6f1e3' : stripe;
    c.beginPath();
    c.moveTo(545 - w / 2, y); c.lineTo(545 + w / 2, y);
    c.lineTo(545 + (w - 2.4) / 2, y - 26); c.lineTo(545 - (w - 2.4) / 2, y - 26);
    c.closePath(); c.fill();
  }
  c.fillStyle = '#33475e'; c.fillRect(528, 196, 34, 14);
  glow(c, 545, 188, 42, 'rgba(255,230,140,.8)');
  c.fillStyle = '#ffe9a0'; c.fillRect(534, 178, 22, 20);
  poly(c, [[526, 178], [564, 178], [545, 158]], '#33475e');
  circ(c, 545, 154, 4, '#e8b34b');
  // water sparkle + reflections
  const rng = makeRng(41);
  for (let i = 0; i < 130; i++) {
    const y = 348 + rng() * 150, x = rng() * 600;
    c.globalAlpha = 0.15 + rng() * 0.5;
    line(c, x, y, x + 8 + rng() * 26, y, rng() > 0.6 ? '#ffd98a' : '#bfe3f2', 2);
  }
  c.globalAlpha = 1;
  // sailboats (diff: middle sail turns violet; diff: flag on big boat)
  const boat = (x, y, s, hull, sail, flag) => {
    poly(c, [[x - 34 * s, y], [x + 34 * s, y], [x + 24 * s, y + 15 * s], [x - 24 * s, y + 15 * s]], hull);
    line(c, x, y, x, y - 62 * s, '#5a4632', 3 * s);
    poly(c, [[x + 3 * s, y - 60 * s], [x + 3 * s, y - 4 * s], [x + 30 * s, y - 4 * s]], sail);
    poly(c, [[x - 3 * s, y - 52 * s], [x - 3 * s, y - 4 * s], [x - 24 * s, y - 4 * s]], '#f6f1e3');
    if (flag) poly(c, [[x, y - 62 * s], [x + 16 * s, y - 57 * s], [x, y - 51 * s]], flag);
    ell(c, x, y + 22 * s, 34 * s, 4 * s, 'rgba(255,255,255,.25)');
  };
  boat(120, 408, 1, '#8a3b2e', '#f2c14e', D('flag') ? '#1f9e8f' : '#e2483d');
  boat(300, 448, 1.25, '#33506e', D('sail') ? '#8b5cf6' : '#f6f1e3', '#f2c14e');
  boat(468, 416, 0.85, '#3f6b62', '#e88ca0', null);
  // foreground dock with crates, barrels, lanterns, cat
  c.fillStyle = '#6e4f30'; c.fillRect(0, 492, 600, 48);
  c.fillStyle = '#7d5a38';
  for (let x = 0; x < 600; x += 46) c.fillRect(x + 2, 494, 42, 44);
  line(c, 0, 492, 600, 492, '#4a3420', 4);
  const crate = (x, y, s, col) => {
    c.fillStyle = col; c.fillRect(x, y, 40 * s, 34 * s);
    c.strokeStyle = 'rgba(70,45,20,.6)'; c.lineWidth = 2;
    c.strokeRect(x + 2, y + 2, 36 * s, 30 * s);
    line(c, x, y, x + 40 * s, y + 34 * s, 'rgba(70,45,20,.45)', 2);
    line(c, x + 40 * s, y, x, y + 34 * s, 'rgba(70,45,20,.45)', 2);
  };
  crate(28, 458, 1, '#a97c4f'); crate(36, 426, 0.8, '#b98a58');
  crate(500, 460, 0.95, '#a97c4f');
  const barrel = (x, y) => {
    ell(c, x, y + 18, 17, 20, '#8a5a34');
    c.strokeStyle = '#5a3d20'; c.lineWidth = 3;
    for (const dy of [4, 18, 32]) { c.beginPath(); c.ellipse(x, y + dy, 16.5, 5, 0, 0, Math.PI); c.stroke(); }
  };
  barrel(112, 458);
  if (!D('barrel')) barrel(150, 462);
  lantern(c, 205, 452, 13, '#ffb347', 'rgba(255,170,60,.35)');
  line(c, 205, 492, 205, 438, '#4a3420', 4);
  lantern(c, 432, 452, 13, '#ff8a7a', 'rgba(255,140,110,.35)');
  line(c, 432, 492, 432, 438, '#4a3420', 4);
  // bunting between lantern posts (diff: one pennant changes)
  c.strokeStyle = 'rgba(60,40,20,.7)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(205, 440); c.quadraticCurveTo(318, 478, 432, 440); c.stroke();
  const penn = ['#e2483d', '#f2c14e', '#1f9e8f', '#e88ca0', '#88a8d8', '#f2c14e', '#e2483d'];
  penn.forEach((col, i) => {
    const t = (i + 0.5) / penn.length;
    const x = 205 + t * 227, y = 440 + Math.sin(t * Math.PI) * 20;
    poly(c, [[x - 9, y], [x + 9, y], [x, y + 20]], D('bunting') && i === 3 ? '#8b5cf6' : col);
  });
  cat(c, 330, 482, 1, '#3a3a4a', D('cat-bow') ? null : '#e2483d');
  flower(c, 566, 486, 7, '#e88ca0'); flower(c, 584, 496, 6, '#f2c14e');
  grainAndVignette(c, 600, 540, 7);
}

export function paintMarket(c, D) {
  vgrad(c, 0, 0, 600, 540, [[0, '#141b3d'], [0.5, '#2c2a5e'], [0.78, '#5e3560'], [1, '#3a2440']]);
  sparkleField(c, 600, 300, 99, 90, '#ffe9b0', 0.62);
  if (!D('star')) star(c, 508, 62, 11, '#ffe9b0');
  // moon (diff: crescent flips)
  glow(c, 84, 78, 70, 'rgba(255,240,190,.4)');
  circ(c, 84, 78, 30, '#f7ead0');
  circ(c, D('moon') ? 66 : 102, 70, 26, '#1b2148');
  // ferris wheel silhouette behind the rooftops
  c.strokeStyle = 'rgba(24,20,56,.9)'; c.lineWidth = 5;
  c.beginPath(); c.arc(472, 196, 96, 0, 7); c.stroke();
  c.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.4;
    line(c, 472, 196, 472 + Math.cos(a) * 96, 196 + Math.sin(a) * 96, 'rgba(24,20,56,.9)', 3);
    const gx = 472 + Math.cos(a) * 96, gy = 196 + Math.sin(a) * 96;
    glow(c, gx, gy + 8, 20, 'rgba(255,190,100,.30)');
    rr(c, gx - 11, gy, 22, 17, 5); c.fillStyle = ['#e88ca0', '#ffd94d', '#7fe0c3', '#ff8a7a'][i % 4]; c.fill();
  }
  line(c, 472, 196, 430, 330, 'rgba(24,20,56,.9)', 6);
  line(c, 472, 196, 514, 330, 'rgba(24,20,56,.9)', 6);
  circ(c, 472, 196, 9, '#ffd94d');
  // distant rooftops + lit windows
  const rng = makeRng(1234);
  for (let x = -10; x < 600; x += 58) {
    const h = 90 + rng() * 70;
    c.fillStyle = '#1e1c42'; c.fillRect(x, 330 - h, 54, h);
    poly(c, [[x - 4, 330 - h], [x + 58, 330 - h], [x + 27, 300 - h]], '#171536');
    for (let i = 0; i < 8; i++) {
      if (rng() > 0.45) { c.fillStyle = rng() > 0.3 ? '#ffd98a' : '#9fd8e8'; c.fillRect(x + 6 + rng() * 40, 340 - h + rng() * (h - 24), 6, 8); }
    }
  }
  // string lights swooping across (diff: one bulb colour)
  const strings = [[-10, 120, 300, 190, 610, 105], [-10, 205, 300, 268, 610, 190]];
  strings.forEach(([x1, y1, cx, cy, x2, y2], si) => {
    c.strokeStyle = 'rgba(20,14,40,.85)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke();
    const cols = ['#ffb347', '#ff8a7a', '#ffd94d', '#7fe0c3', '#e88ca0'];
    for (let i = 0; i < 15; i++) {
      const t = (i + 0.5) / 15;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
      const col = D('bulb') && si === 0 && i === 7 ? '#8b5cf6' : cols[i % cols.length];
      glow(c, x, y + 9, 17, 'rgba(255,190,100,.30)');
      line(c, x, y, x, y + 5, '#2a2140', 2);
      circ(c, x, y + 10, 5.5, col);
      circ(c, x - 1.6, y + 8, 1.8, 'rgba(255,255,255,.85)');
    }
  });
  // three market stalls
  const stall = (x, awnA, awnB, sign, goods) => {
    c.fillStyle = '#4a3428'; c.fillRect(x, 372, 168, 108);
    c.fillStyle = '#5d4232'; c.fillRect(x + 6, 380, 156, 66);
    // goods shelves
    goods(c, x);
    c.fillStyle = '#6e4f30'; c.fillRect(x - 4, 442, 176, 14);
    line(c, x + 8, 372, x + 8, 300, '#4a3428', 6);
    line(c, x + 160, 372, x + 160, 300, '#4a3428', 6);
    // striped awning with scalloped edge
    for (let i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? awnB : awnA;
      c.beginPath();
      c.moveTo(x - 12 + i * 27.4, 330); c.lineTo(x - 12 + (i + 1) * 27.4, 330);
      c.lineTo(x + 2 + (i + 1) * 24, 292); c.lineTo(x + 2 + i * 24, 292);
      c.closePath(); c.fill();
      circ(c, x + 1 + i * 27.4, 332, 13.5, i % 2 ? awnB : awnA);
    }
    // hanging sign
    c.fillStyle = '#2e2140'; rr(c, x + 58, 338, 52, 30, 6); c.fill();
    c.strokeStyle = '#e8b34b'; c.lineWidth = 2; rr(c, x + 58, 338, 52, 30, 6); c.stroke();
    sign(c, x + 84, 353);
  };
  const fruitGoods = (c2, x) => {
    const cols = D('fruit') ? ['#8b5cf6', '#b18cff', '#7c4dff'] : ['#ff9d5c', '#ffb347', '#ff8a5c'];
    for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++)
      circ(c2, x + 26 + i * 23 + (row ? 10 : 0), 428 - row * 24, 10.5, cols[(i + row) % 3]);
    for (let i = 0; i < 5; i++) circ(c2, x + 30 + i * 27, 388, 9, ['#e2483d', '#7fb069', '#f2c14e'][i % 3]);
  };
  const jarGoods = (c2, x) => {
    for (let i = 0; i < 5; i++) {
      const jx = x + 24 + i * 30;
      rr(c2, jx - 10, 404, 20, 34, 5); c2.fillStyle = ['#e88ca0', '#7fe0c3', '#ffd94d', '#88a8d8', '#ff9d5c'][i]; c2.fill();
      c2.fillStyle = '#7a4a1e'; c2.fillRect(jx - 8, 398, 16, 7);
      circ(c2, jx - 3, 416, 3, 'rgba(255,255,255,.7)');
    }
    for (let i = 0; i < 4; i++) lantern(c2, x + 32 + i * 38, 386, 9, ['#ff8a7a', '#ffb347', '#e88ca0', '#7fe0c3'][i], 'rgba(255,180,90,.22)');
  };
  const toyGoods = (c2, x) => {
    for (let i = 0; i < 4; i++) {
      const tx = x + 30 + i * 38;
      circ(c2, tx, 424, 13, ['#e2483d', '#1f9e8f', '#f2c14e', '#8b5cf6'][i]);
      star(c2, tx, 424, 7, 'rgba(255,255,255,.85)');
    }
    for (let i = 0; i < 3; i++) {
      const bx = x + 40 + i * 46;
      ell(c2, bx, 388, 12, 15, ['#e88ca0', '#88a8d8', '#ffd94d'][i]);
      line(c2, bx, 403, bx + 3, 416, 'rgba(255,255,255,.6)', 1.4);
    }
  };
  stall(14, D('awning') ? '#1f9e8f' : '#e2483d', '#f6f1e3',
    (c2, x, y) => { circ(c2, x - 8, y + 2, 8, '#ffb347'); leafSprigSign(c2, x + 8, y); }, fruitGoods);
  stall(216, '#7c4dff', '#f6f1e3',
    (c2, x, y) => { if (D('sign')) star(c2, x, y, 10, '#ffd94d'); else heartSign(c2, x, y); }, jarGoods);
  stall(418, '#1f7a8c', '#ffd94d',
    (c2, x, y) => { circ(c2, x, y, 9, '#e88ca0'); circ(c2, x - 3, y - 3, 3, 'rgba(255,255,255,.8)'); }, toyGoods);
  // big hanging lanterns (diff: centre lantern repainted)
  line(c, 110, 250, 110, 282, '#2a2140', 2.5);
  lantern(c, 110, 300, 17, '#ff8a7a', 'rgba(255,140,110,.35)');
  line(c, 300, 238, 300, 268, '#2a2140', 2.5);
  lantern(c, 300, 288, 20, D('lantern') ? '#3fd0c9' : '#ffb347', 'rgba(255,180,90,.4)');
  line(c, 492, 250, 492, 282, '#2a2140', 2.5);
  lantern(c, 492, 300, 17, '#e88ca0', 'rgba(232,140,160,.35)');
  // vertical banners between stalls
  for (const [bx, col] of [[196, '#c93a5e'], [398, '#1f7a8c']]) {
    line(c, bx, 286, bx, 452, '#2a2140', 3);
    c.fillStyle = col; rr(c, bx - 13, 300, 26, 92, 6); c.fill();
    star(c, bx, 330, 9, '#ffd94d');
    circ(c, bx, 362, 6, 'rgba(255,255,255,.8)');
    poly(c, [[bx - 13, 392], [bx + 13, 392], [bx, 410]], col);
  }
  // cobbled street, puddle reflections, crates, cat, balloons
  vgrad(c, 0, 480, 600, 60, [[0, '#4a3560'], [1, '#2c1e3e']]);
  const rng2 = makeRng(77);
  c.strokeStyle = 'rgba(255,220,180,.14)'; c.lineWidth = 2;
  for (let i = 0; i < 26; i++) { c.beginPath(); c.ellipse(rng2() * 600, 488 + rng2() * 46, 22 + rng2() * 20, 6, 0, 0, 7); c.stroke(); }
  ell(c, 300, 518, 90, 10, 'rgba(255,180,90,.20)');
  ell(c, 110, 524, 60, 8, 'rgba(255,140,110,.18)');
  c.fillStyle = '#a97c4f'; c.fillRect(196, 486, 38, 32);
  c.strokeStyle = 'rgba(70,45,20,.6)'; c.strokeRect(198, 488, 34, 28);
  circ(c, 206, 484, 8, '#ff9d5c'); circ(c, 222, 482, 8, '#ffb347');
  cat(c, 392, 508, 1.05, '#241f38', D('cat-bow') ? '#ffd94d' : '#e88ca0');
  if (!D('balloon')) {
    ell(c, 556, 452, 15, 19, '#e2483d');
    ell(c, 551, 445, 5, 8, 'rgba(255,255,255,.5)');
    line(c, 556, 471, 548, 500, 'rgba(255,255,255,.65)', 1.6);
  }
  // market-goers silhouettes strolling the street
  const person = (x, y, s2, col) => {
    circ(c, x, y - 34 * s2, 8 * s2, col);
    rr(c, x - 8 * s2, y - 27 * s2, 16 * s2, 30 * s2, 7 * s2); c.fillStyle = col; c.fill();
    line(c, x - 4 * s2, y + 2 * s2, x - 7 * s2, y + 22 * s2, col, 6 * s2);
    line(c, x + 4 * s2, y + 2 * s2, x + 8 * s2, y + 22 * s2, col, 6 * s2);
  };
  person(66, 512, 0.95, 'rgba(22,16,44,.92)');
  person(258, 520, 0.85, 'rgba(22,16,44,.88)');
  person(472, 514, 1.0, 'rgba(22,16,44,.92)');
  grainAndVignette(c, 600, 540, 13);
}

function leafSprigSign(c, x, y) {
  ell(c, x, y - 4, 9, 4.5, '#7fe0c3', -0.6);
  ell(c, x + 2, y + 5, 9, 4.5, '#3fae8a', 0.6);
}
function heartSign(c, x, y) {
  c.fillStyle = '#ff8a7a';
  c.beginPath();
  c.moveTo(x, y + 9);
  c.bezierCurveTo(x - 13, y, x - 6, y - 10, x, y - 3);
  c.bezierCurveTo(x + 6, y - 10, x + 13, y, x, y + 9);
  c.fill();
}
