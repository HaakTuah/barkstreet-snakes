# Barkstreet Snakes · 29 December 2026 · A crossing three moves away

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A new crossing while there is time

On main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, [the combined jump patch](teach_earlylook2-output/whole.patch) gives `e3efdff9145a881df6e3c7e0e7e99ed6f23886b5`. For separate steps use the [later parent](teach_wayout2-output/whole.patch) on main then [the timing increment](teach_earlylook2-output/fix.patch). See [the report](teach_earlylook2-output/report.md) and [moves](teach_earlylook2-output/check.mjs.txt). This does not include the parallel bridge and shot work.

- A flier taking off at tick 40 used to get a lesson at tick 43, one move before impact. The earlier example was already clear at 41. Start when all three moves remain. On an open route the player can crawl once, press, crawl and press again. If the first placement is blocked or news intervenes, a later crossing can teach it.
- At (18,9), two presses land on (22,9) with a turn down. One move later the same presses can put the player in a dead end at (23,9). The hint now clears there. Opening only (23,10) keeps it and allows the turn. Three moves to the crossing do not promise three moves to react.
- The new check failed at tick 41 on the later parent. It and fifteen other targeted checks passed here, including [jumpwatch](../2026-12-29-two-ways-across/teach_jumpwatch-output/check.mjs.txt) --fixed. Shape passed with 2,331 functions and 328 imports. Both inputs and all four phases of the old cycle were exercised with fixed moves. Keep actual screen fit, human reaction and guest delivery open.

### A third route into the trap

[Report](teach_wayout2-output/report.md) · [moves](teach_wayout2-output/check.mjs.txt) · [increment](teach_wayout2-output/fix.patch) on [jumpjoin2](../2026-12-29-jump-guide/teach_jumpjoin2-output/whole.patch) `442d61e33990760b7317f273ae47a6c9575acc60` or whole above on main → `7c8bf33c346a71285d57e4d21094138adff102d1`.

Press once at (13,9). It expires at (19,9). On the parent, the separate bare-bark reminder still encouraged two fresh presses into (23,9) when there was no way off it. Turning down instead reaches (19,14). All three lessons now ask for one ordinary crawl ahead or to the side. This can miss an escape needing another power or moving tail. It cannot promise the rival will leave the way clear. Fourteen checks and shape passed. The timing change is absent at this step.

### Timing alone

[Report](teach_earlylook-output/report.md) · [moves](teach_earlylook-output/check.mjs.txt) · [increment](teach_earlylook-output/fix.patch) on [the original jump pair](../2026-12-29-two-ways-across/teach_jumpjoin-output/whole.patch) `5be80f90316c2c63c26e6180dfc09cd42103f7fc` → `3641247f69aef07018f65a09d769e3e9467da970`.

The first-offer check failed before, then passed with four earlier examples and shape. Jumpwatch in observation mode still sees the trap and then expects the old delay. Its --fixed mode fails here because the trap is real. Do not stack this patch onto either later parent. The combined version moves the check to the shared crossing decision.

## Recovery details

Use `git apply --index` on each stated parent and compare `git write-tree`. Restore .mjs.txt outside the game as .mjs, run from the matching staged tree with Node 24.22.3. Thirteen replays of the [previous proposals](../2026-12-29-jump-guide/HANDOVER.md) restored from Git alone, including the observation of the unsafe cue on the earlier parent. Keep the guide, all conflicts and the other holds.

The stored patches apply directly. The timing increments are byte-exact. For original byte comparison only, restore one ASCII space to the following empty context rows. Original SHA-256 follows.

- wayout2 fix 8,52,64 — `6500a39d2afe6f47d614b525a7c09f86fc1fbae49ffbce9bde01f6de851191e0`
- Both whole patches 8,16,37,57,62,85,363,411,422,424,463,500,522,543,545,561,598,665,1344
- wayout2 whole — `2dcae05f7d3bb5ba0ac9e8286dabdc92cc410e8f1e0a1b465cfb6c6e23b9b312`
- earlylook2 whole — `38361d10f647ceceed1fc0527038df6fb2d03d2aa6f71e126a71ae7b2957600c`
