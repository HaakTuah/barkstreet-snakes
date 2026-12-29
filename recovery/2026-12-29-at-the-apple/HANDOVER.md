# Barkstreet Snakes · 29 December 2026 · The first dash

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Race to the apple

[First dash from Go](teach_firstdash-output/check.mjs.txt) · [all four seats and turns](teach_firstdash-output/challenge.md). Normal seed 7 opening. No prior lessons, Chatter on, ordinary human controls. On move 55 Green and Orange are four cells from (15,16). Follow the reminder. A fresh press ahead wins Green the apple on 58. Orange hits Green's body on 59 and loses one. Without the press the two heads collide over the uneaten apple on 59. Green loses two and is stunned at three. The fixed keyboard and touch cases passed on both the [hunger tree](../2026-12-29-before-the-crawl/teach_hungrytail-output/whole.patch) and the combined dash proposal below. The example exercises the existing banner.

## Jump and dash together

Start all whole patches here on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Each also has a separate incremental route. Both forms gave the stated trees. The three changes in this folder each passed the existing shape check with 2,344 functions and 328 imports.

1. [Jump whole](teach_pressjoin-output/whole.patch) or [increment](teach_pressjoin-output/fix.patch) from `4167871e10225168b149d55429a89a8a630f9434` → `1dbb881aa60eebecaf28e7512ed6162a0d35d7cc`. [Pressed turn](teach_pressjoin-output/check.mjs.txt) · [report](teach_pressjoin-output/report.md). The new check failed on the parent and passed here. Zero or one press gives a crash at (13,9) on tick 44. Two sail over the other head and land at (14,9) with four. Down before or after takeoff takes the learner to (14,10) after landing. The independent jump review now passes --fixed for both errors. The dash failure still reproduces.
2. [Jump and dash whole](teach_pressjoin2-output/whole.patch) or [increment](teach_pressjoin2-output/fix.patch) from 1dbb881a → `545ad40c0f2aa2996f1432ec2c2709c4d0996996`. [Move after landing](teach_pressjoin2-output/check.mjs.txt) · [report](teach_pressjoin2-output/report.md). The new check failed on the jump parent. On this trial a guest turning Down on the way to a leaf at (10,9) sees the two charges and the warning first. With the leaf at (10,10) instead, the settled direction earns a usable control. The dash takes the apple at (10,12), reaches (10,13) and leaves one charge. Coasting keeps two and misses that bite. Thirteen further focused checks ran as expected including both independent guest checks with --fixed and the observation of a **remaining placement defect**.

## Where the hungry snake speaks

[Placement increment](teach_clearturn-output/fix.patch) on the [separate turn tree](../2026-12-29-turns-in-flight/HANDOVER.md) `5462daeb2bb43ac569ad94d38db934c955e13aca` → `9e2b105798d911fcb0eef6cd61d53a0000916737`. [Turn or change your mind](teach_clearturn-output/check.mjs.txt) · [account](teach_clearturn-output/report.md).

This change uses the directions heard on the guest screen at the time of placement, including a press during an existing line. At (15,12) turn Up toward food at (15,10). The apple stays clear even after blocked placement. At (4,12) change Up to Down. The line can use the abandoned path immediately while keeping (4,14) clear. The new check failed before the increment and passed after. The [independent check](../2026-12-29-turns-in-flight/teach_nextsquare-output/check.mjs.txt) now passes with --fixed. Earlier turn, opening jump and support checks passed. The older bite script stops on a missing Records fixture on both this parent and this result. Keep that setup failure.

**Earlier small proposal also affected.** Restored from local Git alone, the [first warning](../2026-12-29-saving-turn/HANDOVER.md) at `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed` reproduced the same guest obstruction. The independent check failed with --fixed. The earlier twelve checks on that tree do not cover it. Keep the original files and their hold. This is a temporary obstruction. Both players in the example still ate on the saving move. Check a separate small correction before taking that route.

### Restore and limits

The three previous control trials restored from repository objects alone with four, three and four checks respectively including observations of unresolved errors. Apply increments only to the bases named above with `git apply --index`, compare `git write-tree` and restore .mjs.txt scripts as .mjs outside the checkout. Run from the named tree with Node 24.22.3. Fixed human actions, in-memory copies, actual listeners and inert recipients only. Neither actual display nor delivery was measured. The receiving board alone cannot infer a local turn it never heard. Unmatched presses can outlast a bounded wait.

All stored patches apply directly. For original SHA-256 comparison only, restore one ASCII space at the listed empty context rows.

- Jump increment 43 — `eb8be171b5bfe5e8edeaf126dec46c0120d7ef463c0df6a1a3ce024d22877cff`
- Dash increment 15 — `9a6c8c000549d119345221b61655471812364d2fcec3878fdeaebe9bf978d530`
- Placement increment 6,28 — `207332c5bdd984ae12265ef34db8f53db613dee2b3c0cf96197b224975539c88`
- Both whole patches 8,16,37,57,62,85,363,411,422,424,463,514,536,557,559,575,602,639,706 plus the row given for each
- Jump whole also 1099 — `d1acfa464ddc05fae8adaf05420fabfe2a1e4d698cc2897fbf9f935c53b01bf0`
- Dash whole also 1101 — `1b1846adc509abeeb707ae7dbd34d0aeda4ad70a3e19ef2e42897888cb382885`
