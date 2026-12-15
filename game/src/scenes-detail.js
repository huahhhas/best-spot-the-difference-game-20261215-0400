// Grand Tour finish pass — painted over every painting, identically on
// both panels: canvas grain, vignette, light and foreground dressing that
// fills the empty corners of the first tour without hiding any difference.
// Scattered dressing is seeded and kept clear of every difference circle.
import { bunting, circle, curve, ellipse, flower, glow, grain, leaf, line, makeRng, poly, rect, roundRect, shadow, star, vignette } from './brush.js';

function clearOf(diffs, x, y, pad = 16) {
  return diffs.every((d) => Math.hypot(d.x - x, d.y - y) > d.r + pad);
}

function scatter(ctx, level, seed, count, drawOne) {
  const rng = makeRng(seed);
  let placed = 0, guard = 0;
  while (placed < count && guard++ < count * 30) {
    const x = 26 + rng() * 548, y = 26 + rng() * 548;
    if (!clearOf(level.diffs, x, y)) continue;
    drawOne(x, y, rng, placed);
    placed++;
  }
}

const DRESSING = {
  harbor(ctx, level) {
    glow(ctx, 430, 96, 150, 'rgba(255,209,102,0.35)');
    bunting(ctx, 44, 252, 238, 282, 44, ['#e63946', '#ffd166', '#2a9d8f', '#fff3d6']);
    // moored rowing boats + reflections in the lower water
    [[86, 520], [356, 556]].forEach(([x, y]) => {
      if (!clearOf(level.diffs, x, y, 4)) return;
      poly(ctx, [[x - 44, y], [x + 44, y], [x + 28, y + 20], [x - 28, y + 20]], '#577590');
      rect(ctx, x - 44, y - 7, 88, 8, '#8a5a44');
      ellipse(ctx, x, y + 30, 40, 5, 'rgba(255,255,255,0.35)');
    });
    scatter(ctx, level, 71, 26, (x, y, rng) => {
      if (y < 350) star(ctx, x, y, 3 + rng() * 3, 'rgba(255,255,255,0.65)');
      else curve(ctx, x - 14, y, x, y - 6, x + 14, y, 'rgba(255,255,255,0.55)', 3);
    });
    // foreground quay stones
    for (let x = 316; x < 600; x += 44) ellipse(ctx, x, 588, 24, 13, 'rgba(70,80,95,0.55)');
  },
  bakery(ctx, level) {
    glow(ctx, 150, 116, 120, 'rgba(255,209,102,0.30)');
    glow(ctx, 330, 116, 120, 'rgba(255,209,102,0.30)');
    bunting(ctx, 24, 14, 576, 14, 30, ['#ff8fa3', '#ffd166', '#95d5b2', '#fff3d6']);
    // checkered floor runner + scattered crumbs of colour
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) {
      if ((i + j) % 2) rect(ctx, 120 + i * 46, 528 + j * 34, 46, 34, 'rgba(255,243,214,0.35)');
    }
    scatter(ctx, level, 83, 20, (x, y, rng) => {
      if (y > 480) circle(ctx, x, y, 3 + rng() * 3, 'rgba(157,78,46,0.5)');
      else circle(ctx, x, y, 2.4, 'rgba(201,143,95,0.45)');
    });
    // stools by the counter
    [[196, 540], [404, 540]].forEach(([x, y]) => {
      shadow(ctx, x, y + 34, 34, 8);
      ellipse(ctx, x, y, 32, 12, '#c75146');
      line(ctx, x - 20, y + 8, x - 26, y + 38, '#6b4632', 7);
      line(ctx, x + 20, y + 8, x + 26, y + 38, '#6b4632', 7);
    });
  },
  market(ctx, level) {
    glow(ctx, 512, 84, 130, 'rgba(255,232,163,0.28)');
    glow(ctx, 330, 282, 90, 'rgba(255,209,102,0.25)');
    // string bulbs along the stall fronts + ground lanterns
    for (let i = 0; i < 15; i++) {
      const x = 30 + i * 39, y = 336 + Math.sin(i * 1.7) * 7;
      if (clearOf(level.diffs, x, y, 2)) circle(ctx, x, y, 5, ['#ffd166', '#ff8fa3', '#4cc9f0'][i % 3]);
    }
    [[36, 540], [566, 540], [330, 556]].forEach(([x, y]) => {
      glow(ctx, x, y, 42, 'rgba(255,183,3,0.35)');
      roundRect(ctx, x - 13, y - 20, 26, 40, 7, '#ffb703');
      rect(ctx, x - 16, y - 26, 32, 8, '#5b3a29');
      star(ctx, x, y, 8, '#fff8ec');
    });
    // extra shoppers as warm silhouettes in the foreground
    [[196, 566, '#4361ee'], [452, 572, '#9d4edd']].forEach(([x, y, coat]) => {
      circle(ctx, x, y - 44, 14, '#f2c6a0');
      poly(ctx, [[x - 19, y + 30], [x - 11, y - 28], [x + 11, y - 28], [x + 19, y + 30]], coat);
      ellipse(ctx, x, y - 56, 19, 6, '#ffd166');
    });
    scatter(ctx, level, 97, 30, (x, y, rng) => {
      if (y < 320) star(ctx, x, y, 3 + rng() * 4, 'rgba(255,232,163,0.8)');
    });
  },
  alpine(ctx, level) {
    glow(ctx, 528, 70, 110, 'rgba(255,243,176,0.45)');
    // falling snow, denser at the edges
    scatter(ctx, level, 109, 64, (x, y, rng) => circle(ctx, x, y, 1.8 + rng() * 2.6, 'rgba(255,255,255,0.9)'));
    // ski tracks + snowdrifts in the foreground
    curve(ctx, 30, 580, 190, 540, 360, 578, 'rgba(140,180,220,0.65)', 5);
    curve(ctx, 30, 592, 190, 552, 360, 590, 'rgba(140,180,220,0.65)', 5);
    ellipse(ctx, 520, 586, 110, 26, 'rgba(255,255,255,0.85)');
    ellipse(ctx, 60, 592, 90, 22, 'rgba(255,255,255,0.8)');
    // woodpile beside the cabin
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) {
      const x = 452 + i * 22 + r * 11, y = 500 - r * 19;
      if (clearOf(level.diffs, x, y, 0)) { circle(ctx, x, y, 10, '#c98f5f'); circle(ctx, x, y, 5, '#e6ccb2'); }
    }
  },
  glasshouse(ctx, level) {
    glow(ctx, 96, 76, 130, 'rgba(255,209,102,0.35)');
    // drifting pollen + butterflies in the light
    scatter(ctx, level, 127, 34, (x, y, rng) => circle(ctx, x, y, 2 + rng() * 3, 'rgba(255,220,120,0.75)'));
    [[216, 196, '#ff8fa3'], [392, 250, '#4cc9f0']].forEach(([x, y, wing]) => {
      if (!clearOf(level.diffs, x, y, 0)) return;
      ellipse(ctx, x - 13, y, 14, 9, wing, -0.6); ellipse(ctx, x + 13, y, 14, 9, wing, 0.6);
      ellipse(ctx, x, y + 4, 4, 12, '#343a40');
    });
    // stepping stones + fern fringe along the bottom
    [[150, 566], [300, 578], [452, 566]].forEach(([x, y]) => ellipse(ctx, x, y, 46, 14, 'rgba(160,170,160,0.7)'));
    for (let x = 18; x < 600; x += 34) leaf(ctx, x, 600, 1.15, -1.9 + (x % 3) * 0.35, x % 68 ? '#2e7d5b' : '#40916c');
  },
  library(ctx, level) {
    glow(ctx, 392, 392, 130, 'rgba(255,183,3,0.22)');
    glow(ctx, 300, 128, 120, 'rgba(255,232,163,0.18)');
    // dust motes in the lamplight + floating page sparkles
    scatter(ctx, level, 139, 40, (x, y, rng) => circle(ctx, x, y, 1.6 + rng() * 2.4, 'rgba(255,232,163,0.65)'));
    // stacked books + teapot on the floor corners
    [[66, 548], [528, 552]].forEach(([x, y], k) => {
      const cols = ['#e63946', '#4361ee', '#2a9d8f'];
      for (let i = 0; i < 3; i++) roundRect(ctx, x - 34 + i * 5, y - i * 17, 68 - i * 10, 15, 3, cols[(i + k) % 3]);
    });
    ellipse(ctx, 452, 556, 30, 22, '#b08945');
    curve(ctx, 480, 548, 502, 538, 506, 524, '#b08945', 8);
    circle(ctx, 452, 532, 8, '#8a6a35');
    curve(ctx, 448, 522, 442, 508, 450, 496, 'rgba(255,255,255,0.55)', 4);
  },
  reef(ctx, level) {
    glow(ctx, 308, 486, 110, 'rgba(255,240,200,0.25)');
    scatter(ctx, level, 149, 30, (x, y, rng) => {
      if (y < 430) circle(ctx, x, y, 2 + rng() * 4, 'rgba(220,248,255,0.6)');
      else star(ctx, x, y, 5 + rng() * 5, 'rgba(255,170,120,0.8)');
    });
    // caustic light web on the sand
    for (let i = 0; i < 9; i++) {
      curve(ctx, 30 + i * 66, 566, 62 + i * 66, 548, 96 + i * 66, 566, 'rgba(255,255,255,0.4)', 3.4);
    }
  },
  desert(ctx, level) {
    glow(ctx, 300, 330, 230, 'rgba(255,170,80,0.30)');
    scatter(ctx, level, 157, 26, (x, y, rng) => {
      if (y < 240) star(ctx, x, y, 3 + rng() * 4, 'rgba(255,232,163,0.85)');
    });
    // caravan footprints trailing across the foreground
    for (let i = 0; i < 9; i++) {
      ellipse(ctx, 60 + i * 58, 584 - (i % 2) * 14, 11, 5, 'rgba(150,85,40,0.45)', 0.3);
    }
  },
};

export function finishPainting(ctx, level) {
  const dress = DRESSING[level.id];
  if (dress) dress(ctx, level);
  const seed = [...level.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7);
  grain(ctx, seed, 380, 0.045);
  vignette(ctx, level.id === 'market' || level.id === 'library' ? 0.26 : 0.17);
}
