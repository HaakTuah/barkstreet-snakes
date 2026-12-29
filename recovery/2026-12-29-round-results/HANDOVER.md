# Barkstreet Snakes · 29 December 2026 · Round results

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

See the [prior handover](../2026-12-29-design-pointers/HANDOVER.md) and [index](../2026-12-29-design-pointers/INDEX.md) for the earlier saves.

## Keep the scoring finding separate

On pinned main, two opponents are still alive when the player and a rival go out together at 62 seconds. Both get third place. The player ate five. With no previous scores, the player’s saved row initially ranks first and the death card projects third. A normal finish later saves the rivals.

| Food eaten by the eliminated rival | Projected Hall rank | Actual rank after finish |
| ---: | ---: | ---: |
| 4 | 3 | 3 |
| 5 | 3 | 3 |
| 6 | 3 | 4 |

The [independent comparison](roundcard_reader-output/challenge.md) reproduced this on main and with the proposed cleanup. The early estimate counts the survivors and overlooks the pending rival who wins the food tiebreaker. With seven old wins, a projected tenth place can fall outside the list. Leaving early abandons the pending rival records. Preserve the immediate player save.

A second title ordinarily suppresses another name offer. With the input active and a new best, the draft survived a rank update. Without a new best, moving from third to fourth hid the row in the stand-in. This tests a visibility flag only. No browser focus, persistence or loss of input was demonstrated. A correction needs its own proof. Keep design 43, the single name offer and online behavior.

## #843

The [result text proposal](round_card-output/report.md) separates the placement message from routing the final card. It changes only endRound in game/round.js. There is a local helper and one returned pair per ending. The combined branch count is unchanged. The proposal removes a repeated formatting suffix. It preserves the synthetic exception for a winning player without a reward. No reachability claim.

### Restore

Use a disposable checkout of clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`. Use LF and local Node 24.22.3. Verify the manifest. Review the files before running anything. Copy both output directories beside the checkout. Remove the final .txt from [probe.mjs](round_card-output/probe.mjs.txt) and [challenge.mjs](roundcard_reader-output/challenge.mjs.txt) in those copies only.

**Restore the patch first.** Add one ASCII space to the sole empty context line, line 36 of the copied [round_card.patch](round_card-output/round_card.patch). Its size must be 2,116 bytes and its SHA-256 must be `6e9831e621ea64e53bb49fa3d992880bbbc6668e7eef871505a573789afcf2c7`. The independent reader checks this exact input and reconstructs the change in memory. Start with the unmodified file.

```sh
git apply --check --index ../round_card-output/round_card.patch
node ../roundcard_reader-output/challenge.mjs
git apply --index ../round_card-output/round_card.patch
git diff --cached --check
git write-tree
git show HEAD:game/round.js | node ../round_card-output/probe.mjs game/round.js
```

Expect `deeefff4d797cd3798fda3c2ab4fe4b2b2d5acb9`. The independent reading passed 64 summary comparisons, 24 offline cases per version and 16 sensitivity checks. The original comparison passed 60 cases and caught 16 deliberate changes. The structure check read 2,189 functions and 328 imports, with 18 unresolved and one obsolete endRound entry. The saved patch restored the same tree, including the whitespace repair above.

### Assembly remains blocked

With the [host and controller adaptation](../2026-12-29-seats/HANDOVER.md) at `ad1bb92cba63812ea6c4071532387122a4a80044`, the restored patch alone yields `4fc059f55ae2f694a4082ab322baf60df8a4a221`. Both the original and proposed endRound declarations match their standalone versions byte for byte. No claim of equivalent surrounding behavior.

**The structure check exits 1 on that assembly.** The earlier changes touch the baseline. Four entries are obsolete there, fromFriend, updateHud, endRound and shiftAlone. No baseline was edited here. The main-only probes must stay on their recorded input. No approval, browser, gameplay or full-suite result.

## Recovery

Parent `12693f9c833ee95dbe188925461c9f3d71482d87`, tree `2a1f8580ae743a3aeca328710e510a89bbb833fd`. Verify its [manifest](../2026-12-29-design-pointers/SHA256SUMS) against SHA-256 `f11e8a4f0c40a18bdd067b839d96d3c3c5891a794fa50e25459e159f52a7757b`. Check all 3,163 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
