# First-turn identification

Retain `drawYou` as written on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The friend branch ends before the local ring and chevrons. Each arrow uses the same side decision and the player's opacity is restored before the YOU label. Pulling those short paint steps into new globals or per-frame closures would cost more than the reading saved. No product change or patch.

## What the numeric fixtures show

- At the top, moving up, head heights 83.19, 83.20 and 83.21 in a 768-unit board put the marker below, above and above. The bottom mirror moving down puts it below at 684.79 and 684.80, above at 684.81. The strict cutoffs in `render/you.js` and `game/hud.js` use the same 2.6 cells.
- The YOU label center can still leave the board. The tip, shaft and text spacing add up to 2.52 cells plus up to 0.18 of bounce. At a peak and head height 84 the center is −2.4. At the exact upper and lower cutoffs the centers are −3.2 and 771.2. With reduced motion the upper case yields 2.56 and matches the complete zero-phase trace. These are coordinates, with no estimate of glyph coverage. The HUD normally clamps its hint box to a four-pixel inset.
- Even if both head coordinates agree, at 320 CSS pixels wide and logical y = 83.2, the HUD computes 34.666666666666664 against 34.66666666666667. Its first choice is below while the marker is above. At width 384 the initial preferences agree in all three upper cases. This comparison assumes an unobstructed hint with space, identical inputs and full numeric precision. The marker reads `a.pts`, while `headPx` uses `a.bx/by` for a current draw or interpolation otherwise. The available files do not establish whether exact equality occurs in play.
- A downward start followed by horizontal travel in the middle keeps the arrow below. A fresh horizontal hint prefers above. This is a counterexample to replacing remembered side with HUD preference. The hint is intended to disappear when steering starts and may move around bubbles, so this sequence alone does not demonstrate a visible mismatch.

A geometry change would require a separate decision about label clearance and the hint's placement. No confirmed gameplay defect or timing claim. The frame order remains marker after particles and before floaters.

## Readings taken and checks

Read AGENTS, its six imports, other-builders, SECURITY, bugs, cleaning, code-shape, tests and test-writing. Used the design index for topic 30, its first-seconds section, render/you and the relevant passages in render/core, render/world, game/hud, game/round, game/core and tuning. The design calls for per-screen identification and a soft fade. Existing code gives the controller the visibility decision and retains the last safe side to avoid jumping.

From the isolated checkout, `node ../you_marker-output/check.mjs` passed on Node 24.22.3. Only the marker fragment ran with invented inputs and a call recorder. The HUD preference is an independent arithmetic comparison. The recorder also checked friend and local ordering, local ink and opacity, suppression at the right edge, disabled and low-alpha starts, and reduced motion. The source diff for render/you.js was empty. No game, renderer frame, browser, suite or gate ran. All holds remain.
