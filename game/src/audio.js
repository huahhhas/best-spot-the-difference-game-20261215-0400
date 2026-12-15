// audio.js — tiny WebAudio chimes, made in code: find, miss, hint, fanfare.
let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const sfx = {
  find(streak = 1) {
    const base = 660 + Math.min(streak, 8) * 45;
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
    tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
  },
  miss() { tone(180, 0, 0.22, 'sawtooth', 0.07); tone(140, 0.06, 0.26, 'sawtooth', 0.06); },
  hint() { tone(1180, 0, 0.3, 'triangle', 0.12); tone(1560, 0.1, 0.34, 'triangle', 0.1); },
  tick() { tone(980, 0, 0.07, 'square', 0.045); },
  win() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.5, 'triangle', 0.16)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.45, 'sine', 0.14)); },
  click() { tone(740, 0, 0.08, 'triangle', 0.08); },
};
