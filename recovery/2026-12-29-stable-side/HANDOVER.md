# Barkstreet Snakes · 29 December 2026 · Steady hint placement

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keep a clear position through both crossings

The [second candidate](hint_anchor2-output/fix.patch) supersedes the [rejected patch](../2026-12-29-steering-drop/HANDOVER.md). It remembers the clear side and row, drops the obsolete rank, keeps the row when its side no longer fits, and follows the new preference on a flip. An obstructed position gives way to the first clear choice. With every position blocked it uses the first fitting choice and forgets the anchor. This changes placement behavior. Keep it outside the preservation assembly.

Follow the third human left on a 384 px board with a 110 × 20 label and no bubbles, y = 328. The box goes from (119, 278) at x = 250 to (117, 278) at 248. When the left side stops fitting it moves from (4, 278) at 135 to (155, 278) at 134. The horizontal relocation is necessary. The drop to 358 is gone. In the separate moving bubble case at y = 56 the hint stays at y = 6.

The [writer](hint_anchor2-output/report.md) and [independent reviewer](anchor_reader2-output/challenge.md) found no blocking case in the revised geometry. It can still make four clearance checks on a frame where a retained fourth spot used to take one. No extra dimension reads in these examples. At a synthetic height of 376 the two rows clamp together, permitting repeated tests of one coordinate. Oversized labels, real sizes, performance and perception remain open.

## Reproduction

Use Node 24.22.3. Apply only this patch with SHA-256 `c8ab7bbf6a59c1a0b59133763f97ed99f3caf3e61148347b1a386c8679cbc47b` to a separate copy of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` for tree `fd3d01d1a7bd418174d747f264252f3c315b79c4`. It changes game/hud.js. The installed read-only structure check passed at 2,190 functions and 328 imports. The previous placeSteerHint entry is obsolete. No baseline edit.

Restore the .mjs.txt copies as .mjs in sibling folders. On each source run `node --permission ../hint_anchor2-output/check.mjs < game/hud.js`. The [83 assertions](hint_anchor2-output/check.mjs.txt) missed 14 on main and 11 on the first candidate. All passed on the second. From clean main supply the revised game/hud.js on standard input to `node --permission --allow-fs-read=game/hud.js ../anchor_reader2-output/check.mjs`. The [independent check](anchor_reader2-output/check.mjs.txt) passed including 384 transition sequences. It also confirmed the simultaneous flip cases and the extra possible clearance calls. These are synthetic transforms with inert elements.

## Replace the earlier cleanup in a separate tree

The patch conflicts with the [earlier placement cleanup](../2026-12-29-steering-hint/HANDOVER.md). On a copy of the [eighteen-file assembly](../2026-12-29-fading-face/HANDOVER.md) at `bd3540b0ae7ba3a94934d72fa294eaad09c85281`, reverse that cleanup alone to obtain `b1f114f091da79df4d8bf786455759cd864156cc`. Apply this revision to obtain `0507e9b9c1237188ffd07ce9a617004ffe19900f`. Only game/hud.js differs from the starting assembly. Both probes, the independent banner checks and 17 focused presses passed. This tree does not include the [first direction correction](../2026-12-29-first-direction/HANDOVER.md). No browser or play assessment.
