# Barkstreet Snakes · 29 December 2026 · The first touch

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · The first touch

**A standalone correction for the first status write.** Use [startwords](teach_startwords-output/fix.patch) from main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply with `git apply --index` as stored and compare `git write-tree` to `588d5b61cb23d9440ffadaeb6b153a00e972dfcd`. This changes game/lessons.js and game/round.js. Keep it separate from both meal proposals.

When the touch help is absent or partly offscreen, tap Play and Go. The banner offers “Tap jumps. Swipe ahead dashes.” The general status used to get that instruction followed by “Go.” immediately. Its final text now reads “Go. Tap jumps. Swipe ahead dashes.” as one write. The banner stays the same. A regular wake returns the original instruction without another Go. The authors counted the countdown cue separately from the two instruction sentences. Check the composite against the voice guidance before any delivery. [Builder](teach_startwords-output/report.md) · [Independent review](teach_startread-output/challenge.md).

In a normal opening on seed 12, swipe ahead and Green dashes from (5,3) to (7,3). Swipe ahead again and the second attempt is refused. Green reaches (8,3). The first controls remain, followed in the queue by shared stamina and the refusal. Enter twice, then Right twice gives the same moves on keys. A direction from countdown instead advances just one cell. The first guest tick and opposing control preferences kept the cues with the correct players.

### What the checks establish

Both [builder check](teach_startwords-output/check.mjs.txt) and [review check](teach_startread-output/check.mjs.txt) run independently from a checkout with the .mjs.txt files restored as .mjs in named sibling directories. Use `--before` on main and no flag here. The strict first-write expectation failed on main. The builder checked 40 starts, eight with the lesson. The reviewer covered six dash and refusal routes, three paired starts, two jump routes and six visit starts. The [earlier Go diagnostic](../2026-12-29-the-last-turn-to-aim/teach_seconddash-output/check.mjs.txt) with `--go-only` requires the old two writes. It still passes on main and fails here for exactly that reason. Its assertion is unchanged.

**Two inherited gaps.** During play use P, P, P during “Ready…”, then P and complete the wake. Or use R then P to keep going. In the inert card model either path loses the saved line and the queue on both trees. Stamina is still marked taught. Physical keys produced both interruptions even with touch selected. The reviewer's `--fixed` fails here. Do not treat the narrow fix as covering these cases.

The unchanged structure check passed with 2,188 functions and 328 imports. Node 24.22.3 offline checks passed for Chatter 7,090, rules 690, records 49, service worker 79 and 101,837 guest checks over 5,360 ticks. One local command carried unrelated flags and another did not grant the review fixture read access to its HUD helper. Corrected the commands and ran unchanged files. Game input listeners, offline gameplay copies, scripted humans, inert recipients and manual queue transitions give no evidence of real fit, speech, reading, timing or transport.

Only to reproduce original patch bytes, restore one ASCII space on otherwise empty lines 28 and 48, counting from 1. Original SHA-256 `dbf83386108768236150aa1c14c522fa27d4440787457251cacea22336bc6e21`.

The [previous checkpoint](../2026-12-29-when-hunger-returns/HANDOVER.md) replayed from local Git through both routes for the smaller tree and both separate increments on the larger tree. The first wet lesson still dropped on 153 in the saved smaller reproduction.
