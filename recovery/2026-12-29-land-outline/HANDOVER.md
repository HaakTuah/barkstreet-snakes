# Barkstreet Snakes · 29 December 2026 · One pass over the exposed sides

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A single flag for an exposed side

The [#843 cleanup](land_plan-output/fix.patch) describes one set of sides that have yet to be traced. On the 24 by 24 grid this retires a 2,304-byte array and one reset of that array per trace. It does not change the growth plan, flag animation or pit shape.

The [author](land_plan-output/report.md) and [independent review](land_reader-output/challenge.md) give an argument beyond selected shapes. The outgoing table starts empty and only ever points to exposed sides. After the same prefix of a traversal, a set bit in the new array means exactly that the side was exposed and has not been visited. That makes the next available side, the loop termination and the next starting side identical. The reset handles a smaller shape following a large one. This assumes a stable input mask. The permitted caller review found no external dependence on the old flag contents. Unexamined scripts remain outside the claim.

## Isolated checks

Use Node 24.22.3. Apply the patch with SHA-256 `18af80e51946c27a09f258ee8926626c06739130dd62abd62c5ae051503b469e` to a disposable copy of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, keeping HEAD there. Only render/land.js changes. The result has tree `5586ec790c0d3678eacefe2c537c2244180611b0`. The installed read-only structure check passed, marking the old traceCells and tSeen entries obsolete. Leave the baseline intact.

Restore check.mjs.txt as check.mjs in each sibling folder. Put an untouched copy of main in a sibling called check-readers. Use pipe failure propagation.

- `node --permission --allow-fs-read=render/land.js --allow-fs-read=../check-readers/render/land.js ../land_plan-output/check.mjs ../check-readers/render/land.js render/land.js` passed the [516 writer cases](land_plan-output/check.mjs.txt).
- `git show HEAD:render/land.js | node --permission --allow-fs-read=render/land.js --allow-fs-read=tuning.js ../land_reader-output/check.mjs` passed [5,152 independent cases](land_reader-output/check.mjs.txt), covering ordered traversal and the side kinds of 305,816 sides per version.

## Twenty-file assembly

Start with the [nineteen-file assembly](../2026-12-29-warning-cracks/HANDOVER.md) at `6941361e030f8f5eb939d043435f2e9dfc07f8a3`. Add only the land patch to get `15b26593d90dd351272c25206e55532af624d67b` with the isolated land file unchanged. The installed structure check read 2,223 functions and 328 imports, noted 17 obsolete or moved entries and 18 unresolved imports, and passed. The outline, crack, body, pit, gaze, ledge, flag, hint, banner and press checks passed. This tree keeps the original steering and ledge behavior and stays separate from all proposed rule changes. No rendering, performance, browser or release claim.
