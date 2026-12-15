# Twinlight Atelier: Grand Tour — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/huahhhas/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/huahhhas/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Eight paired paintings, sixty-eight little lies. Each painting hangs beside
its twin, and the twin hides differences: a repainted lighthouse, a cat that
lost its bow, a moon that waned, a pearl turned to gold, a duck that landed
on the oasis. Click every difference on either panel before the timer runs
out — and move your pointer to sweep the **twin lens**, a magnifying glass
that enlarges the same spot on both paintings at once.

## The paintings

1. **Harbor Dawn** — 5 differences, 80 seconds
2. **The Cozy Bakery** — 6 differences, 95 seconds
3. **Night Market** — 7 differences, 110 seconds
4. **Alpine Cabin** — 8 differences, 125 seconds
5. **Botanical Glasshouse** — 9 differences, 140 seconds
6. **Clockwork Library** — 10 differences, 155 seconds
7. **Coral Reef** — 11 differences, 170 seconds
8. **Desert Caravan** — 12 differences, 185 seconds

## How it plays

- Click a difference on **either** painting; a green ring and check mark both
  panels, the big counter ticks down, and a caption names what changed.
- **Twin lens (M):** the magnifier follows your pointer (or the keyboard
  reticle) on both panels simultaneously at ×2, so the changed detail can be
  compared enlarged side by side.
- **Three tours:** Relaxed (1.5× time, +2 hints, gentle penalties), Classic,
  and Expert (0.7× time, 1 hint, 1.5× score). Pick on the title screen, or
  jump straight to any painting from the gallery map.
- **Combo meter:** consecutive finds build a streak that multiplies every
  score up to ×1.8; wrong clicks cost seconds and break the combo. Hints
  pulse a dashed ring (150 points). Finishing fast earns a time bonus, each
  painting awards up to 3 stars, and the victory screen rates your tour
  across all 24 stars with a confetti gallery strip.
- Keyboard: arrow keys move a mirrored reticle (and the lens), Enter marks,
  H hints, M toggles the lens, P pauses, R restarts. Screen-reader status
  announces progress.
- Every scene is drawn in code on canvas — layered gradients, grain,
  vignette, god-rays and foreground dressing, no images, fonts, sounds or
  network requests. The two panels are pixel-identical except for the
  differences themselves.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand in / reproduce the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Source layout: `game/src/levels.js` (paintings and differences),
`brush.js` (drawing primitives, grain, vignette), `scenes-outdoor.js` /
`scenes-indoor.js` / `scenes-extra.js` (the eight painters),
`scenes-detail.js` (the identical-on-both-panels finish pass), `state.js`
(difficulties, combo scoring, timer, hints), `render.js` (frame, HUD, twin
lens, markers, overlays) and `main.js` (input and loop).
