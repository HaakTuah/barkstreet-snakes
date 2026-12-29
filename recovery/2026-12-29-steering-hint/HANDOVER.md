# Barkstreet Snakes · 29 December 2026 · Steering hint placement and stability

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A clear hint can switch sides

The [placement cleanup](hint_stability-output/fix.patch) for #843 preserves a saved index. It cannot guarantee a stable physical position. The [independent challenge](hint_reader-output/challenge.md) found an inherited jump of 50 px at a synthetic horizontal boundary. The [reachability review](hint_reach-output/report.md) found a simpler one-way case that needs neither speech nor reversal.

Consider the third of four human seats starting at (18,20) heading left. Supply a board of 384 CSS px, a 110 × 20 hint and no inputs. As the head moves from x 250 to 248, a still-clear left candidate moves from (119,278) to (117,278). The first available rank becomes the newly fitting right candidate. The hint moves to (269,278), a 150 px jump. The width range in the review is derived, with no font or device measurement. The corresponding solo rightward move loses its former side and has to move. A second, conditional solo case gives an 80 px vertical move with a particular rival path and bubble. No observed repeated flicker or measured frequency. Keep the ready-card input question separate.

## Before and after

Use Node 24.22.3 and main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply the [writer's](hint_stability-output/report.md) patch alone to game/hud.js in a separate copy for tree `eff5fe1f11bccc914d3a6be3415b01ab9487a3b1`. The local helper replaces a temporary pair of signs. It introduces a captured function on a path used while the hint is active. No measured runtime gain. The structure check passed with 2,189 functions and 328 imports, marking the old placement listing obsolete. The baseline is unchanged.

Restore each .mjs.txt as .mjs in its matching sibling folder outside the source. Run `node --permission --allow-fs-read=. ../hint_stability-output/check.mjs` on both trees. From the unmodified tree run `node --permission --allow-fs-read=. ../hint_reader-output/check.mjs` with the proposed game/hud.js on standard input. The [35 fixed placements](hint_stability-output/check.mjs.txt) and [23 independent cases](hint_reader-output/check.mjs.txt) passed on both. On main only, run `node --permission --allow-fs-read=. ../hint_reach-output/check.mjs`. That [line-based check](hint_reach-output/check.mjs.txt) passed the three supplied HUD sequences. It does not run a game, AI, network session or renderer.

Starting from the [wrapped banner assembly](../2026-12-29-banner-states/HANDOVER.md) at `b254e091caf871c85a0f52670fc6903c22efa448`, the same placement patch yields `f4fc77abcc3127b95fbda7ae61da8e4d7552a4fa`. Both placement probes passed on that pair. The reader's independent banner cases also passed on the result. This is preservation evidence. A decision to track a physical side or row across fit changes would be a separate behavioral choice.
