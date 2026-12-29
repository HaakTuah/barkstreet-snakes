# Barkstreet Snakes · 29 December 2026 · Six seconds from the pickup

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A warning without a dangerous command

The [control correction](teach_seccue-output/report.md) keeps the age of an unseen control from the actual pickup. At 5,999 and 6,000 ms first display is allowed. At 6,001 it is too late. A timely control keeps its reading hold. Two notices, a turn, a new queue entry, hunger and another power do not reset the allowance. A fresh pickup of that power can give a missed control another chance, even at the charge cap. This addresses the [two repeated late banners](../2026-12-29-missed-turns/teach_cuetrial2-output/challenge.md).

- Fixed human actions still blew up on the lethal swipe or E by a hole, the rim or a wrapped hole. The turn survived. The control stays off near the danger. The warning alone does not spend the command. I repeated the test of a later clear turn teaching one usable dash.
- The two pickup orders gave a warning before the choice. After the turn, the first swipe at a hole three cells away killed the snake and the one at four survived on these boards. Neither one had a command. This deliberately conservative rule does not predict opponents or guarantee a safe route. A busy banner with speech blocked can still prevent the first warning. Speech and a banner can repeat the same caution.

## Reproduce from local Git

Use a separate working copy of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and git apply --index in this order. Compare git write-tree after each addition. Do not add the two-round hunger change or the separate stamina tests on this path.

1. [First warning](../2026-12-29-saving-turn/teach_bite-output/first.patch) gives `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed`.
2. [Returning edges](../2026-12-29-gold-rescue/teach_mealwrap2-output/fix.patch) gives `abbf9c4d25524a81d0bad8e74a734ad2281067db`.
3. [Settled controls](../2026-12-29-turn-and-refill/teach_presscue2-output/fix.patch) gives `b7b5c84ce55ba70d466de153febf4c19b44b8bd7`.
4. [Deadline and clearance](teach_seccue-output/fix.patch) gives `c6d8778f91763936396e4bef8c61360438a2efff`. For exact original patch bytes restore a single space on both empty context rows, lines 25 and 53. Original SHA-256 `8c8ca45a9457e0b8a0032b5e3b3539b8d2309f149e0eded759014bc1c4c7d4de`.

Copy [the check](teach_seccue-output/check.mjs.txt) outside the checkout as check.mjs and run from the checkout using Node 24.22.3. It fails on step 3 by showing the old command too late. Step 4 passes. I also repeated the saving turn, steering, food, hint and speech checks and the structure gate passed at 2,255 functions. Two previous checks do not pass unchanged. mealwrap2 line 158 assumes both controls are offered next to a hole. presscue2 line 197 reaches an unprovided islandNear predicate on the changed path. Keep these limits visible. The five-suite record in the previous folder belongs to step 3 only. No live input, measured display or human response.
