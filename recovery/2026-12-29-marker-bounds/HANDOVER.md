# Barkstreet Snakes · 29 December 2026 · The arrow and the label need the same space

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Why moving the label alone fails

The [first-turn marker review](../2026-12-29-marker-edge/HANDOVER.md) established that a full-size YOU label's center can cross a board edge during an ordinary glide. The [follow-up](marker_guard-output/report.md) compares the space needed by the text, outline and shaft. Leave this defect open. The local alternatives either lose alignment with the instruction, change the shape of the arrow or rely on font dimensions that have not been measured.

At a distance of 84 logical units the peak-bounce center extends 2.4 units beyond the edge. With invented ascent 11 and descent 9, moving the whole outlined label within the top edge costs 15.96 units. The gap to the shaft has only 6.52. The vertical bounds would overlap by 9.44. The mirrored bottom example has the same shortfall. Stopping the bounce leaves the text center inside but does not keep that example’s whole outline inside. A smaller friend label can have the same problem. These dimensions illustrate a constraint. They are not measurements of the installed font.

A future visual decision should consider both letter edges, half the strokes and the peak of the bounce. Check the marker and the direction hint together through both approaches, preserving a stable side and avoiding rival speech. Keep the [first-key dismissal](../2026-12-29-first-direction/HANDOVER.md) independent.

## Check the arithmetic

Restore the [recorder](marker_guard-output/check.mjs.txt) as check.mjs in its matching sibling directory. From unchanged main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, with Node 24.22.3, run `node --permission --allow-fs-read=render/you.js --allow-fs-read=game/hud.js ../marker_guard-output/check.mjs`. The peak, reduced, friend, tall-text and mirrored boundary assertions passed. They reproduce the limitation with inert drawing calls, supplied dimensions and Float32 coordinates. No patch, renderer frame or browser observation.
