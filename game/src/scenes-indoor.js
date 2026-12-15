// Indoor paintings — The Cozy Bakery, Botanical Glasshouse, Clockwork Library.
// Same contract as the outdoor set: has(id) is true only in the twin panel.
import { bird, circle, curve, ellipse, flower, gradient, leaf, line, makeRng, poly, rect, roundRect, star, text } from './brush.js';

export function paintBakery(ctx, has) {
  gradient(ctx, 0, 0, 600, 600, [[0, '#ffe8d6'], [1, '#ffd6ba']]);
  for (let x = 0; x < 600; x += 60) line(ctx, x, 0, x, 470, 'rgba(201,143,95,0.16)', 8);
  rect(ctx, 0, 470, 600, 130, '#b08968');
  for (let x = -40; x < 640; x += 72) line(ctx, x, 600, x + 60, 470, 'rgba(91,58,41,0.35)', 4);
  // hanging lamps; the left shade can change
  const lamp = (x, shade) => {
    line(ctx, x, 0, x, 66, '#6b4632', 4);
    poly(ctx, [[x - 34, 112], [x - 14, 64], [x + 14, 64], [x + 34, 112]], shade);
    circle(ctx, x, 116, 10, '#fff3b0'); circle(ctx, x, 116, 24, 'rgba(255,209,102,0.28)');
  };
  lamp(150, has('lamp') ? '#95d5b2' : '#ff8fa3'); lamp(330, '#ffd166');
  // wall clock telling two times
  circle(ctx, 486, 108, 40, '#fffaf0'); circle(ctx, 486, 108, 40, null);
  ctx.beginPath(); ctx.arc(486, 108, 40, 0, Math.PI * 2); ctx.strokeStyle = '#8a5a44'; ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; circle(ctx, 486 + Math.sin(a) * 31, 108 - Math.cos(a) * 31, 2.4, '#8a5a44'); }
  const hourA = has('clock') ? 2.6 : 0.9, minA = has('clock') ? 5.4 : 3.6;
  line(ctx, 486, 108, 486 + Math.sin(hourA) * 20, 108 - Math.cos(hourA) * 20, '#343a40', 6);
  line(ctx, 486, 108, 486 + Math.sin(minA) * 29, 108 - Math.cos(minA) * 29, '#343a40', 4);
  circle(ctx, 486, 108, 4, '#e63946');
  // menu board + window
  roundRect(ctx, 372, 196, 150, 96, 8, '#33526b'); text(ctx, 'MENU', 447, 220, 22, '#ffd166');
  for (let i = 0; i < 3; i++) { line(ctx, 394, 246 + i * 16, 470, 246 + i * 16, 'rgba(255,255,255,0.75)', 4); circle(ctx, 492, 246 + i * 16, 4, '#ffd166'); }
  roundRect(ctx, 36, 150, 104, 128, 10, '#bde0fe'); line(ctx, 88, 150, 88, 278, '#8a5a44', 6); line(ctx, 36, 214, 140, 214, '#8a5a44', 6);
  circle(ctx, 62, 180, 15, '#ffd166'); ellipse(ctx, 112, 252, 30, 12, '#95d5b2');
  // bread shelves; one loaf can vanish
  const loaf = (x, y, colour = '#e0a458') => { ellipse(ctx, x, y, 30, 17, colour); curve(ctx, x - 14, y - 8, x - 6, y - 14, x, y - 7, '#b08968', 3); curve(ctx, x + 2, y - 9, x + 10, y - 14, x + 16, y - 7, '#b08968', 3); };
  rect(ctx, 160, 206, 190, 10, '#8a5a44'); rect(ctx, 160, 282, 190, 10, '#8a5a44');
  loaf(196, 188); loaf(262, 188, '#c98f5f'); loaf(322, 188);
  rect(ctx, 88, 256, 84, 9, '#8a5a44');
  if (!has('loaf')) loaf(128, 238);
  loaf(200, 264, '#d9a05b'); loaf(268, 264); loaf(324, 264, '#e7bc91');
  // counter with the berry cake
  rect(ctx, 150, 402, 300, 20, '#8a5a44'); rect(ctx, 164, 422, 272, 92, '#a9744f');
  roundRect(ctx, 190, 448, 64, 44, 6, '#ffe8d6'); roundRect(ctx, 346, 448, 64, 44, 6, '#ffe8d6');
  line(ctx, 300, 402, 300, 372, '#6c757d', 6); ellipse(ctx, 300, 404, 62, 10, '#ced4da');
  roundRect(ctx, 248, 338, 104, 36, 8, '#fff0f3'); roundRect(ctx, 262, 312, 76, 30, 8, '#ffc2d1');
  const berry = has('cake') ? '#4361ee' : '#e63946';
  [272, 292, 312, 330].forEach((x) => { circle(ctx, x, 308, 9, berry); leaf(ctx, x - 2, 300, 0.45, -0.7, '#2e7d5b'); });
  [258, 282, 306, 330, 348].forEach((x) => circle(ctx, x, 340, 6, '#ff8fa3'));
  // jars + till on the counter
  roundRect(ctx, 176, 356, 34, 46, 8, '#ffd166'); roundRect(ctx, 392, 356, 34, 46, 8, '#95d5b2');
  roundRect(ctx, 478, 368, 62, 46, 6, '#577590'); roundRect(ctx, 490, 342, 38, 30, 5, '#bde0fe'); text(ctx, '5', 509, 357, 19, '#33526b');
  // plant that can bloom, cat that can lose its bow
  poly(ctx, [[56, 486], [112, 486], [102, 540], [66, 540]], '#c75146');
  for (let i = 0; i < 7; i++) leaf(ctx, 84, 484, 1.15, -2.6 + i * 0.42, i % 2 ? '#2e7d5b' : '#40916c');
  if (has('plant')) { flower(ctx, 62, 438, 13, '#ff8fa3'); flower(ctx, 104, 446, 11, '#ffd166'); flower(ctx, 84, 424, 12, '#c77dff'); }
  ellipse(ctx, 468, 486, 52, 30, '#f4a261'); circle(ctx, 468, 440, 30, '#f4a261');
  poly(ctx, [[446, 422], [440, 394], [462, 410]], '#f4a261'); poly(ctx, [[490, 422], [496, 394], [474, 410]], '#f4a261');
  poly(ctx, [[448, 418], [444, 402], [458, 410]], '#ffc2d1'); poly(ctx, [[488, 418], [492, 402], [478, 410]], '#ffc2d1');
  circle(ctx, 456, 438, 4, '#22223b'); circle(ctx, 480, 438, 4, '#22223b');
  curve(ctx, 462, 452, 468, 457, 474, 452, '#9d4e2e', 3);
  curve(ctx, 516, 492, 556, 470, 548, 428, '#f4a261', 13);
  for (let i = 0; i < 3; i++) line(ctx, 438 + i * 8, 476, 438 + i * 8, 496, '#d97b3f', 5);
  if (!has('catbow')) { poly(ctx, [[468, 412], [444, 398], [446, 424]], '#e63946'); poly(ctx, [[468, 412], [492, 398], [490, 424]], '#e63946'); circle(ctx, 468, 412, 7, '#c9184a'); }
  text(ctx, 'BAKERY', 255, 150, 30, '#9d4e2e');
}

export function paintGlasshouse(ctx, has) {
  gradient(ctx, 0, 0, 600, 600, [[0, '#d8f3dc'], [0.6, '#fefae0'], [1, '#e9f5db']]);
  // glass dome: arches and panes, one pane can turn amber
  ctx.strokeStyle = 'rgba(64,145,108,0.65)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(300, 470, 120 + i * 62, Math.PI, Math.PI * 2); ctx.stroke(); }
  for (let i = 0; i <= 6; i++) { const a = Math.PI + i / 6 * Math.PI; line(ctx, 300, 470, 300 + Math.cos(a) * 368, 470 + Math.sin(a) * 368, 'rgba(64,145,108,0.45)', 4); }
  if (has('pane')) poly(ctx, [[330, 52], [392, 80], [374, 144], [324, 114]], 'rgba(255,183,3,0.38)');
  circle(ctx, 96, 76, 26, '#ffd166');
  rect(ctx, 0, 470, 600, 130, '#b7e4c7');
  ellipse(ctx, 300, 548, 230, 42, '#95d5b2');
  // hanging plant that can flower
  line(ctx, 150, 0, 150, 92, '#6b4632', 4);
  poly(ctx, [[116, 96], [184, 96], [170, 140], [130, 140]], '#c98f5f');
  for (let i = 0; i < 8; i++) leaf(ctx, 150, 100, 1.0, 0.4 + i * 0.36, i % 2 ? '#2e7d5b' : '#52b788');
  curve(ctx, 126, 132, 112, 176, 128, 206, '#40916c', 4); curve(ctx, 176, 132, 192, 172, 180, 202, '#40916c', 4);
  if (has('hanging')) { flower(ctx, 128, 128, 12, '#ff8fa3'); flower(ctx, 172, 122, 11, '#c77dff'); flower(ctx, 150, 152, 10, '#ffd166'); }
  // butterfly with changeable wings
  const wing = has('butterfly') ? '#9d4edd' : '#fb8500', wing2 = has('butterfly') ? '#c77dff' : '#ffb703';
  ellipse(ctx, 430, 138, 24, 15, wing, -0.6); ellipse(ctx, 474, 138, 24, 15, wing, 0.6);
  ellipse(ctx, 434, 164, 18, 12, wing2, 0.5); ellipse(ctx, 470, 164, 18, 12, wing2, -0.5);
  ellipse(ctx, 452, 150, 6, 20, '#343a40');
  curve(ctx, 450, 132, 438, 116, 428, 112, '#343a40', 3); curve(ctx, 454, 132, 466, 116, 476, 112, '#343a40', 3);
  // palm + monstera sides
  curve(ctx, 56, 470, 66, 340, 92, 250, '#8a5a44', 13);
  for (let i = 0; i < 6; i++) leaf(ctx, 92, 250, 2.4, -2.9 + i * 0.55, i % 2 ? '#2e7d5b' : '#40916c');
  curve(ctx, 548, 470, 540, 360, 520, 286, '#8a5a44', 11);
  for (let i = 0; i < 5; i++) leaf(ctx, 520, 286, 2.0, -2.7 + i * 0.6, i % 2 ? '#40916c' : '#52b788');
  // fountain with a bird that can leave
  ellipse(ctx, 300, 448, 96, 24, '#90e0ef'); ellipse(ctx, 300, 442, 96, 22, '#caf0f8');
  poly(ctx, [[282, 442], [318, 442], [310, 372], [290, 372]], '#ced4da');
  ellipse(ctx, 300, 372, 46, 13, '#e9ecef');
  curve(ctx, 300, 330, 262, 356, 252, 398, 'rgba(72,202,228,0.85)', 5);
  curve(ctx, 300, 330, 338, 356, 348, 398, 'rgba(72,202,228,0.85)', 5);
  line(ctx, 300, 372, 300, 330, '#adb5bd', 8); circle(ctx, 300, 326, 9, '#90e0ef');
  if (!has('fountainbird')) bird(ctx, 300, 306, 0.95, '#4cc9f0', '#4361ee');
  // rose bush, white in the twin
  ellipse(ctx, 120, 452, 62, 44, '#2e7d5b'); ellipse(ctx, 88, 428, 38, 30, '#40916c'); ellipse(ctx, 154, 430, 38, 30, '#40916c');
  const rose = has('roses') ? '#ffffff' : '#ff5d8f';
  [[92, 428], [126, 414], [152, 442], [108, 458], [140, 470]].forEach(([x, y]) => flower(ctx, x, y, 13, rose, '#ffd166'));
  // bench with a changeable cushion
  rect(ctx, 392, 414, 128, 14, '#8a5a44'); rect(ctx, 402, 428, 12, 52, '#6b4632'); rect(ctx, 498, 428, 12, 52, '#6b4632');
  roundRect(ctx, 404, 382, 104, 34, 12, has('cushion') ? '#4361ee' : '#ff8fa3');
  if (has('cushion')) for (let i = 0; i < 4; i++) star(ctx, 426 + i * 24, 399, 8, '#ffd166');
  else for (let i = 0; i < 4; i++) line(ctx, 424 + i * 24, 386, 424 + i * 24, 412, 'rgba(255,255,255,0.65)', 5);
  rect(ctx, 396, 340, 120, 11, '#a9744f'); rect(ctx, 396, 362, 120, 11, '#a9744f');
  rect(ctx, 398, 334, 10, 82, '#8a5a44'); rect(ctx, 504, 334, 10, 82, '#8a5a44');
  // striped pot, watering can, mushrooms
  poly(ctx, [[262, 470], [338, 470], [326, 540], [274, 540]], '#e07a5f');
  if (!has('potstripe')) rect(ctx, 268, 492, 64, 14, '#fff3d6');
  for (let i = 0; i < 6; i++) leaf(ctx, 300, 470, 1.25, -2.8 + i * 0.5, i % 2 ? '#40916c' : '#2e7d5b');
  flower(ctx, 272, 428, 12, '#c77dff'); flower(ctx, 326, 434, 11, '#ff8fa3');
  const can = has('can') ? '#e76f51' : '#2a9d8f';
  roundRect(ctx, 446, 456, 64, 48, 10, can);
  poly(ctx, [[510, 466], [548, 442], [556, 454], [514, 486]], can);
  curve(ctx, 446, 466, 420, 478, 446, 498, can, 9);
  circle(ctx, 552, 446, 9, '#8a5a44');
  const mushroom = (x, y, s) => { rect(ctx, x - 6 * s, y, 12 * s, 20 * s, '#fff3d6'); ctx.beginPath(); ctx.arc(x, y, 20 * s, Math.PI, 0); ctx.fillStyle = '#e63946'; ctx.fill(); circle(ctx, x - 8 * s, y - 9 * s, 3.5 * s, '#fff'); circle(ctx, x + 7 * s, y - 13 * s, 3 * s, '#fff'); };
  mushroom(66, 524, 1); mushroom(104, 536, 0.75);
  if (has('mushrooms')) mushroom(84, 500, 0.9);
  const rng = makeRng(23);
  for (let i = 0; i < 26; i++) flower(ctx, 30 + rng() * 540, 512 + rng() * 72, 6, ['#ff8fa3', '#ffd166', '#c77dff'][i % 3]);
}

export function paintLibrary(ctx, has) {
  gradient(ctx, 0, 0, 600, 600, [[0, '#3d2c54'], [1, '#241a38']]);
  rect(ctx, 0, 486, 600, 114, '#4a3226');
  for (let x = 0; x < 600; x += 76) line(ctx, x, 486, x - 30, 600, 'rgba(0,0,0,0.3)', 4);
  // arched window with stars; one star can appear
  roundRect(ctx, 36, 52, 104, 168, 48, '#191238');
  const rng = makeRng(59);
  for (let i = 0; i < 22; i++) circle(ctx, 48 + rng() * 80, 66 + rng() * 140, 1.7, '#ffe8a3');
  circle(ctx, 112, 92, 17, '#ffe8a3'); circle(ctx, 122, 86, 14, '#191238');
  if (has('star')) star(ctx, 84, 108, 15, '#ffd166');
  line(ctx, 88, 52, 88, 220, '#6b4632', 6); line(ctx, 36, 140, 140, 140, '#6b4632', 6);
  // bookshelves: rows of spines, one spine changes
  const shelf = (x, y, w, seed, special) => {
    rect(ctx, x, y + 64, w, 10, '#6b4632');
    const r = makeRng(seed); let bx = x + 4;
    const cols = ['#e63946', '#4361ee', '#2a9d8f', '#ffd166', '#9d4edd', '#fb8500', '#4cc9f0'];
    while (bx < x + w - 18) {
      const bw = 13 + r() * 10, bh = 44 + r() * 18;
      const isSpecial = special && bx > x + w / 2 - 12 && bx < x + w / 2 + 4;
      rect(ctx, bx, y + 64 - bh, bw, bh, isSpecial ? (has('bookspine') ? '#2a9d8f' : '#e63946') : cols[Math.floor(r() * cols.length)]);
      line(ctx, bx + 3, y + 64 - bh + 8, bx + bw - 3, y + 64 - bh + 8, 'rgba(255,255,255,0.6)', 2.5);
      bx += bw + 3;
    }
  };
  shelf(164, 196, 196, 11, false); shelf(164, 292, 196, 12, false);
  shelf(52, 196, 196, 13, true);
  shelf(372, 196, 196, 14, false); shelf(52, 292, 150, 15, false);
  // great clock
  circle(ctx, 300, 128, 58, '#f4e3c1');
  ctx.beginPath(); ctx.arc(300, 128, 58, 0, Math.PI * 2); ctx.strokeStyle = '#b08945'; ctx.lineWidth = 10; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; circle(ctx, 300 + Math.sin(a) * 46, 128 - Math.cos(a) * 46, 3, '#6b4632'); }
  const hA = has('bigclock') ? 5.8 : 0.2, mA = has('bigclock') ? 2.2 : 0.0;
  line(ctx, 300, 128, 300 + Math.sin(hA) * 30, 128 - Math.cos(hA) * 30, '#343a40', 8);
  line(ctx, 300, 128, 300 + Math.sin(mA) * 43, 128 - Math.cos(mA) * 43, '#343a40', 5);
  circle(ctx, 300, 128, 6, '#b08945');
  circle(ctx, 300, 212, 16, '#b08945'); line(ctx, 300, 186, 300, 198, '#b08945', 5);
  // owl on a perch, glasses optional
  line(ctx, 448, 286, 524, 286, '#6b4632', 8);
  ellipse(ctx, 484, 244, 34, 42, '#9c6644'); ellipse(ctx, 484, 258, 22, 28, '#e6ccb2');
  poly(ctx, [[458, 212], [466, 192], [478, 208]], '#9c6644'); poly(ctx, [[510, 212], [502, 192], [490, 208]], '#9c6644');
  circle(ctx, 470, 232, 13, '#fff'); circle(ctx, 498, 232, 13, '#fff');
  circle(ctx, 470, 232, 6, '#22223b'); circle(ctx, 498, 232, 6, '#22223b');
  poly(ctx, [[484, 244], [476, 252], [492, 252]], '#fb8500');
  if (!has('owl')) {
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(470, 232, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(498, 232, 16, 0, Math.PI * 2); ctx.stroke();
    line(ctx, 486, 232, 482, 232, '#ffd166', 4);
  }
  // ladder with a book on a step
  line(ctx, 388, 486, 428, 252, '#a9744f', 9); line(ctx, 430, 486, 464, 252, '#a9744f', 9);
  for (let i = 0; i < 6; i++) line(ctx, 394 + i * 6, 452 - i * 38, 436 + i * 6, 452 - i * 38, '#c98f5f', 7);
  if (!has('ladderbook')) { roundRect(ctx, 392, 282, 34, 24, 3, '#4361ee'); line(ctx, 409, 282, 409, 306, '#ffd166', 4); }
  // globe, redrawn in the twin
  line(ctx, 112, 486, 112, 440, '#6b4632', 8); ellipse(ctx, 112, 490, 38, 9, '#6b4632');
  circle(ctx, 112, 392, 46, '#4cc9f0');
  const land = has('globe') ? '#fb8500' : '#2a9d8f';
  ellipse(ctx, 92, 372, 22, 15, land, -0.4); ellipse(ctx, 130, 404, 18, 22, land, 0.4); ellipse(ctx, 96, 420, 13, 9, land);
  if (has('globe')) ellipse(ctx, 132, 364, 12, 9, land);
  ctx.beginPath(); ctx.arc(112, 392, 52, 0.4, 2.4); ctx.strokeStyle = '#b08945'; ctx.lineWidth = 5; ctx.stroke();
  // desk, lamp, candle, gear, rug
  rect(ctx, 196, 452, 300, 16, '#6b4632'); rect(ctx, 212, 468, 14, 40, '#5b3a29'); rect(ctx, 466, 468, 14, 40, '#5b3a29');
  roundRect(ctx, 248, 424, 72, 14, 3, '#e63946'); roundRect(ctx, 258, 410, 54, 14, 3, '#4361ee');
  line(ctx, 392, 452, 392, 404, '#343a40', 7);
  poly(ctx, [[362, 404], [376, 366], [408, 366], [422, 404]], has('desk lamp') ? '#ffb703' : '#2a9d8f');
  circle(ctx, 392, 408, 22, has('desk lamp') ? 'rgba(255,183,3,0.35)' : 'rgba(42,157,143,0.3)');
  rect(ctx, 198, 438, 16, 34, '#fff3d6');
  if (!has('candle')) { ellipse(ctx, 206, 424, 8, 14, '#ffb703'); ellipse(ctx, 206, 428, 4, 8, '#fff3b0'); circle(ctx, 206, 430, 24, 'rgba(255,183,3,0.25)'); }
  const gearColour = has('gear') ? '#c97b4a' : '#b08945';
  ctx.save(); ctx.translate(492, 430);
  for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); roundRect(ctx, -8, -48, 16, 22, 4, gearColour); }
  ctx.restore();
  circle(ctx, 492, 430, 34, gearColour); circle(ctx, 492, 430, 15, '#241a38'); circle(ctx, 492, 430, 7, '#6b4632');
  ellipse(ctx, 300, 536, 170, 44, '#7b2d8b'); ellipse(ctx, 300, 536, 140, 34, '#9d4edd');
  if (has('rug')) poly(ctx, [[300, 500], [330, 536], [300, 572], [270, 536]], '#ffd166');
  else star(ctx, 300, 536, 26, '#ffd166');
}
