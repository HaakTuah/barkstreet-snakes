# Barkstreet Snakes · 29 December 2026 · Steering hint drops a row

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Stop the first steering-hint patch

The [first proposal](hint_anchor-output/fix.patch) makes two isolated transitions look better in the [writer's examples](hint_anchor-output/report.md). The [independent reader](anchor_reader-output/challenge.md) continued the first path until the other side stopped fitting. The proposal leaves the hint eighty pixels too low there. Both the behavioral and structure objections stand. Keep this patch out of every assembly.

On a 384 px board with a 110 × 20 label, no bubbles and the head at y = 328, move left through x = 296, 250, 249.2, 248, 135, 134.81, 134.79, 134, 133. At 248 the old code unnecessarily swaps sides from x = 119 at 250 to 269. The proposal smoothly reaches 117. But as the head passes 134.8, the upper left slot disappears. Rank 1 becomes lower right. At 134 the proposed box begins at (155, 358) even though (155, 278) remains clear. The drop persists. The follow-up should remember the actual position rather than relying on an old index.

A separate flip with simultaneous speech and heading changes also needs care. Its reachability during real play is uncertain. The straight boundary case does not need any flip, speech, reversal or resize. These are arithmetic results with supplied dimensions. No display observation or new behavior approval.

## Reproduce the blocker

Use Node 24.22.3, main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and a separate copy with only this patch, SHA-256 `a373f71f9a2d9081f3f581439b41135e7e9d0f827540e814a6f782fffb4546e5`. The latter has tree `36b6b603dd2f5a515dbfd5f8415014ef27dd0591`. Rename the .mjs.txt copies to .mjs in matching sibling folders.

1. On each tree run `node --permission ../hint_anchor-output/check.mjs < game/hud.js`. The [writer's 29 cases](hint_anchor-output/check.mjs.txt) missed four expected transforms and exceeded four passes once on main. All passed on the rejected patch.
2. From clean main, supply the patched game/hud.js as standard input to `node --permission --allow-fs-read=game/hud.js ../anchor_reader-output/check.mjs`. A pass reproduces the [independent counterexample](anchor_reader-output/check.mjs.txt) including the drop. Both final coordinates and the simultaneous flip were verified.
3. The installed read-only structure check failed for placeSteerHint. The candidate has 28 lines, one level of nesting and 21 branch points against 19, zero and 16. Keep the baseline unchanged.

This [placement cleanup](../2026-12-29-steering-hint/HANDOVER.md) and the [dismissal change](../2026-12-29-first-direction/HANDOVER.md) are separate earlier proposals. Neither is a prerequisite for seeing this defect.
