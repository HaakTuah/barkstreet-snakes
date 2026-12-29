# Barkstreet Snakes · 29 December 2026 · Beads and leaves

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Two independent #843 proposals

**Beads.** The [initial split](bead_pair-output/bead_pair.md) creates a private drawing helper once. The [first reader](bead_reader-output/challenge.md) found that its factory initializer removes drawBead from the markup checker's direct function index. No current markup consumes its return value. Keep this variant out of delivery.

Prefer the [direct callback](bead_variant-output/bead_variant.md) for review. It preserves that index, makes at most one helper per call to the drawing callback and repeats two short disc sequences. It also uses an event-only helper to select marks. The [second reading](bead_reader-output/revision.md) checked callback identity, four exact span results, an exception after later segment reads and the declaration ranges. No measured speed or allocation claim.

**Leaves.** The [in-place split](leaf_split-output/leaves.md) decides once whether a launch is calm or gusty. It preserves the declaration, formula grouping and order of random draws. Reading the ordinary array's push method now happens later. A custom getter or replacement during sampling could distinguish the versions. The [independent reading](leaf_reader-output/challenge.md) explains this limit and caught a gap in the numerical coverage.

## Reproduce the local evidence

Use clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, Node 24.22.3 and LF. Keep the evidence outside the checkout. Restore .mjs files from .mjs.txt in sibling directories with the recorded names. Apply one patch at a time in separate clean disposable checkouts with `git apply --index`. Verify `git write-tree` before running comparisons.

| Patch on main | File | Resulting tree |
| --- | --- | --- |
| [First bead version](bead_pair-output/bead_pair.patch) | render/food.js | `6a44e384ce1ec1f30f5cf4991ec3d22279406628` |
| [Direct bead version](bead_variant-output/bead_variant.patch) | render/food.js | `30f59fcbad221457508f0e64bc526c36308e1388` |
| [Leaves](leaf_split-output/leaves.patch) | render/core.js | `302284a320734de563412d1bbf33353b3f2b9d97` |

- Use bead_pair.mjs with both bead versions. Each matched 173 generation cases and 208 command traces and detected seven deliberate changes. For the direct version also use bead_variant.mjs with the main source on standard input. Keep these checks together. The selector comparison by itself could accept two copies of the same source. Feed the patched food file to the independent challenge.mjs from a separate unchanged checkout.
- Use leaves.mjs in all three modes. Eight cases across 20 calls matched and ten deliberate changes were detected. Also run [the extra calm check](leaf_split-output/rounding.mjs.txt) in the three modes documented at its top. Both real expressions scheduled a second leaf, consuming 16 samples in total. Regrouping addition moved the deadline one floating-point step, leaving one leaf and eight samples at the same instant.
- Each standalone proposal passed JavaScript syntax, whitespace, the structure check and 690 rules checks plus the online, records and service worker suites. The two bead versions also passed the current unused, markup, crossings and lesson checks. No visual, performance or browser verification.

## Combined checks

Start with the wider [revised bird and host tree](../2026-12-29-bird/HANDOVER.md) `c3b7b190d667898c5837bf0db4b89ae30fcebf24`. Preserve the earlier proposed controller and display changes while keeping the late round assembly separate. The two bead paths below are alternatives.

| Applied in order on the bird and host tree | Expected result |
| --- | --- |
| Initial bead proposal alone | `dfb986c723c3a9c46f95487dd62b5667afda4215` |
| Direct bead proposal alone | `3789251df9331dd27999553350f0c4fd969cb147` |
| Direct bead proposal then leaves | `4d21e88df11a2c6e7d55cd60d81cfa72f770eca2` |

Use the bird and host tree's file on standard input where a probe needs the source before the change. The surrounding drawing code differs from main. The first and third rows passed 695 rules checks, online, records, service worker and structural checks. The middle row records a recovery step only. The last row has seven obsolete entries, fromFriend, updateHud, drawBird, drawLeaves, beadOf, drawBead and drawBeetle. The structural check read 2,215 functions and 328 imports with 18 unresolved. Keep the recorded baseline unchanged until authorised. No assurance of delivery readiness.

## Recovery

Parent `3c2d23517fbe5753ae02737dc261cb2e0585a0c0`, tree `b2bce707789058eedcbc0d7dde98dc61c93fb902`. Verify its [manifest](../2026-12-29-completed-history/SHA256SUMS) against SHA-256 `19b9af12bdfd726d72a21a337d6ee9454af8220b358f12649be619d408c9db44`. Check all 3,104 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
