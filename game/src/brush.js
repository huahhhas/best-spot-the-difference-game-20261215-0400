// Brush — small drawing primitives every painting is built from.
// A seeded rng keeps both panels pixel-identical except for the differences.

export function makeRng(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rect(ctx, x, y, w, h, fill) {
  if (fill) ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, stroke, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

export function gradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}

export function star(ctx, x, y, r, fill, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function cloud(ctx, x, y, s, fill = '#ffffff') {
  ellipse(ctx, x, y, 42 * s, 20 * s, fill);
  ellipse(ctx, x - 30 * s, y + 6 * s, 28 * s, 15 * s, fill);
  ellipse(ctx, x + 32 * s, y + 6 * s, 30 * s, 16 * s, fill);
  ellipse(ctx, x + 2 * s, y - 12 * s, 26 * s, 17 * s, fill);
}

export function pine(ctx, x, y, s, green = '#2e7d5b', trunk = '#6b4632') {
  rect(ctx, x - 5 * s, y - 18 * s, 10 * s, 20 * s, trunk);
  poly(ctx, [[x, y - 120 * s], [x - 34 * s, y - 52 * s], [x + 34 * s, y - 52 * s]], green);
  poly(ctx, [[x, y - 96 * s], [x - 42 * s, y - 22 * s], [x + 42 * s, y - 22 * s]], green);
  poly(ctx, [[x, y - 68 * s], [x - 48 * s, y + 2 * s], [x + 48 * s, y + 2 * s]], green);
}

export function leaf(ctx, x, y, s, angle, fill) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(14 * s, -10 * s, 30 * s, 0);
  ctx.quadraticCurveTo(14 * s, 10 * s, 0, 0);
  ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}

export function flower(ctx, x, y, r, petal, centre = '#ffd166') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, petal);
  }
  circle(ctx, x, y, r * 0.5, centre);
}

export function bird(ctx, x, y, s, body, wing) {
  ellipse(ctx, x, y, 16 * s, 11 * s, body, -0.25);
  circle(ctx, x + 13 * s, y - 8 * s, 8 * s, body);
  poly(ctx, [[x + 20 * s, y - 8 * s], [x + 30 * s, y - 5 * s], [x + 20 * s, y - 3 * s]], '#f4a261');
  ellipse(ctx, x - 2 * s, y - 2 * s, 11 * s, 6 * s, wing, -0.5);
  circle(ctx, x + 15 * s, y - 10 * s, 1.8 * s, '#22223b');
  poly(ctx, [[x - 14 * s, y + 2 * s], [x - 26 * s, y - 4 * s], [x - 24 * s, y + 8 * s]], wing);
}

export function text(ctx, value, x, y, size, fill, align = 'center', weight = 700) {
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = fill; ctx.fillText(value, x, y);
}
