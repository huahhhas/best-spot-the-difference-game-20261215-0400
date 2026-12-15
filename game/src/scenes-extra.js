// Grand Tour paintings VII–VIII — Coral Reef and Desert Caravan.
// Same contract as the other painters: has(id) is true only in the twin,
// and every difference circle in levels.js sits on the thing that changed.
import { bird, circle, cloud, curve, ellipse, flower, glow, gradient, leaf, line, makeRng, poly, rect, roundRect, shadow, star, text } from './brush.js';

export function paintReef(ctx, has) {
  gradient(ctx, 0, 0, 600, 600, [[0, '#37b6c9'], [0.45, '#12809a'], [1, '#074b66']]);
  // god-rays from the surface
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[40 + i * 128, 0], [104 + i * 128, 0], [196 + i * 128, 600], [96 + i * 128, 600]],
      'rgba(190,242,255,0.10)');
  }
  const rng = makeRng(131);
  for (let i = 0; i < 70; i++) circle(ctx, rng() * 600, rng() * 520, 1 + rng() * 2.2, 'rgba(255,255,255,0.35)');
  // distant reef silhouettes + sand
  poly(ctx, [[0, 470], [0, 380], [90, 340], [180, 400], [260, 470]], 'rgba(6,60,84,0.55)');
  poly(ctx, [[600, 470], [600, 360], [510, 330], [430, 410], [360, 470]], 'rgba(6,60,84,0.5)');
  gradient(ctx, 0, 472, 600, 128, [[0, '#f2dfae'], [1, '#dfc084']]);
  for (let i = 0; i < 46; i++) ellipse(ctx, rng() * 600, 486 + rng() * 104, 8 + rng() * 20, 2.6, 'rgba(180,140,80,0.35)');
  // kelp forests at both edges
  const kelp = (x, h, tone) => {
    for (let i = 0; i < 4; i++) {
      curve(ctx, x + i * 14 - 20, 520, x + i * 18 - 34, 520 - h * 0.55, x + i * 12 - 16, 520 - h, tone, 9);
      leaf(ctx, x + i * 12 - 16, 520 - h + 26, 0.9, -0.8 + i * 0.4, tone);
    }
  };
  kelp(38, 300, '#1d7a5f'); kelp(566, 262, '#17634e');
  // turtle cruising top-left; its shell is repainted in the twin
  shadow(ctx, 152, 206, 66, 12, 0.16);
  ellipse(ctx, 96, 168, 30, 13, '#57a773', 0.7); ellipse(ctx, 196, 172, 30, 13, '#57a773', -0.7);
  ellipse(ctx, 148, 150, 62, 44, has('turtle') ? '#7b5ea7' : '#2e7d5b');
  ellipse(ctx, 148, 150, 48, 33, has('turtle') ? '#9d7bc0' : '#40916c');
  const shellMark = has('turtle') ? '#ffd166' : '#95d5b2';
  [[124, 132], [152, 124], [176, 140], [134, 160], [164, 164]].forEach(([x, y]) =>
    has('turtle') ? star(ctx, x, y, 11, shellMark) : circle(ctx, x, y, 10, shellMark));
  circle(ctx, 218, 138, 17, '#74c69d'); circle(ctx, 224, 134, 3.4, '#123524');
  curve(ctx, 226, 146, 232, 150, 238, 146, '#2e7d5b', 3);
  // bubble trail that can vanish
  if (!has('bubbles')) {
    [[386, 128, 9], [374, 104, 12], [392, 80, 15], [378, 54, 10], [400, 108, 7]].forEach(([x, y, r]) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(220,248,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
      circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.85)');
    });
  }
  // jellyfish, pink here and violet in the twin
  const jelly = has('jelly') ? '#9d4edd' : '#ff8fab';
  glow(ctx, 486, 128, 74, has('jelly') ? 'rgba(157,78,221,0.30)' : 'rgba(255,143,171,0.30)');
  ctx.beginPath(); ctx.arc(486, 128, 38, Math.PI, 0); ctx.fillStyle = jelly; ctx.fill();
  ellipse(ctx, 486, 128, 38, 10, jelly);
  circle(ctx, 470, 104, 7, 'rgba(255,255,255,0.55)'); circle(ctx, 498, 112, 5, 'rgba(255,255,255,0.45)');
  for (let i = 0; i < 6; i++) {
    const x = 458 + i * 11;
    curve(ctx, x, 134, x + (i % 2 ? 12 : -12), 168, x, 204, jelly, 5);
  }
  circle(ctx, 476, 118, 3.4, '#3a1030'); circle(ctx, 496, 118, 3.4, '#3a1030');
  curve(ctx, 480, 126, 486, 131, 492, 126, '#3a1030', 3);
  // school of fish; the leader changes colour
  const fish = (x, y, s, colour, flip = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
    ellipse(ctx, 0, 0, 26 * s, 13 * s, colour);
    poly(ctx, [[22 * s, 0], [40 * s, -14 * s], [40 * s, 14 * s]], colour);
    circle(ctx, -14 * s, -3 * s, 3.4 * s, '#0b2b3a');
    curve(ctx, -4 * s, -10 * s, 2 * s, 0, -4 * s, 10 * s, 'rgba(255,255,255,0.65)', 3.4 * s);
    ctx.restore();
  };
  fish(318, 216, 1.25, has('leader') ? '#4361ee' : '#ffb703');
  fish(248, 252, 0.85, '#ff8fa3'); fish(386, 258, 0.9, '#4cc9f0');
  fish(292, 288, 0.7, '#95d5b2'); fish(150, 262, 0.75, '#ffd166');
  fish(452, 300, 0.8, '#ff8fa3', -1);
  // branching coral left; one branch turns teal
  const coralBranch = (x, y, s, colour) => {
    curve(ctx, x, y, x - 8 * s, y - 46 * s, x - 26 * s, y - 78 * s, colour, 13 * s);
    curve(ctx, x, y, x + 4 * s, y - 52 * s, x + 2 * s, y - 96 * s, colour, 13 * s);
    curve(ctx, x, y, x + 16 * s, y - 40 * s, x + 34 * s, y - 66 * s, colour, 12 * s);
    circle(ctx, x - 26 * s, y - 80 * s, 9 * s, colour);
    circle(ctx, x + 2 * s, y - 98 * s, 9 * s, colour);
    circle(ctx, x + 34 * s, y - 68 * s, 8 * s, colour);
  };
  shadow(ctx, 96, 452, 62, 13);
  coralBranch(92, 446, 1.05, has('coral') ? '#2ec4b6' : '#ff6b9d');
  coralBranch(548, 470, 0.8, '#fb8500');
  coralBranch(238, 486, 0.62, '#ff8fa3');
  // brain coral + tube sponges
  circle(ctx, 348, 416, 28, '#c77dff');
  for (let i = 0; i < 4; i++) curve(ctx, 328, 400 + i * 11, 348, 393 + i * 11, 368, 400 + i * 11, 'rgba(90,40,140,0.55)', 4);
  poly(ctx, [[552, 512], [556, 462], [570, 462], [574, 512]], '#ffd166');
  ellipse(ctx, 563, 462, 8, 4, '#b08945');
  // seahorse that turns around
  ctx.save(); ctx.translate(528, 322); ctx.scale(has('seahorse') ? -1 : 1, 1);
  curve(ctx, 0, -44, 30, -20, 16, 22, '#ffb703', 17);
  curve(ctx, 16, 22, -16, 44, 4, 62, '#ffb703', 13);
  circle(ctx, -2, -50, 16, '#ffb703');
  poly(ctx, [[-14, -54], [-40, -46], [-14, -40]], '#fb8500');
  star(ctx, 2, -70, 11, '#fb8500');
  circle(ctx, -6, -54, 3.6, '#5b3a29');
  ellipse(ctx, 20, -18, 15, 8, '#ffd166', -0.7);
  for (let i = 0; i < 4; i++) line(ctx, 2 + i * 3, -30 + i * 16, 22 + i * 2, -26 + i * 16, 'rgba(180,110,20,0.6)', 3.4);
  ctx.restore();
  // sunken anchor; its rope is gone in the twin
  shadow(ctx, 196, 486, 58, 12);
  line(ctx, 196, 384, 196, 470, '#5d6d7e', 13);
  line(ctx, 158, 402, 234, 402, '#5d6d7e', 11);
  curve(ctx, 146, 436, 168, 482, 196, 478, '#5d6d7e', 13);
  curve(ctx, 246, 436, 224, 482, 196, 478, '#5d6d7e', 13);
  poly(ctx, [[146, 436], [128, 414], [160, 412]], '#5d6d7e');
  poly(ctx, [[246, 436], [264, 414], [232, 412]], '#5d6d7e');
  ctx.beginPath(); ctx.arc(196, 374, 15, 0, Math.PI * 2);
  ctx.strokeStyle = '#7d8fa3'; ctx.lineWidth = 8; ctx.stroke();
  if (!has('anchor')) {
    curve(ctx, 196, 362, 238, 330, 262, 372, '#c9a86a', 7);
    curve(ctx, 262, 372, 240, 398, 218, 392, '#c9a86a', 7);
  }
  // anemone that blooms purple, with a clownfish tenant
  shadow(ctx, 512, 500, 52, 11);
  ellipse(ctx, 512, 472, 46, 24, has('anemone') ? '#7b2d8b' : '#2a9d8f');
  for (let i = 0; i < 11; i++) {
    const x = 476 + i * 7.4;
    curve(ctx, x, 462, x + (i % 2 ? 9 : -9), 432, x + (i % 3 - 1) * 8, 414,
      has('anemone') ? '#c77dff' : '#57cc99', 7);
    circle(ctx, x + (i % 3 - 1) * 8, 412, 5.4, has('anemone') ? '#e0aaff' : '#b7e4c7');
  }
  fish(512, 436, 0.62, '#fb8500');
  // giant clam; the pearl turns to gold
  shadow(ctx, 308, 540, 78, 14);
  poly(ctx, [[238, 516], [308, 448], [378, 516], [352, 540], [264, 540]], '#9d7bc0');
  poly(ctx, [[252, 512], [308, 466], [364, 512]], '#cdb4e6');
  for (let i = 0; i < 5; i++) line(ctx, 308, 462, 252 + i * 28, 526, 'rgba(90,50,140,0.4)', 4);
  ellipse(ctx, 308, 522, 66, 24, '#7b5ea7');
  glow(ctx, 308, 486, 52, has('pearl') ? 'rgba(255,183,3,0.45)' : 'rgba(255,255,255,0.4)');
  circle(ctx, 308, 486, 24, has('pearl') ? '#ffb703' : '#fff8ec');
  circle(ctx, 300, 478, 8, 'rgba(255,255,255,0.9)');
  star(ctx, 330, 462, 9, '#ffffff');
  // starfish that changes colour, plus shells
  shadow(ctx, 104, 548, 44, 10);
  star(ctx, 104, 522, 34, has('starfish') ? '#4361ee' : '#fb8500');
  circle(ctx, 104, 522, 8, has('starfish') ? '#90e0ef' : '#ffd166');
  [[196, 548], [420, 562], [556, 548]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.arc(x, y, 15, Math.PI, 0); ctx.fillStyle = '#ffc2d1'; ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 7, y - 14, 'rgba(200,110,150,0.6)', 2.6);
  });
  // treasure chest; the gems change
  shadow(ctx, 452, 576, 66, 12);
  roundRect(ctx, 398, 512, 108, 56, 8, '#7f5539');
  ctx.beginPath(); ctx.arc(452, 512, 54, Math.PI, 0); ctx.fillStyle = '#9c6644'; ctx.fill();
  rect(ctx, 398, 508, 108, 12, '#5b3a29');
  [416, 452, 488].forEach((x) => rect(ctx, x - 6, 466, 12, 102, '#b08945'));
  roundRect(ctx, 440, 514, 24, 30, 5, '#ffd166'); circle(ctx, 452, 528, 5, '#5b3a29');
  const gem = has('chest') ? '#06d6a0' : '#ef476f';
  [[420, 500], [452, 492], [484, 500]].forEach(([x, y], i) =>
    poly(ctx, [[x, y - 13], [x + 11, y], [x, y + 13], [x - 11, y]], i === 1 ? '#ffd166' : gem));
  for (let i = 0; i < 7; i++) circle(ctx, 404 + i * 16, 578, 7, '#ffd166');
}

export function paintDesert(ctx, has) {
  gradient(ctx, 0, 0, 600, 420, [[0, '#5b3a8e'], [0.45, '#c7517a'], [0.78, '#ff9e6b'], [1, '#ffd9a0']]);
  const rng = makeRng(173);
  for (let i = 0; i < 46; i++) circle(ctx, rng() * 600, rng() * 190, 1 + rng() * 1.8, 'rgba(255,255,255,0.75)');
  if (has('firststar')) { glow(ctx, 92, 88, 46, 'rgba(255,232,163,0.5)'); star(ctx, 92, 88, 19, '#ffe8a3'); }
  else star(ctx, 92, 88, 7, 'rgba(255,232,163,0.55)');
  // low sun with a halo, birds crossing it
  glow(ctx, 300, 330, 190, 'rgba(255,190,90,0.5)');
  circle(ctx, 300, 330, 66, '#ffd166'); circle(ctx, 300, 330, 54, '#ffe3a3');
  const gull = (x, y, s) => {
    curve(ctx, x - 17 * s, y, x - 6 * s, y - 10 * s, x, y, '#4a2c5a', 3.6);
    curve(ctx, x, y, x + 7 * s, y - 10 * s, x + 18 * s, y, '#4a2c5a', 3.6);
  };
  if (!has('birds')) gull(392, 108, 1.2);
  gull(452, 148, 0.85); gull(330, 76, 0.7); gull(520, 84, 0.62);
  // layered dunes
  poly(ctx, [[0, 420], [0, 340], [170, 300], [360, 356], [600, 316], [600, 420]], '#e8a06a');
  poly(ctx, [[0, 480], [0, 404], [220, 368], [430, 424], [600, 392], [600, 480]], '#dd8a52');
  gradient(ctx, 0, 440, 600, 160, [[0, '#f0b27a'], [1, '#d97f45']]);
  for (let i = 0; i < 34; i++) curve(ctx, rng() * 560, 452 + rng() * 132, 30 + rng() * 560, 446 + rng() * 132,
    60 + rng() * 540, 454 + rng() * 132, 'rgba(160,90,40,0.28)', 3);
  // oasis pond with palms (left)
  shadow(ctx, 128, 478, 104, 18, 0.18);
  ellipse(ctx, 128, 462, 104, 34, '#2a9d8f'); ellipse(ctx, 128, 458, 92, 28, '#48cae4');
  ellipse(ctx, 96, 452, 34, 9, 'rgba(255,255,255,0.5)');
  [[72, 466], [168, 470], [128, 476]].forEach(([x, y]) => ellipse(ctx, x, y, 16, 6, '#40916c'));
  flower(ctx, 168, 466, 8, '#ff8fa3');
  if (has('pondduck')) {
    ellipse(ctx, 128, 442, 24, 14, '#fff8ec'); circle(ctx, 148, 430, 11, '#fff8ec');
    poly(ctx, [[157, 430], [172, 435], [157, 439]], '#fb8500');
    circle(ctx, 151, 427, 2.8, '#343a40'); ellipse(ctx, 122, 440, 13, 7, '#e6ccb2', -0.3);
    ellipse(ctx, 128, 458, 34, 7, 'rgba(255,255,255,0.45)');
  }
  const palm = (x, y, s, lean) => {
    curve(ctx, x, y, x + lean * 26 * s, y - 96 * s, x + lean * 52 * s, y - 168 * s, '#8a5a44', 15 * s);
    for (let i = 0; i < 7; i++) {
      const a = -2.9 + i * 0.5;
      curve(ctx, x + lean * 52 * s, y - 168 * s,
        x + lean * 52 * s + Math.cos(a) * 62 * s, y - 168 * s + Math.sin(a) * 44 * s - 16 * s,
        x + lean * 52 * s + Math.cos(a) * 98 * s, y - 168 * s + Math.sin(a) * 62 * s + 22 * s,
        i % 2 ? '#2e7d5b' : '#40916c', 8 * s);
    }
    return [x + lean * 52 * s, y - 168 * s];
  };
  const crown = palm(66, 452, 1.06, 1);
  palm(228, 462, 0.72, -1);
  // coconuts ripen on the tall palm
  const nut = has('coconuts') ? '#fb8500' : '#6b8f3e';
  [[-14, 16], [4, 24], [20, 14]].forEach(([dx, dy]) => circle(ctx, crown[0] + dx, crown[1] + dy, 11, nut));
  // caravan lantern post
  line(ctx, 196, 410, 196, 300, '#5b3a29', 8);
  curve(ctx, 196, 300, 220, 292, 232, 306, '#5b3a29', 7);
  glow(ctx, 196, 322, 44, has('lanternpost') ? 'rgba(76,201,240,0.4)' : 'rgba(255,183,3,0.42)');
  roundRect(ctx, 180, 300, 32, 44, 8, has('lanternpost') ? '#4cc9f0' : '#ffb703');
  rect(ctx, 176, 294, 40, 9, '#5b3a29'); rect(ctx, 176, 342, 40, 9, '#5b3a29');
  star(ctx, 196, 322, 10, '#fff8ec');
  // big striped tent (right); flag + stripes can change
  shadow(ctx, 478, 462, 112, 16);
  poly(ctx, [[386, 456], [478, 282], [570, 456]], '#f4e3c1');
  const stripeA = has('tentstripe') ? '#4361ee' : '#c75146';
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[478, 282], [410 + i * 34, 456], [438 + i * 34, 456]], i % 2 ? stripeA : 'rgba(201,143,95,0.35)');
  }
  poly(ctx, [[448, 456], [478, 372], [508, 456]], '#5b3a29');
  poly(ctx, [[478, 372], [508, 456], [528, 456], [492, 380]], '#e8cfa8');
  line(ctx, 478, 282, 478, 222, '#5b3a29', 6);
  if (has('tentflag')) poly(ctx, [[478, 222], [522, 238], [478, 254]], '#2a9d8f');
  else { rect(ctx, 478, 222, 42, 26, '#c75146'); star(ctx, 499, 235, 9, '#ffd166'); }
  line(ctx, 386, 456, 352, 486, '#8a5a44', 3.4); line(ctx, 570, 456, 600, 486, '#8a5a44', 3.4);
  // camel with a changeable saddle blanket (centre)
  shadow(ctx, 308, 478, 96, 15);
  ellipse(ctx, 308, 392, 78, 42, '#d9a05b');
  ellipse(ctx, 282, 356, 34, 30, '#d9a05b'); ellipse(ctx, 336, 356, 34, 30, '#c98f4e');
  curve(ctx, 372, 378, 410, 330, 404, 292, '#d9a05b', 30);
  ellipse(ctx, 410, 284, 30, 17, '#d9a05b', -0.35);
  circle(ctx, 420, 278, 4, '#4a2c1a'); ellipse(ctx, 394, 266, 9, 13, '#c98f4e', -0.4);
  curve(ctx, 428, 294, 438, 300, 446, 296, '#8a5a44', 4);
  [[258, 424], [292, 430], [330, 430], [360, 422]].forEach(([x, y]) => {
    line(ctx, x, y, x - 4, 474, '#a9744f', 17); ellipse(ctx, x - 2, 478, 14, 6, '#a9744f');
  });
  curve(ctx, 234, 378, 214, 420, 226, 452, '#c98f4e', 10); circle(ctx, 226, 456, 9, '#8a5a44');
  const blanket = has('saddle') ? '#2a9d8f' : '#c75146';
  roundRect(ctx, 262, 344, 92, 62, 12, blanket);
  roundRect(ctx, 262, 344, 92, 16, 8, '#ffd166');
  for (let i = 0; i < 4; i++) {
    if (has('saddle')) star(ctx, 282 + i * 18, 384, 8, '#ffffff');
    else poly(ctx, [[274 + i * 20, 396], [284 + i * 20, 374], [294 + i * 20, 396]], '#ffd166');
  }
  circle(ctx, 404, 330, 9, '#ffd166'); line(ctx, 404, 318, 404, 342, '#c75146', 5);
  // second, smaller camel resting behind
  ellipse(ctx, 196, 438, 44, 24, '#c98f4e');
  curve(ctx, 232, 428, 254, 402, 250, 380, '#c98f4e', 18);
  ellipse(ctx, 256, 374, 19, 11, '#c98f4e', -0.3); circle(ctx, 262, 370, 3, '#4a2c1a');
  roundRect(ctx, 172, 412, 48, 30, 8, '#7b2d8b');
  // cactus that can flower
  shadow(ctx, 544, 512, 40, 10);
  roundRect(ctx, 530, 400, 28, 108, 14, '#2e7d5b');
  curve(ctx, 530, 446, 502, 446, 504, 414, '#2e7d5b', 17);
  curve(ctx, 558, 462, 584, 462, 582, 428, '#2e7d5b', 17);
  for (let i = 0; i < 6; i++) circle(ctx, 544, 416 + i * 16, 2.4, '#b7e4c7');
  if (has('cactusflower')) { flower(ctx, 544, 392, 17, '#ff5d8f'); flower(ctx, 504, 406, 11, '#ffd166'); }
  else circle(ctx, 544, 396, 8, '#40916c');
  // clay pots; one goes missing
  shadow(ctx, 196, 548, 62, 11);
  const pot = (x, y, s, colour) => {
    poly(ctx, [[x - 20 * s, y - 34 * s], [x + 20 * s, y - 34 * s], [x + 15 * s, y], [x - 15 * s, y]], colour);
    rect(ctx, x - 22 * s, y - 42 * s, 44 * s, 10 * s, colour);
    line(ctx, x - 17 * s, y - 20 * s, x + 17 * s, y - 20 * s, 'rgba(255,248,236,0.75)', 4 * s);
  };
  pot(158, 540, 1.05, '#c75146');
  if (!has('pots')) pot(206, 544, 0.92, '#e07a5f');
  pot(240, 538, 0.78, '#9d6b4f');
  // woven rug; its medallion changes
  shadow(ctx, 330, 556, 92, 12);
  poly(ctx, [[248, 536], [412, 536], [436, 574], [224, 574]], '#7b2d8b');
  poly(ctx, [[264, 542], [396, 542], [412, 568], [248, 568]], '#9d4edd');
  if (has('rugpattern')) {
    circle(ctx, 330, 555, 17, '#ffd166'); circle(ctx, 330, 555, 9, '#7b2d8b');
    circle(ctx, 282, 555, 8, '#ffd166'); circle(ctx, 378, 555, 8, '#ffd166');
  } else {
    poly(ctx, [[330, 540], [352, 555], [330, 570], [308, 555]], '#ffd166');
    poly(ctx, [[282, 546], [294, 555], [282, 564], [270, 555]], '#ff8fa3');
    poly(ctx, [[378, 546], [390, 555], [378, 564], [366, 555]], '#ff8fa3');
  }
  // supply crate; its painted mark changes
  shadow(ctx, 452, 546, 54, 11);
  roundRect(ctx, 410, 466, 84, 72, 6, '#a9744f');
  rect(ctx, 410, 466, 84, 14, '#8a5a44'); rect(ctx, 410, 524, 84, 14, '#8a5a44');
  line(ctx, 410, 480, 494, 524, 'rgba(91,58,41,0.55)', 6);
  line(ctx, 494, 480, 410, 524, 'rgba(91,58,41,0.55)', 6);
  circle(ctx, 452, 502, 21, '#f4e3c1');
  if (has('crate')) { circle(ctx, 452, 502, 12, '#ffd166'); circle(ctx, 461, 496, 10, '#f4e3c1'); }
  else star(ctx, 452, 502, 14, '#c75146');
  roundRect(ctx, 498, 492, 40, 46, 6, '#c98f5f'); text(ctx, 'TEA', 518, 516, 14, '#5b3a29');
  // scattered rocks + dry grass tufts
  [[52, 552], [560, 566], [96, 580]].forEach(([x, y]) => {
    ellipse(ctx, x, y, 26, 13, '#b08968'); ellipse(ctx, x - 8, y - 7, 15, 9, '#c9a86a');
  });
  const grass = makeRng(41);
  for (let i = 0; i < 22; i++) {
    const x = 20 + grass() * 560, y = 500 + grass() * 88;
    curve(ctx, x, y, x - 5, y - 16, x - 11, y - 24, 'rgba(140,110,50,0.8)', 3);
    curve(ctx, x, y, x + 4, y - 18, x + 10, y - 26, 'rgba(140,110,50,0.8)', 3);
  }
  cloud(ctx, 150, 150, 0.62, 'rgba(255,200,180,0.55)');
  cloud(ctx, 500, 176, 0.5, 'rgba(255,200,180,0.45)');
  bird(ctx, 66, 300, 0.8, '#7b2d8b', '#5b3a8e');
}
