# Barkstreet Snakes · 29 December 2026 · Controller cues

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #843 · What to keep

Keep the tests first. These are separate local comparisons in game/round.js. The two bird patches are alternatives. Both versions, the score change and all evidence below start from `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`. See the [preceding guide](../2026-12-29-recovery-guide/HANDOVER.md) for the earlier groups, including #783 and the endRound proposal.

**Bird landing.** The [original option](bird_cues-output/report.md) installs a public property. Ordinary mock calls match, but an [independent reader](cues_review-output/challenge.md) found a forwarding wrapper breaks when the saved function consults its replacement for that property. Taking just the state and declaration also loses the property. Keep this version only to reproduce those failures.

The [revision](bird_cues2-output/report.md) names the two ways a bird lands inside the existing function. Both share the same memory of past calls. It leaves the drum path separate. The [second reading](cues_review2-output/challenge.md) found the forwarding and declaration issues resolved. The decisions split 9 and 11 by hand, still 20 overall. The nested function may have an allocation cost on each call. Keep this uncertainty open. No installed wrapper was found.

**Danger.** Keep the [score cases](danger_levels-output/report.md) and [guest controls](danger_review-output/challenge.md). On a 24-wide board the guest can have a human in the middle of the seat list two cells away. The expected score is 0.75 where a search limited to the first and last rivals would give zero. Preserve the 0.25 boundary. The missing-board control substitutes the player lookup, which in the game can read the board before that guard. Defer this rewrite. It names the two sources of risk but pushes some decisions into the occupancy callback, adds lines and can call two extra built-in math operations. No score loss on a valid input was found.

## Recheck in isolation

Verify this manifest and read the scripts first. Use Bash with `set -euo pipefail`, LF and local Node 24.22.3. Copy the output folders outside the source, beside separate clean main checkouts. In the working folders only, strip the final `.txt` from each check.mjs.txt. Use the original folder names. Check every application with `git apply --check --index` before `git apply --index`. Require the staged whitespace check, only game/round.js changed and the indicated `git write-tree` result. Never stack the bird patches.

| Separate patch | Expected source tree | Builder comparison |
| --- | --- | --- |
| [Earlier property](bird_cues-output/bird.patch) | `9411f684148fffd7bd0146f0088dad89691f5882` | 45 ordinary frames, wrapper and declaration fail |
| [Local function](bird_cues2-output/bird.patch) | `1507617e03df2fac26303100e19f9764bda99b61` | The same 45 frames in ordinary, forwarded and declaration-only modes |
| [Score option](danger_levels-output/danger.patch) | `58a33778dd26b77caabf4e199bc9a7e16e94a96a` | 29 cases including exact game reads and hole probes |

Use the [first bird check](bird_cues-output/check.mjs.txt) for both options. From each patched checkout pass `git show HEAD:game/round.js` on standard input. Follow the revision report for the two transformed modes. From a separate untouched main checkout, give the **patched file** on standard input to the corresponding independent check. The directions differ on purpose.

| Independent check on main | Required input and result |
| --- | --- |
| [First](cues_review-output/check.mjs.txt) | Property option only. 15 frames, 50 checkpoints and seven deliberate mistakes caught. The probe requires the wrapper failure. |
| [Second](cues_review2-output/check.mjs.txt) | Local function only. 19 frames and 59 checkpoints in direct and frozen forwarding modes. Both modes caught seven mistakes. Reverse application matched the original bytes. |
| [Guest](danger_review-output/check.mjs.txt) | No stdin. Reads the unchanged source and the score patch beside the checkout. Seven paired cases. |

For the [other score check](danger_levels-output/check.mjs.txt), from a fresh checkout pass the original file on stdin with `--before`, then apply only the score option and again pass the original on stdin, omitting the flag. Both ordered traces gave SHA-256 `09ec5357abdfcd338b481e5190f21b73bea9462c8e3d5cdc7882ca4453ce8705`.

The installed structure check with the unchanged baseline passed on each isolated proposal. Each read 2,189 functions and 328 imports, with 18 unresolved imports, and reported one obsolete entry, birdSounds or dangerOf respectively. Keep the baseline untouched. This does not exercise the controller assembly, game, real sound, frame timing, screen, integration or browser. In particular, the main bird selector uses the following sounds declaration. A different parent that moves that declaration needs a fresh selector review. Require durable project coverage and the applicable checks before adoption.

## #851 · One attribution resolved

The [follow-up](charge_source-output/challenge.md) to [source comments](../2026-12-29-source-comments/HANDOVER.md) found an exact 21-word match to the queue record. Its owner attribution covers a separate passage. Keep tools/rules/27-dropped-charges.js lines 1–3 as a queue citation. All other exclusions and limitations stand.

## Recovery

Parent `b8e0fe10689631d034b6e72115a2df7abb11bfe4`, tree `a1dceee1c2772f085f9e8f92c9f7d152254c467a`. Verify its [manifest](../2026-12-29-recovery-guide/SHA256SUMS) against SHA-256 `8f5bb0f0ec07df96f6ec575dd5a24eefb2dd9f011b854fe00084035a1f3a7107`. Check all 3,216 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
