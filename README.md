# Twinlight Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/huahhhas/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/huahhhas/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Six paired paintings, forty-five little lies. Each painting hangs beside its
twin, and the twin hides differences: a repainted lighthouse, a cat that lost
its bow, a moon that waned, roses that turned white. Click every difference
on either panel before the timer runs out.

## The paintings

1. **Harbor Dawn** — 5 differences, 80 seconds
2. **The Cozy Bakery** — 6 differences, 95 seconds
3. **Night Market** — 7 differences, 110 seconds
4. **Alpine Cabin** — 8 differences, 125 seconds
5. **Botanical Glasshouse** — 9 differences, 140 seconds
6. **Clockwork Library** — 10 differences, 155 seconds

## How it plays

- Click a difference on **either** painting; a green ring and check mark both
  panels, the counter ticks down, and a caption names what changed.
- Wrong clicks cost 4 seconds and break your streak. Streaks earn bonus
  points, finishing fast earns a time bonus, and each painting awards stars.
- Three hints per painting pulse a dashed ring around a hiding difference
  (150 points each). The timer bar turns amber, then flashes red under 15s.
- Keyboard: arrow keys move a mirrored reticle, Enter marks, H hints,
  P pauses, R restarts. Screen-reader status announces progress.
- Every scene is drawn in code on canvas — no images, fonts, sounds or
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
`brush.js` (drawing primitives), `scenes-outdoor.js` / `scenes-indoor.js`
(the six painters), `state.js` (scoring, timer, hints), `render.js`
(frame, HUD, markers, overlays) and `main.js` (input and loop).
