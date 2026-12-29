# Barkstreet Snakes · 29 December 2026 · One press or two

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## When should I jump?

Two proposals share **the same parent**. Use main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` plus [choices2](../2026-12-29-changing-power/teach_choices2-output/whole.patch) then [expire](../2026-12-29-moving-bridge/teach_expire-output/fix.patch), giving `8a6898e4a2f95f62d251cdc2743244a906e6b6c4`. Take one increment at a time. Apply with `git apply --index` and compare `git write-tree`. Restore any named .mjs.txt as .mjs outside the game, then run from the proposed tree on Node 24.22.3.

**One press to leave the pocket.** [Moves](teach_island-output/check.mjs.txt) · [report](teach_island-output/report.md) · [patch](teach_island-output/fix.patch) → `03d0cc0c6771cdfa9fc4f1f033aa940babca375c`.

From (9,9), press now or at (14,9) to cross three holes to (18,9). Crawling dies. A one-cell crossing to (12,9) at length three also saves a life. Four holes directly ahead used to spend the lesson if a side route had one. The forward check now considers the actual landing and a head approaching the path. A turn can withdraw the key. A later dash from a rival can still change the board. The new check failed on the parent and passed here with four earlier fixtures and the shape gate.

**Two presses to go now.** [Moves](teach_leapnow-output/check.mjs.txt) · [report](teach_leapnow-output/report.md) · [patch](teach_leapnow-output/fix.patch) → `43d089de6342ad1fd4ae9f95fe4c3a99e45da28d`.

The player starts at (8,9), the flier at (11,12). Three moves to the same cell at (11,9). One press leaves the player stunned at (10,9). Two cross above the rival and land at (12,9). Both inputs worked, and the control withdrew on a turn or new obstruction. The old example still used a banner. The focused trial and four earlier fixtures passed here. **Gate failure** in game/lessons.js leapNow line 770, sixteen branch points against fifteen allowed. Keep the tests, separate the responsibilities and rerun on integration. The short window to read this is unproven.

## The moving bridge with the edge warning

[Moves](teach_crossing2-output/check.mjs.txt) · [report](teach_crossing2-output/report.md) · [increment](teach_crossing2-output/fix.patch) on the [warning](../2026-12-29-warning-at-landing/teach_crossplay3-output/whole.patch) `0c48eb41a41944ed94827305e7e8c93455f22b1e` or [whole](teach_crossing2-output/whole.patch) on main → `c33ba8360de5a7ebf71c9ba921a495d7aba08529`. Separate from both jump trials.

The [original example](../2026-12-29-moving-bridge/teach_crossing-output/check.mjs.txt) failed on move two on this parent. It still reproduces the last safe turn on eight and fall on nine here. A leaf on the exit at (10,10) takes priority. The warning first fits on nine or, if blocked, ten. No receipt for a bridge line that never fit. Do not use the new leaf fixture as evidence of the failure on the parent. It needs the new voiceHeld helper there.

Eligibility is now separate from keeping a reading current. All eleven targeted invocations passed here, including the independent expiry challenge. The shape gate passed with 2,320 functions and 328 imports. The [previous checkpoint](../2026-12-29-warning-at-landing/HANDOVER.md) restored whole and in steps, with nineteen checks rerun on the whole. Keep the disputed banner and contested reminder checks and the separate seat question open. Check what happens to a promised charge if a shot is already in flight. Reading speed, actual screens and guest delivery remain unverified.

## Original patch bytes

The stored versions apply directly. For original byte comparison only, put one ASCII space on each listed empty context row. Original SHA-256 follows.

- island fix 24,61,93,125,189 — `05e1daf2bc3c0193d8acd2829726b7dc643e45d87e0dc890e90e70acac999e54`
- leapnow fix 19,46 — `3333bc696d096a7905386c68c7a0f530f3fdbacd8d527d7e2010d2f84879837a`
- crossing2 fix 26,38,55 — `215714c02e8a4db812c1fab3e0d6cbed5fa2d5d26cfe64db4436eb66822b1577`
- crossing2 whole 8,16,37,57,62,85,363,411,422,424,472,494,515,517,533,589,1165 — `45b474b45f5a7b045fb121b62d1bc22ca23492e4457c16df6ad2ff6120d726ec`
