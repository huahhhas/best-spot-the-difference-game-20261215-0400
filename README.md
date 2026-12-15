# The Twin Gallery — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/huahhhas/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/huahhhas/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Six paired paintings hang in a gilt gallery, and every twin hides quiet
lies: a lighthouse repainted teal, a crescent moon flipped, a parrot whose
wing changed colour, a turtle shell grown golden stars, a setting sun that
started smiling. Click every difference on either panel before the timer
runs out — and sweep the **twin lens**, a magnifying glass that enlarges the
same spot on both paintings at once.

## The paintings

1. **Harbor Dawn** — 9 differences, 115 seconds
2. **Night Market** — 9 differences, 130 seconds
3. **Alpine Cabin** — 9 differences, 145 seconds
4. **Botanical Glasshouse** — 9 differences, 155 seconds
5. **Coral Reef** — 10 differences, 170 seconds
6. **Desert Caravan** — 10 differences, 185 seconds

Fifty-six differences in all, each one named in a caption when found.

## How it plays

- Click a difference on **either** painting; a green ring and check badge
  mark both panels, the big counter ticks down, progress dots fill, and a
  caption names what changed.
- **Twin lens (L):** the magnifier follows your pointer (or the keyboard
  reticle) on both panels simultaneously at ×2, so the changed detail can
  be compared enlarged side by side.
- **Three tours:** Relaxed (1.5× time, 5 hints), Classic (3 hints), and
  Expert (0.72× time, 1 hint, 1.5× score). Pick on the title screen, or
  jump straight to any painting from the numbered gallery chips.
- **Combo meter:** consecutive finds build a streak that multiplies every
  score up to ×1.8; wrong clicks cost seconds, points, and the combo.
  Hints pulse a dashed ring on both panels (−120 points). Finishing fast
  earns a time bonus, each painting awards up to 3 stars, and the victory
  screen rates your tour across all 18 stars under confetti.
- Keyboard: arrow keys move a mirrored reticle (and the lens), Enter
  marks, H hints, L toggles the lens, P pauses, R restarts, S mutes,
  1–6 jump paintings. A screen-reader status line announces progress.
- Sound is tiny WebAudio chimes made in code — finds rise in pitch with
  your streak. Every scene is drawn in code on canvas: layered gradients,
  seeded scatter, grain and vignette, no images, fonts or network
  requests. The two panels are pixel-identical except for the differences
  themselves, because the scatter is seeded the same for both.

## Source layout

- `game/src/brush.js` — painter's toolkit: seeded scatter, gradients, motifs
- `game/src/scenes-harbor-market.js` — Paintings I–II
- `game/src/scenes-alpine-glass.js` — Paintings III–IV
- `game/src/scenes-reef-desert.js` — Paintings V–VI
- `game/src/levels.js` — where each difference hides, and its caption
- `game/src/state.js` — timer, combo, hints, scoring, tour progress
- `game/src/render.js` — gallery wall, gilt frames, HUD, markers, lens
- `game/src/audio.js` — WebAudio chimes
- `game/src/main.js` — mouse/keyboard input and the game loop

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand in / reproduce the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
