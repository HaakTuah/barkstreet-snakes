# Steering hint review

No blocking difference found in the proposed HUD cleanup against 626653ae. The saved value is a rank in the current candidate list. Both versions try the same row and side order, keep a clear rank, and otherwise pick the first clear rank. A fully blocked list takes rank zero with a clamped row. With no horizontal fit, both use the raw preferred row (y = −9 for a 233 px hint on a 240 px board at head y = 26).

**Nonblocking dissent on stability** (game/hud.js, proposed lines 349–362). On a 240 px board with a 60 × 20 hint, head y = 120, block the right candidate at x = 176. Head x = 163 picks rank 1, left at (90,85). Remove the bubble and move to 163.01, then back. The right side stops fitting and rank 1 becomes the opposite row on the left, then switches back. Both yield y = 85 → 135 → 85 while the original left position remains available. A direction flip also exchanges rows. Stability holds for an unchanged ordering and a clear saved candidate. Avoid promising an unchanged physical position. The four-pixel gap is tested before rounding, so a fractional bubble at 197.5 and a hint rounded from 133.5 to 134 leave 3.5 px. These are inherited behaviours.
Job: unforeseen

**Cost** (lines 351–357). The local helper is defensible for the two explicit row calls, shared fit logic and single clamp per row. It exchanges a two-element sign array for a capturing function per invocation at source level. Neither actual allocations nor a speed gain are established. The call only runs while the hint is active. No design change recommended.

**Reproduction** from the clean clone with Node 24.22.3, after verifying the single HUD hunk with git apply --check

    patch --quiet -o - game/hud.js < ../hint_stability-output/fix.patch | node ../hint_reader-output/check.mjs

23 synthetic placements passed on both revisions, including exact and just-missed margins, all four bubble gap boundaries, half-pixel ties, lost and retained ranks, top and bottom preference thresholds and both fallbacks. Only the arithmetic through the transform assignment ran with inert objects. The HUD, frame order, toast consumer, grid and design topic 30 were read for context. No rendering, live placement, timing, suite or release check. All holds remain.
