// Game state — scoring, timer, hints, mistakes and campaign progress.
// Pure logic with no canvas in it, so it can be tested headlessly.
import { LEVELS } from './levels.js';

export const WRONG_TIME_PENALTY = 4;
export const HINT_COST = 150;
export const FIND_POINTS = 200;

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
  };
}

export function level(game) { return LEVELS[game.levelIndex]; }
export function remaining(game) { return level(game).diffs.length - game.found.size; }

export function startLevel(game, index, now) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  game.found = new Set();
  game.levelScore = 0;
  game.mistakes = 0;
  game.hintsLeft = level(game).hints;
  game.hintId = null;
  game.timeLeft = level(game).time;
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
    const gained = FIND_POINTS + streakBonus;
    game.score += gained;
    game.levelScore += gained;
    game.lastFind = { id: hit.id, at: now };
    if (game.hintId === hit.id) game.hintId = null;
    if (remaining(game) === 0) {
      const timeBonus = Math.round(game.timeLeft) * 5;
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
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_TIME_PENALTY);
  game.wrongMarks.push({ x, y, panel, at: now });
  say(game, `Not a difference — ${WRONG_TIME_PENALTY} seconds lost`, now, 1400);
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
  const swift = game.timeLeft >= level(game).time * 0.35;
  if (clean && swift) return 3;
  if (game.mistakes <= 2 || swift) return 2;
  return 1;
}

export function rankTitle(game) {
  const stars = game.stars.reduce((a, b) => a + (b || 0), 0);
  if (stars >= 16) return 'Master of Twinlight';
  if (stars >= 12) return 'Eagle-eyed Curator';
  if (stars >= 8) return 'Gallery Detective';
  return 'Apprentice Spotter';
}
