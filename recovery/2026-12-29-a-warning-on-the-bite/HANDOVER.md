# Barkstreet Snakes · 29 December 2026 · A warning on the bite

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Keep the real opportunity

**The smaller proposal is still blocked.** On `059ff08171ba0de50b72166852de4235219d3d1a`, the first ordinary hunger banner after food can hide a real refusal, an incoming mushroom hit or a wet landing. Dash through the apple at (6,10) on 522 and try again on 523. Main queues the refusal. This proposal queues only hunger. At five before a golden apple, a rival’s spit can instead remove the growth plus one segment. The learner can miss the chance to steer a reply. At four the same hit leaves three and the urgent voice correctly wins. [Routes](teach_icewake-output/challenge.md) · [26 paired controls](teach_icewake-output/check.mjs.txt). Use `--main` on main, no switch to reproduce the proposal and `--fixed` to require the earlier action. Both controls reproduced, and the stronger assertion first failed on the reply.

## Two independent corrections for the larger proposal

Start **each** increment on [the same whole patch](../2026-12-29-the-turn-after-food/teach_blizzard-output/whole.patch), applied alone to main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Require `6e267d964f0ce34a078041285f14d8472e00f895` before either. Both affect only game/lessons.js. Both passed the installed structure check at 2,355 functions and 328 imports, with the existing baseline. These are distinct trees. Keep delivery held pending integration and review.

**Read the bank explanation.** [Increment](teach_finishbank-output/fix.patch) · [report](teach_finishbank-output/report.md) · [32 openings](teach_finishbank-output/check.mjs.txt). Tree `120fdb2e7d0c4cdf1632d54cfbb34a99ec4fcf80`. On seeds 552 and 1578 a first apple lets the player spend the bank on a jump and later dash for a second apple. Let the explanation finish across a quiet spend when it already fit. A blocked start earns nothing. An injury, a real new lesson and a refusal still take over. All 66 [opening paths](../2026-12-29-the-turn-after-food/teach_gofruit-output/check.mjs.txt) now pass `--fixed`. The new check failed on the parent and passed here. The earlier argument for ending it on spending concerned hiding the shared-stamina line. Retain that priority. This increment alone still reproduces all 16 guest fire discrepancies.

**Retire a fire instruction on the learner’s bite.** [Finding](teach_shieldfood-output/challenge.md) · [42 pairs](teach_shieldfood-output/check.mjs.txt) · [increment](teach_firemeal-output/fix.patch) · [report](teach_firemeal-output/report.md) · [meal and steering controls](teach_firemeal-output/check.mjs.txt). Tree `4769772d05771911e64722455dfee81cd7317dd6`. With no space until the saving meal the guest could first hear an instruction to eat on the very bite, and lose the next valid hunger warning. Rechecking the learner’s score, as well as the local meal tick, took the differences from 16 to zero. All 42 paired routes passed `--fixed`. Twelve additional meal pairs failed as a set on the parent and passed here. The other seat’s apple leaves the learner’s line eligible. This change alone keeps the old bank disappearance.

**What a player can still do.** On the side apple route turn Down before 5. A bite on 5 makes growth available to take the burn on 6. Waiting until 6 to eat is too late. On a separate shielded approach, Down before 5 can avoid the stun. Down on 6 can only queue. Changing the rival’s dash on 6 changes the outcome. Twelve screens in the sample stay silent after the player has lost control at three. The optional `--danger` on the parent and `--fixed --danger` on the fire increment both fail on 6. Keep this explanatory question separate. No change to priority for a predicted or forced loss. The builder also found an older heatjoin assertion expecting empty-mouth words while holding a mushroom. It fails identically on parent and fire increment after supplying the missing guest predicates. Preserve it.

## Restore

Apply with `git apply --index` and compare `git write-tree`. Restore .mjs.txt as .mjs in each named sibling folder. Icewake reads [snowsmall](../2026-12-29-after-a-snow-meal/teach_snowsmall-output/check.mjs.txt) and [snowmeal](../2026-12-29-two-equal-waits/teach_snowmeal-output/check.mjs.txt). Firemeal reads shieldfood, which reads snowmeal. Finishbank reads gofruit. Only for comparison with original SHA-256 restore an ASCII space on the empty context line.

* Finishbank row 41 — `84d68dee2fdaebb399d8380a0c43dce425ac411235bde8df5dd74c3e8b9009ca`
* Firemeal row 6 — `4947683dfd0a0f4e0214241c1233142f6ab96346708975430839d8f34682fdf1`

The preceding checkpoint replayed from Git alone on both incremental paths with three and five checks, then on both direct patches with 27 and 42 checks. Those include the expected reading problem. Evidence here is scripted human controls, Node 24.22.3 offline gameplay copies, memory-only counts, simulated space, inert recipients and some manual queue drains. It cannot establish screen fit, elapsed reading, actual transmission or comprehension.
