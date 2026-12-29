# Barkstreet Snakes · 29 December 2026 · When a turn matters

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Two decisions

Use each on a separate clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Both structure checks and both sets of five offline suites passed before the stop. Keep the remaining failures.

| First question | Direct patch | Expected tree |
| --- | --- | --- |
| Can I eat this apple yet? | [waitspit](teach_waitspit-output/whole.patch) · 2 files | `32633ec6b1891f59cbc816f2820ea2dd5628df78` |
| Will I slide or swallow? | [wateragain](../2026-12-29-the-next-slide/teach_wateragain-output/whole.patch) · 10 files | `fd08d8fbd574ad11d3f5f294d58c46591d2c1204` |

### Steer before the spit

On seed 9 at (1,19), **Right 73 and Up 74** eats the apple as the mushroom comes out. For the other approach go right on 72, down on 73, left on 74. The player crossed the apple before spitting. Up on 75 then right on 76 recovers it. Down then right leaves it intact. The [steering from Go](teach_waitspit-output/report.md) includes local Green and guest Pear.

“Starving at 3. Eat as soon as the mushroom’s popped out.” is a proposed line for a full mouth. An apple can feed on the spit move. A first reading with a free mouth still ends “Eat now.” A reading already showing keeps its time. If resumed on waking it may repeat the mushroom condition even after the spit. Someone seeing it then may misunderstand. Keep the earlier question about treating the countdown cue separately from the two control sentences.

* Apply [turnback whole](../2026-12-29-hungry-again/teach_turnback-output/whole.patch) for `ca5e59bd07dec294f23df76925afaac042671c52` and [this increment](teach_waitspit-output/fix.patch) instead of the direct route if comparing both. `git apply --index` and `git write-tree` agreed. The new [check](teach_waitspit-output/check.mjs.txt) failed on the parent and passed here, 44 apple paths plus 36 lean routes, 16 returns and four paired controls. The [independent challenge](../2026-12-29-before-the-edge/teach_returnread-output/check.mjs.txt) with `--fixed` passed 128 routes and four queue cases. Five older opening and pause checks also passed.
* **Two failures preserved.** The untouched turnback and napturn checks still ask for the empty-mouth line while holding a mushroom. The report identifies both assertions. Their original failures reproduced. The new fixture checks the corresponding routes separately. No old expectation was changed. Structure passed with 2,192 functions and 328 imports.

### One turn while it is wet

The [earlier smaller proposal](../2026-12-29-the-next-slide/HANDOVER.md) finished all five offline suites on Node 24.22.3. Chatter 7,090, rules 690, records 49, service worker 79, and 101,837 guest checks over 5,360 ticks. The separate redline history failure still stands.

On the [reviewer's approach](teach_wateredge-output/challenge.md), a mushroom rolls to (18,11) on 197. With the keyboard, or with touch help in view, the message arrives on 198. Go up on 199. Continue straight on 200 to slide. Left on 201 takes food and the snake finishes at five. Turn left instead on 200 and take the longer path. Two meals grow the snake to six before the dry mushroom cuts it to three on 204. The words may still be on screen. They started while true. With touch help hidden a useful aiming line can still occupy that place.

A wider loop means the warning skips on 198, then the mushroom lands on 199. That fresh example no longer gets a place. The [stronger check](teach_wateredge-output/check.mjs.txt) with `--fixed` would reverse the existing once-only rule. The reviewer kept this as a limit. Keep the objection and the earlier check together. The fixture uses roomread and the same four helpers as wateragain.

### Restore notes

Restore .mjs.txt as .mjs in named sibling folders outside the trial. Apply patches as stored. Only to reproduce original patch bytes put one ASCII space on each named empty line.

| Original | Lines | SHA-256 |
| --- | --- | --- |
| waitspit increment | 14, 24 | `b83950e3f8feaf70d6238c20465aec6d6dc4e27a18e0be1a14172ac6633f4718` |
| waitspit whole | 28, 42, 167, 195 | `8bfec179fc9df1a2d55617412e2066146aa7c8c66d4e3726e465a0f6ebaf6214` |
