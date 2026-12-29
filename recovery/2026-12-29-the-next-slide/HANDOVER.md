# Barkstreet Snakes · 29 December 2026 · The next slide

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · The next slide

**Smaller meal proposal.** Apply [wateragain whole](teach_wateragain-output/whole.patch) alone to pinned main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Or apply [goldroom whole](../2026-12-29-a-shield-in-time/teach_goldroom-output/whole.patch) for `c6f92baa350ef0056f3b1534a62a1480ff2f8777`, then [this increment](teach_wateragain-output/fix.patch). Both routes via `git apply --index` gave `fd08d8fbd574ad11d3f5f294d58c46591d2c1204` by `git write-tree`. This changes game/lessons.js and game/toasts.js on top of goldroom. Keep it separate from the larger alternative and the opening proposal.

### Landing after a dry return

On [the earlier repeated-slide route](../2026-12-29-hungry-again/teach_roomread-output/challenge.md), the same player's next landing can keep a waiting lesson useful. The first offer still carries its own age and original position. The banner and announcer receive the lesson on 198 before the actual slide on 199. Both keyboard seats get it with ordinary callbacks. The touch runs use one manual advance. **A written result one move before crossing is weak evidence that someone can use the advice in time.**

* On seed 7 return to (11,10). Go up on 169, right on 170, down on 171, left on 172 and left again on 175. Dash across on the last wet move. An advance on 175 still starts the line. A start on 176 skips it. An earlier reading on 158 or a skip on 169 cannot repeat. A miss over the edge or a different snake's landing cannot extend eligibility.
* Only Green tested the long wait. The later landing on 204 lets the offer start on 205 at about 5,966 game milliseconds. Advancing at 206 at about 6,080 expires it even though Green slides. The [report](teach_wateragain-output/report.md) preserves the other turns, unsuccessful routes and limits.
* [36 cases](teach_wateragain-output/check.mjs.txt) passed in observation mode on goldroom with `--before`, failed there in strict mode and passed here. The 40 roomread paths with `--fixed` now pass. The 32 goldroom and 22 oldread checks, the latter with `--fixed`, still pass. So do six further checks including the return to hunger, snowy openings and the 40 meal routes. The first shield can still appear before the edge in those examples. The earlier late jump concern stands.
* **Failed check retained.** I separately ran [redline](../2026-12-29-a-press-and-a-peck/teach_redline-output/check.mjs.txt) as a standalone check on goldroom and here. Both returned the same failure, byte for byte, first plain Green keyboard path. It asks for the larger proposal's early stamina and ordinary hunger voice lines followed by the urgent advice and sees an empty voice history. No check or baseline change.
* Structure passed with 2,230 functions and 328 imports. The five offline suites on Node 24.22.3 completed before the stop and all passed. Rules recorded 690 checks.
### Replay

The check uses roomread with its four helpers. Keep them as named siblings outside the source checkout. See [the second landing](../2026-12-29-hungry-again/HANDOVER.md).

Only to recreate the original wateragain bytes, put one ASCII space on empty line 17 in the increment for SHA-256 `f904ea4c953347672e95661c3db29c78a028bba84331be105ea57bb4a403c1bb` and on lines 8, 16, 37, 57, 62, 85, 311 and 407 of the whole for `ae861f9112e336f9f8152df7f96739742133987db940975f564a478bae8eedae`. Append one LF after the final newline of the wateragain check for `1a9d287622d67fa21d3b6091a6afca802686b39c6393e62fd2762ce68bf603dc`.
