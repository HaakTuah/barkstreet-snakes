# Barkstreet Snakes · 29 December 2026 · First swipe, first meal

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · First swipe, first meal

**Smaller ten-file proposal.** The first touch correction and the meal can be tried together. The two-file opening and pause alternative remains separate. Apply [swipemeal whole](teach_swipemeal-output/whole.patch) on clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` or [wateragain whole](../2026-12-29-the-next-slide/teach_wateragain-output/whole.patch) for `fd08d8fbd574ad11d3f5f294d58c46591d2c1204` and [this increment](teach_swipemeal-output/fix.patch). I applied both ways with `git apply --index` and got `af8b6865faf63f33409e832daf402f51cc9267d8` by `git write-tree`. The increment changes game/lessons.js and game/round.js.

### Play from Go

Seed 7, normal season, four human seats, Green, touch help hidden. “Go. Tap jumps. Swipe ahead dashes.” stays in the general status as one write. Previously the status got the controls followed immediately by Go alone. The banner still carries both controls. Green's urgent hunger line first appears on 72.

1. Swipe right on 1, down 10, left 18, up 28, right 36, down 44, left 52, up 60, right 76, down 82, right 91 and down 92.
2. Swipe down again on 96. The snake dashes. Turn right on 99. The snake reaches (15,17). Turn up on 102. Green eats at three on (15,16) with one growth pending.
3. Omit Up and starve on (16,17). Omit the dash instead and reach the same corner one move later. Right on 100 and coasting leaves Green at (15,17), out of time.

This route goes around the mushroom. Keep the [different route](../2026-12-29-the-earlier-apple/HANDOVER.md) through the mushroom distinct. The [builder](teach_swipemeal-output/report.md) gives the guest approach. The [12 paths](teach_swipemeal-output/check.mjs.txt) use [redline](../2026-12-29-a-press-and-a-peck/teach_redline-output/check.mjs.txt) as a helper. Restore the two .mjs.txt files as .mjs under the named sibling folders and run from a disposable source checkout on Node 24.22.3. Use `--before` on wateragain. The strict check failed there and passed here. Both earlier boot checks run separately. The exact saved test has no child process.

### Evidence and limits

I repeated the 40 starts, first dash and refusal, 40 repeated landing and shield cases, 16 wet choices, 40 meal routes and 32 near or deadline meals. All passed. The structure check read 2,230 functions and 328 imports with no new failure. Five offline suites passed. Chatter 7,090, rules 690, records 49, service worker 79, and 101,837 guest checks across 5,360 ticks.

**Hold for interruption.** The [old Go-only assertion](../2026-12-29-the-last-turn-to-aim/teach_seconddash-output/check.mjs.txt) still expects two writes. The [stronger opening review](../2026-12-29-the-first-touch/teach_startread-output/check.mjs.txt) with `--fixed` still loses queued controls and stamina after an interrupted wake or a cancelled restart. I reproduced both failures. The composite cue still has three sentence endings if counted with the lesson. The separate [pause alternative](../2026-12-29-when-a-turn-matters/HANDOVER.md) has its own limitations. Do not stack them.

The three previous reviews replayed from local Git alone. These are scripted actions using the real listeners, offline copies, synthetic boxes, in-memory receipts and inert recipients. No claim about learning the swipe, hearing or seeing the cue, reaction time or online delivery.

Only for the original patch bytes put a single ASCII space on empty lines 28 and 48 in the increment for SHA-256 `b672b564c7c47ddeebc05f726c937feb1d7dade43e8fc4fba789c46395136f4e` and on lines 8, 16, 37, 57, 62, 85, 311, 410, 432 and 732 in the whole for `3e6dfa5053a0bf96b7665e936e2a5f4383d02c0be523dbf3593e591382f2ed37`.
