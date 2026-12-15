// Outdoor paintings — Harbor Dawn, Night Market and Alpine Cabin.
// Each painter takes `has(id)`: false for the original, true for the twin
// where that difference has been applied. Everything else is identical.
import { bird, circle, cloud, curve, ellipse, gradient, line, makeRng, pine, poly, rect, roundRect, star, text } from './brush.js';

export function paintHarbor(ctx, has) {
  gradient(ctx, 0, 0, 600, 380, [[0, '#8ecae6'], [0.55, '#cdeac0'], [1, '#ffe3b3']]);
  circle(ctx, 430, 96, 44, '#ffd166'); circle(ctx, 430, 96, 58, 'rgba(255,209,102,0.25)');
  cloud(ctx, 140, 66, 0.9, 'rgba(255,255,255,0.92)');
  cloud(ctx, 528, 52, 0.7, 'rgba(255,255,255,0.85)');
  if (has('cloud')) cloud(ctx, 342, 88, 1.05, '#ffffff');
  const gull = (x, y, s) => { curve(ctx, x - 18 * s, y, x - 6 * s, y - 10 * s, x, y, '#33526b', 3.5); curve(ctx, x, y, x + 7 * s, y - 10 * s, x + 19 * s, y, '#33526b', 3.5); };
  if (!has('gull')) gull(118, 112, 1.15);
  gull(228, 78, 0.8); gull(282, 146, 0.65); gull(70, 168, 0.7);
  // distant headland + harbour houses
  poly(ctx, [[0, 360], [0, 292], [120, 262], [250, 330], [330, 360]], '#7fb069');
  const house = (x, y, w, h, wall, roof) => {
    rect(ctx, x, y, w, h, wall);
    poly(ctx, [[x - 6, y], [x + w / 2, y - 34], [x + w + 6, y]], roof);
    rect(ctx, x + w / 2 - 9, y + h - 38, 18, 38, '#6b4632');
  };
  house(36, 286, 112, 96, '#fff3d6', '#c75146');
  house(150, 306, 84, 76, '#fde2e4', '#577590');
  // the window that can go dark, centred on its difference
  roundRect(ctx, 74, 300, 36, 36, 4, has('window') ? '#33526b' : '#ffd166');
  line(ctx, 92, 300, 92, 336, '#8a5a44', 3); line(ctx, 74, 318, 110, 318, '#8a5a44', 3);
  roundRect(ctx, 176, 330, 26, 26, 3, '#ffd166'); roundRect(ctx, 116, 344, 22, 22, 3, '#a8dadc');
  // sea
  gradient(ctx, 0, 360, 600, 240, [[0, '#48cae4'], [1, '#0077b6']]);
  const rng = makeRng(41);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = rng() * 580 + 8, y = 378 + rng() * 200, w = 16 + rng() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y); ctx.stroke();
  }
  for (let i = 0; i < 5; i++) ellipse(ctx, 430 + (i % 2 ? 14 : -10), 384 + i * 22, 34 - i * 3, 5, 'rgba(255,209,102,0.5)');
  // sailboat whose sail can change
  line(ctx, 196, 292, 196, 448, '#6b4632', 6);
  poly(ctx, [[202, 306], [202, 424], [266, 424]], has('sail') ? '#2a9d8f' : '#ffffff');
  poly(ctx, [[190, 322], [142, 424], [190, 424]], has('sail') ? '#ffffff' : '#f4a261');
  if (has('sail')) { line(ctx, 204, 348, 232, 348, '#ffffff', 7); line(ctx, 204, 386, 248, 386, '#ffffff', 7); }
  poly(ctx, [[196, 292], [228, 300], [196, 310]], '#e63946');
  poly(ctx, [[128, 448], [282, 448], [252, 482], [156, 482]], '#9c6644');
  rect(ctx, 128, 440, 154, 10, '#7f5539');
  // small fishing boat + buoy
  poly(ctx, [[330, 492], [420, 492], [398, 516], [350, 516]], '#577590');
  line(ctx, 375, 492, 375, 448, '#6b4632', 5);
  poly(ctx, [[375, 448], [402, 486], [375, 486]], '#ffe8d6');
  circle(ctx, 424, 492, 15, '#e63946'); rect(ctx, 409, 486, 30, 9, '#ffffff'); circle(ctx, 424, 472, 6, '#ffd166');
  // lighthouse, repainted in the twin
  poly(ctx, [[452, 600], [470, 452], [548, 452], [576, 600]], '#6c757d');
  poly(ctx, [[482, 452], [490, 196], [526, 196], [534, 452]], '#ffffff');
  const stripe = has('lighthouse') ? '#2a9d8f' : '#e63946';
  poly(ctx, [[488, 252], [528, 252], [530, 302], [486, 302]], stripe);
  poly(ctx, [[485, 352], [531, 352], [533, 402], [483, 402]], stripe);
  rect(ctx, 486, 168, 44, 30, '#ffd166'); poly(ctx, [[480, 168], [508, 138], [536, 168]], '#343a40');
  circle(ctx, 508, 183, 9, '#fff3b0');
  roundRect(ctx, 498, 316, 20, 28, 8, '#33526b');
  // pier foreground
  rect(ctx, 0, 548, 300, 14, '#8a5a44');
  for (let x = 18; x < 300; x += 52) rect(ctx, x, 548, 12, 52, '#6b4632');
  roundRect(ctx, 36, 508, 44, 40, 4, '#c98f5f'); roundRect(ctx, 88, 518, 36, 30, 4, '#b08968');
  circle(ctx, 240, 532, 17, '#e76f51'); circle(ctx, 240, 532, 10, '#ffffff');
}

export function paintMarket(ctx, has) {
  gradient(ctx, 0, 0, 600, 600, [[0, '#191238'], [0.55, '#3a2a6b'], [1, '#5b3a6e']]);
  const rng = makeRng(97);
  for (let i = 0; i < 90; i++) circle(ctx, rng() * 600, rng() * 300, rng() * 1.8 + 0.6, 'rgba(255,255,255,0.85)');
  // moon: full in the original, crescent in the twin
  circle(ctx, 512, 84, 34, '#ffe8a3');
  if (has('moon')) circle(ctx, 532, 74, 30, '#241a4d');
  else { circle(ctx, 500, 74, 6, '#f2d492'); circle(ctx, 524, 96, 5, '#f2d492'); }
  // lantern strings
  const lantern = (x, y, colour, s = 1) => {
    line(ctx, x, y - 26 * s, x, y - 14 * s, '#ffd9a0', 2);
    ellipse(ctx, x, y, 15 * s, 19 * s, colour);
    ellipse(ctx, x, y, 7 * s, 18 * s, 'rgba(255,255,255,0.28)');
    rect(ctx, x - 6 * s, y - 22 * s, 12 * s, 5 * s, '#8a5a44');
    line(ctx, x, y + 19 * s, x, y + 30 * s, '#ffd166', 3);
  };
  curve(ctx, -10, 96, 160, 190, 330, 104, 'rgba(255,217,160,0.7)', 2.5);
  curve(ctx, 270, 92, 440, 180, 610, 96, 'rgba(255,217,160,0.7)', 2.5);
  lantern(58, 138, '#ff8fa3'); lantern(150, 150, has('lantern') ? '#ffd166' : '#ef476f', 1.15);
  lantern(242, 140, '#06d6a0'); lantern(352, 128, '#ff8fa3'); lantern(444, 140, '#4cc9f0');
  // centre banner pole with a changing sign
  rect(ctx, 324, 176, 12, 330, '#6b4632');
  roundRect(ctx, 286, 176, 88, 68, 8, '#7b2d8b');
  if (has('banner')) { circle(ctx, 330, 210, 17, '#ffe8a3'); circle(ctx, 341, 203, 14, '#7b2d8b'); }
  else star(ctx, 330, 210, 20, '#ffd166');
  lantern(330, 282, '#ffd166', 0.9);
  // rooftops behind the stalls
  poly(ctx, [[0, 330], [0, 250], [70, 214], [150, 250], [150, 330]], '#241a4d');
  poly(ctx, [[440, 330], [440, 244], [520, 208], [600, 244], [600, 330]], '#241a4d');
  [[34, 276], [92, 262], [478, 268], [540, 256]].forEach(([x, y]) => roundRect(ctx, x, y, 20, 26, 3, '#ffd166'));
  // left stall: awning, fruit
  rect(ctx, 52, 330, 14, 190, '#6b4632'); rect(ctx, 274, 330, 14, 190, '#6b4632');
  rect(ctx, 60, 318, 220, 152, 'rgba(36,26,77,0.55)');
  const awnA = has('awning') ? '#2a9d8f' : '#e63946', awnB = '#fff3d6';
  for (let i = 0; i < 6; i++) poly(ctx, [[44 + i * 42, 302], [86 + i * 42, 302], [96 + i * 42, 242], [54 + i * 42, 242]], i % 2 ? awnB : awnA);
  for (let i = 0; i < 7; i++) circle(ctx, 58 + i * 38, 310, 7, i % 2 ? '#ffd166' : '#ff8fa3');
  rect(ctx, 44, 470, 252, 22, '#8a5a44'); rect(ctx, 56, 492, 228, 66, '#7f5539');
  const fruit = has('fruit') ? '#95d5b2' : '#fb8500';
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) circle(ctx, 112 + i * 22 + r * 11, 458 - r * 18, 12, fruit);
  for (let i = 0; i < 4; i++) { circle(ctx, 226 + (i % 2) * 24, 458 - Math.floor(i / 2) * 20, 12, '#e63946'); }
  roundRect(ctx, 66, 392, 58, 40, 5, '#c98f5f'); text(ctx, 'TEA', 95, 412, 17, '#5b3a29');
  // right stall: fish sign, jars
  rect(ctx, 372, 330, 14, 190, '#6b4632'); rect(ctx, 540, 330, 14, 190, '#6b4632');
  rect(ctx, 380, 318, 168, 152, 'rgba(36,26,77,0.55)');
  for (let i = 0; i < 5; i++) poly(ctx, [[362 + i * 42, 302], [404 + i * 42, 302], [414 + i * 42, 242], [372 + i * 42, 242]], i % 2 ? '#ffd166' : '#4361ee');
  for (let i = 0; i < 6; i++) circle(ctx, 376 + i * 38, 310, 7, i % 2 ? '#4cc9f0' : '#ffd166');
  roundRect(ctx, 408, 262, 88, 48, 8, '#fff3d6');
  const flip = has('fishsign') ? -1 : 1;
  ctx.save(); ctx.translate(452, 286); ctx.scale(flip, 1);
  ellipse(ctx, -4, 0, 26, 12, '#4cc9f0'); poly(ctx, [[18, 0], [34, -12], [34, 12]], '#4361ee');
  circle(ctx, -16, -3, 3, '#191238'); ctx.restore();
  rect(ctx, 362, 470, 202, 22, '#8a5a44'); rect(ctx, 374, 492, 178, 66, '#7f5539');
  const jar = (x, colour) => { roundRect(ctx, x - 17, 416, 34, 54, 9, colour); rect(ctx, x - 12, 406, 24, 12, '#8a5a44'); ellipse(ctx, x - 6, 434, 5, 14, 'rgba(255,255,255,0.4)'); };
  jar(420, '#ff8fa3'); jar(472, '#ffd166'); if (!has('jars')) jar(524, '#06d6a0');
  // ground + shoppers
  rect(ctx, 0, 558, 600, 42, '#2a1e4f');
  const person = (x, coat, hat) => {
    circle(ctx, x, 500, 13, '#f2c6a0'); poly(ctx, [[x - 17, 558], [x - 10, 514], [x + 10, 514], [x + 17, 558]], coat);
    ellipse(ctx, x, 489, 17, 6, hat);
  };
  person(322, '#e76f51', '#ffd166'); person(96, '#2a9d8f', '#e63946');
}

export function paintAlpine(ctx, has) {
  gradient(ctx, 0, 0, 600, 600, [[0, '#a9d6f5'], [0.5, '#e3f2fd'], [1, '#ffffff']]);
  circle(ctx, 528, 70, 30, '#fff3b0');
  cloud(ctx, 180, 62, 0.8, 'rgba(255,255,255,0.9)'); cloud(ctx, 420, 96, 0.65, 'rgba(255,255,255,0.85)');
  // mountains; a flag can appear on the left peak
  poly(ctx, [[-20, 360], [108, 150], [240, 360]], '#8fa8c8');
  poly(ctx, [[66, 216], [108, 150], [150, 216], [128, 200], [108, 222], [88, 200]], '#ffffff');
  poly(ctx, [[170, 370], [330, 180], [490, 370]], '#7d9bbd');
  poly(ctx, [[282, 238], [330, 180], [378, 238], [352, 220], [330, 244], [306, 220]], '#ffffff');
  if (has('flag')) { line(ctx, 108, 150, 108, 112, '#5b3a29', 4); poly(ctx, [[108, 112], [138, 120], [108, 130]], '#e63946'); }
  pine(ctx, 56, 420, 1.0); pine(ctx, 560, 430, 0.9, '#256d4e');
  // snowfield
  poly(ctx, [[0, 430], [180, 398], [420, 420], [600, 402], [600, 600], [0, 600]], '#f7fbff');
  const rng = makeRng(7);
  for (let i = 0; i < 50; i++) circle(ctx, rng() * 600, 440 + rng() * 150, 1.6, 'rgba(169,214,245,0.8)');
  // cabin
  rect(ctx, 238, 300, 196, 150, '#9c6644');
  for (let y = 322; y < 450; y += 24) line(ctx, 238, y, 434, y, 'rgba(91,58,41,0.55)', 3);
  poly(ctx, [[214, 306], [336, 216], [458, 306]], '#7f5539');
  poly(ctx, [[214, 306], [336, 216], [458, 306], [434, 306], [336, 234], [238, 306]], '#ffffff');
  rect(ctx, 386, 196, 26, 58, '#8d6e63');
  // chimney smoke, thinner in the twin
  const puffs = has('smoke') ? [[398, 168, 13]] : [[398, 168, 14], [388, 140, 18], [404, 112, 23]];
  for (const [x, y, r] of puffs) circle(ctx, x, y, r, 'rgba(255,255,255,0.92)');
  // icicles under the eave
  if (!has('icicles')) for (let i = 0; i < 5; i++) poly(ctx, [[226 + i * 14, 302], [236 + i * 14, 302], [231 + i * 14, 330]], '#bde0fe');
  // cabin window: lit, or curtained in the twin
  roundRect(ctx, 306, 306, 48, 48, 5, has('cabinwindow') ? '#c75146' : '#ffd166');
  if (has('cabinwindow')) { poly(ctx, [[306, 306], [330, 306], [318, 354], [306, 354]], '#e07a5f'); poly(ctx, [[354, 306], [330, 306], [342, 354], [354, 354]], '#e07a5f'); }
  line(ctx, 330, 306, 330, 354, '#5b3a29', 4); line(ctx, 306, 330, 354, 330, '#5b3a29', 4);
  roundRect(ctx, 378, 352, 42, 98, 5, '#5b3a29'); circle(ctx, 410, 402, 4, '#ffd166');
  star(ctx, 399, 330, 13, '#2e7d5b');
  // decorated pine on the right
  pine(ctx, 512, 452, 1.55, '#2e7d5b');
  if (!has('ornaments')) {
    const cols = ['#e63946', '#ffd166', '#4cc9f0', '#ff8fa3'];
    [[512, 306], [486, 352], [538, 356], [496, 402], [530, 408], [512, 382]].forEach(([x, y], i) => circle(ctx, x, y, 8, cols[i % 4]));
    star(ctx, 512, 268, 13, '#ffd166');
  }
  // snowman with a changeable scarf
  circle(ctx, 128, 486, 42, '#ffffff'); circle(ctx, 128, 420, 30, '#ffffff'); circle(ctx, 128, 372, 22, '#ffffff');
  circle(ctx, 120, 366, 3, '#22223b'); circle(ctx, 136, 366, 3, '#22223b');
  poly(ctx, [[128, 372], [152, 377], [128, 380]], '#fb8500');
  const scarf = has('scarf') ? '#7b2d8b' : '#e63946';
  roundRect(ctx, 102, 392, 52, 15, 7, scarf); roundRect(ctx, 140, 402, 15, 38, 6, scarf);
  line(ctx, 100, 424, 62, 398, '#6b4632', 5); line(ctx, 156, 424, 192, 402, '#6b4632', 5);
  circle(ctx, 128, 432, 4, '#343a40'); circle(ctx, 128, 456, 4, '#343a40');
  // fence + bird
  for (let x = 176; x <= 300; x += 31) { rect(ctx, x, 452, 9, 58, '#8a5a44'); poly(ctx, [[x, 452], [x + 4.5, 440], [x + 9, 452]], '#8a5a44'); }
  line(ctx, 172, 472, 314, 472, '#a9744f', 7); line(ctx, 172, 496, 314, 496, '#a9744f', 7);
  if (!has('bird')) bird(ctx, 196, 436, 1.0, '#e63946', '#9d2c3f');
  // sled, repainted in the twin
  const sled = has('sled') ? '#2a9d8f' : '#e63946';
  for (let i = 0; i < 4; i++) roundRect(ctx, 410 + i * 24, 462, 18, 34, 4, sled);
  curve(ctx, 404, 508, 452, 524, 506, 502, '#8a5a44', 6);
  line(ctx, 420, 496, 420, 510, '#8a5a44', 5); line(ctx, 486, 496, 486, 508, '#8a5a44', 5);
  roundRect(ctx, 438, 438, 40, 26, 6, '#ffd166');
}
