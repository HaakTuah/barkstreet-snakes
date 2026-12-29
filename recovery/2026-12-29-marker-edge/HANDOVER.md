# Barkstreet Snakes · 29 December 2026 · The opening marker at the board edge

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## The center of the YOU label can pass the board edge

The [initial review](you_marker-output/report.md) found no useful split for drawYou under #843. Keep the function and its baseline entry intact. The [independent challenge](you_reader-output/challenge.md) separates a reachable placement problem from an arithmetic coincidence. Neither check measured or saw text on a device.

A normal local marker can reach 2.7 cells from the head at the peak of its bounce. Side choice changes at 2.6. In that narrow interval the label center can cross the top or bottom boundary. With reduced motion the offset is 2.52 cells. A friend’s smaller label reaches 2.376. Those protect the centers without guaranteeing that all letters fit. Simply raising the threshold to 2.7 would have the same limitation.

## Reproduce the useful cases

- Take a four-human round with clear straight travel, no steering and the second seat going down or the fourth going up. Under the source assumptions in the challenge, 44 simulated milliseconds after the sixteenth update the head can be 2.63–2.64 cells from the edge. An ordinary board-clock phase places the guest’s own YOU center outside while the hint is still eligible.
- In an already running solo round, turn up before the first tick. The hint leaves and the marker lingers. With an elapsed input of 74 ms following the first tick, the center can be more than two logical units above the board. This path is distinct from a [direction on the ready card](../2026-12-29-first-direction/HANDOVER.md).
- Retain the failed inference. An exact head coordinate of 83.2 on a 320 px example put the two calculations on opposite sides of their thresholds. The ordinary draw buffer stores Float32 values and cannot represent that coordinate or its mirror exactly. No such disagreement was established in play. The off-board center examples use representable coordinates well inside the interval.

From clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, verify render/you.js SHA-256 `387c15ef7e510aed4802270de56352f6a5ff17528a6e0c0c20b2e7adfd333985`. With Node 24.22.3 restore each inert .mjs.txt file in its own sibling directory, dropping .txt. Both `node --permission --allow-fs-read=render/you.js ../you_marker-output/check.mjs` and `node --permission ../you_reader-output/check.mjs` passed. The [first](you_marker-output/check.mjs.txt) records draw requests. The [second](you_reader-output/check.mjs.txt) derives bounds for motion, including the head buffer conversion. No actual network, board, browser or observation of clipping. Preserve the distinction between arrow placement, hint clearance and text extent.
