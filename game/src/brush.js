// brush.js — painter's toolkit: seeded scatter (identical on both panels),
// gradients, soft shapes and the little motifs every scene is built from.

export function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function vgrad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
}

export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

export function circ(c, x, y, r, col) {
  c.fillStyle = col;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}

export function ell(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}

export function poly(c, pts, col) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}

export function line(c, x1, y1, x2, y2, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}

export function star(c, x, y, r, col, rot = -Math.PI / 2) {
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}

export function heart(c, x, y, s, col) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.4, y, x - s * 0.7, y - s * 1.1, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.1, x + s * 1.4, y, x, y + s * 0.9);
  c.fill();
}

export function cloud(c, x, y, s, col) {
  c.fillStyle = col;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 6, 21], [-12, -10, 20], [14, -8, 17]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
  }
  rr(c, x - 48 * s, y, 96 * s, 16 * s, 8 * s); c.fill();
}

export function bird(c, x, y, s, col) {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 13 * s, y);
  c.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  c.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  c.stroke();
}

export function pine(c, x, y, h, col, snow = null) {
  c.fillStyle = '#5a3d26';
  c.fillRect(x - h * 0.035, y - h * 0.14, h * 0.07, h * 0.14);
  for (let i = 0; i < 4; i++) {
    const w = h * (0.46 - i * 0.09), ty = y - h * (0.12 + i * 0.21);
    poly(c, [[x - w / 2, ty], [x + w / 2, ty], [x, ty - h * 0.34]], col);
    if (snow) poly(c, [[x - w * 0.22, ty - h * 0.17], [x + w * 0.22, ty - h * 0.17], [x, ty - h * 0.34]], snow);
  }
}

export function flower(c, x, y, r, petal, core = '#ffd94d') {
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ell(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.75, r * 0.5, petal, a);
  }
  circ(c, x, y, r * 0.55, core);
}

export function leafSprig(c, x, y, s, col, flip = 1) {
  c.strokeStyle = col; c.lineWidth = 2 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + 6 * s * flip, y - 22 * s, x + 2 * s * flip, y - 44 * s); c.stroke();
  for (let i = 0; i < 5; i++) {
    const t = i / 5, ly = y - 8 * s - t * 34 * s;
    ell(c, x + (i % 2 ? 9 : -7) * s * flip, ly, 9 * s, 4 * s, col, (i % 2 ? -0.6 : 0.6) * flip);
  }
}

export function lantern(c, x, y, r, col, glowCol) {
  glow(c, x, y, r * 3.2, glowCol);
  ell(c, x, y, r, r * 1.18, col);
  c.strokeStyle = 'rgba(90,40,10,.45)'; c.lineWidth = 1.4;
  for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(f) * r + 1, r * 1.18, 0, 0, 7); c.stroke();
  }
  c.fillStyle = '#7a4a1e';
  c.fillRect(x - r * 0.42, y - r * 1.34, r * 0.84, r * 0.24);
  c.fillRect(x - r * 0.42, y + r * 1.1, r * 0.84, r * 0.24);
  line(c, x, y + r * 1.34, x, y + r * 1.85, '#e8b34b', 2);
  circ(c, x, y + r * 1.95, r * 0.16, '#e8b34b');
}

export function cat(c, x, y, s, col, bow = null) {
  ell(c, x, y, 17 * s, 12 * s, col);                       // body
  circ(c, x + 15 * s, y - 11 * s, 10 * s, col);            // head
  poly(c, [[x + 8 * s, y - 18 * s], [x + 11 * s, y - 27 * s], [x + 15 * s, y - 19 * s]], col);
  poly(c, [[x + 17 * s, y - 19 * s], [x + 22 * s, y - 27 * s], [x + 24 * s, y - 17 * s]], col);
  c.strokeStyle = col; c.lineWidth = 5 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 15 * s, y + 2 * s);
  c.quadraticCurveTo(x - 30 * s, y - 4 * s, x - 27 * s, y - 20 * s); c.stroke();
  circ(c, x + 18 * s, y - 12 * s, 1.7 * s, '#22222e');
  circ(c, x + 24 * s, y - 8 * s, 1.4 * s, '#e88ca0');
  if (bow) {
    poly(c, [[x + 12 * s, y - 24 * s], [x + 4 * s, y - 29 * s], [x + 5 * s, y - 19 * s]], bow);
    poly(c, [[x + 12 * s, y - 24 * s], [x + 20 * s, y - 29 * s], [x + 19 * s, y - 19 * s]], bow);
    circ(c, x + 12 * s, y - 24 * s, 2.6 * s, bow);
  }
}

export function grainAndVignette(c, w, h, seed) {
  const rng = makeRng(seed);
  c.fillStyle = 'rgba(255,255,255,.05)';
  for (let i = 0; i < 260; i++) c.fillRect(rng() * w, rng() * h, 1.6, 1.6);
  c.fillStyle = 'rgba(0,0,0,.06)';
  for (let i = 0; i < 200; i++) c.fillRect(rng() * w, rng() * h, 1.6, 1.6);
  const g = c.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,6,24,.28)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}

export function sparkleField(c, w, h, seed, n, col, ymax = 1) {
  const rng = makeRng(seed);
  for (let i = 0; i < n; i++) {
    const x = rng() * w, y = rng() * h * ymax, r = 1 + rng() * 2.2;
    c.globalAlpha = 0.35 + rng() * 0.65;
    star(c, x, y, r * 2.2, col);
  }
  c.globalAlpha = 1;
}
