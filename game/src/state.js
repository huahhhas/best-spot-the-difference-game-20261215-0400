// Game state — scoring, timer, hints, mistakes and campaign progress.
// Pure logic with no canvas in it, so it can be tested headlessly.
import { LEVELS } from './levels.js';

export const WRONG_TIME_PENALTY = 4;
export const HINT_COST = 150;
export const FIND_POINTS = 200;

// Three ways to tour the atelier. Relaxed is a Sunday stroll with extra
// hints; Expert trades time and hints for a 1.5x score multiplier.
export const DIFFICULTIES = {
  relaxed: { id: 'relaxed', label: 'Relaxed', blurb: '1.5x time · +2 hints · gentle', timeScale: 1.5, hintBonus: 2, wrongPenalty: 2, scoreScale: 0.8 },
  classic: { id: 'classic', label: 'Classic', blurb: 'the original hunt', timeScale: 1, hintBonus: 0, wrongPenalty: 4, scoreScale: 1 },
  expert: { id: 'expert', label: 'Expert', blurb: '0.7x time · 1 hint · 1.5x score', timeScale: 0.7, hintBonus: -2, wrongPenalty: 6, scoreScale: 1.5 },
};
export function difficulty(game) { return DIFFICULTIES[game.difficulty] ?? DIFFICULTIES.classic; }
export function setDifficulty(game, id) {
  if (DIFFICULTIES[id]) game.difficulty = id;
  return difficulty(game);
}
// Combo tier from the current streak: x1.0 cold, up to x1.8 on fire.
export function comboMultiplier(game) {
  return 1 + Math.min(8, Math.max(0, game.streak)) * 0.1;
}

export function createGame() {
  return {
    screen: 'title', // title | playing | paused | levelComplete | timeUp | victory
    levelIndex: 0,
    found: new Set(),
    score: 0,
    levelScore: 0,
    mistakes: 0,
    hintsLeft: LEVELS[0].hints,
    hintId: null,
    hintUntil: 0,
    timeLeft: LEVELS[0].time,
    levelTime: LEVELS[0].time,
    streak: 0,
    bestStreak: 0,
    totalFound: 0,
    totalMistakes: 0,
    stars: [],
    message: '',
    messageUntil: 0,
    lastFind: null, // {id, at} for the marker pop animation
    wrongMarks: [], // {x, y, panel, at}
    startedAt: 0,
    difficulty: 'classic',
    lensOn: true, // twin magnifier lens follows the pointer (M toggles)
    foundLog: [], // labels of differences found this painting, newest last
  };
}

export function level(game) { return LEVELS[game.levelIndex]; }
export function remaining(game) { return level(game).diffs.length - game.found.size; }

export function startLevel(game, index, now) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  game.found = new Set();
  game.levelScore = 0;
  game.mistakes = 0;
  const mode = difficulty(game);
  game.hintsLeft = Math.max(1, level(game).hints + mode.hintBonus);
  game.hintId = null;
  game.timeLeft = Math.round(level(game).time * mode.timeScale);
  game.levelTime = game.timeLeft;
  game.foundLog = [];
  game.streak = 0;
  game.wrongMarks = [];
  game.lastFind = null;
  game.screen = 'playing';
  game.startedAt = now;
  say(game, `${level(game).name} — find ${level(game).diffs.length} differences`, now, 2600);
  return game;
}

export function say(game, message, now, ms = 1800) {
  game.message = message;
  game.messageUntil = now + ms;
}

/** A click in scene coordinates on either panel. Returns what happened. */
export function guess(game, x, y, panel, now) {
  if (game.screen !== 'playing') return 'ignored';
  const hit = level(game).diffs.find(
    (d) => !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6,
  );
  if (hit) {
    game.found.add(hit.id);
    game.totalFound += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const streakBonus = Math.min(120, (game.streak - 1) * 30);
    const gained = Math.round((FIND_POINTS + streakBonus) * comboMultiplier(game) * difficulty(game).scoreScale);
    game.foundLog.push(hit.label);
    game.score += gained;
    game.levelScore += gained;
    game.lastFind = { id: hit.id, at: now };
    if (game.hintId === hit.id) game.hintId = null;
    if (remaining(game) === 0) {
      const timeBonus = Math.round(game.timeLeft * 5 * difficulty(game).scoreScale);
      game.score += timeBonus;
      game.levelScore += timeBonus;
      game.stars[game.levelIndex] = starRating(game);
      game.screen = game.levelIndex === LEVELS.length - 1 ? 'victory' : 'levelComplete';
      say(game, `Painting complete! +${timeBonus} time bonus`, now, 4000);
      return 'complete';
    }
    say(game, `${hit.label}  +${gained}`, now);
    return 'found';
  }
  // Clicking an already-found difference is a gentle no-op, not a mistake.
  const already = level(game).diffs.find(
    (d) => game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6,
  );
  if (already) { say(game, 'Already found that one', now, 900); return 'already'; }
  game.mistakes += 1;
  game.totalMistakes += 1;
  game.streak = 0;
  const penalty = difficulty(game).wrongPenalty;
  game.timeLeft = Math.max(0, game.timeLeft - penalty);
  game.wrongMarks.push({ x, y, panel, at: now });
  say(game, `Not a difference — ${penalty} seconds lost`, now, 1400);
  if (game.timeLeft <= 0) game.screen = 'timeUp';
  return 'wrong';
}

export function useHint(game, now) {
  if (game.screen !== 'playing') return null;
  if (game.hintsLeft <= 0) { say(game, 'No hints left in this painting', now); return null; }
  const unfound = level(game).diffs.filter((d) => !game.found.has(d.id));
  if (!unfound.length) return null;
  // Hint the difference the player has had longest to miss: the first unfound.
  const target = unfound[0];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.levelScore = Math.max(0, game.levelScore - HINT_COST);
  game.hintId = target.id;
  game.hintUntil = now + 3200;
  say(game, `Hint: look where the ring pulses  (−${HINT_COST})`, now, 2400);
  return target;
}

export function tick(game, dtSeconds, now) {
  if (game.screen !== 'playing') return;
  game.timeLeft = Math.max(0, game.timeLeft - dtSeconds);
  if (game.hintId && now > game.hintUntil) game.hintId = null;
  game.wrongMarks = game.wrongMarks.filter((m) => now - m.at < 900);
  if (game.timeLeft <= 0) {
    game.screen = 'timeUp';
    say(game, 'Time is up — the twin keeps its secrets', now, 4000);
  }
}

export function starRating(game) {
  const clean = game.mistakes === 0;
  const swift = game.timeLeft >= (game.levelTime || level(game).time) * 0.35;
  if (clean && swift) return 3;
  if (game.mistakes <= 2 || swift) return 2;
  return 1;
}

export function rankTitle(game) {
  const stars = game.stars.reduce((a, b) => a + (b || 0), 0);
  if (stars >= 21) return 'Master of Twinlight';
  if (stars >= 16) return 'Eagle-eyed Curator';
  if (stars >= 10) return 'Gallery Detective';
  return 'Apprentice Spotter';
}
