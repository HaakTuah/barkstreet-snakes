# Barkstreet Snakes · 29 December 2026 · Bark layer

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #843

The [candidate](bark_layers-output/candidate.diff) groups the grain and moss work inside the original buildBark declaration. The layer context and random stream are shared. The outer body now shows the order of the painting. Two local functions and their calls are added on each build. The number of decisions is unchanged. The 23 outer branches redistribute to 3, 8 and 12. The enclosing span still counts 138 lines against a 60-line mark and the old baseline still allows 23 outer branches. Keep those limits visible.

The [first proof](bark_layers-output/evidence.md) recorded 259,097 events across five synthetic builds per version, including 132,934 random draws. Three deliberate changes were detected. The [second proof](bark_reader-output/challenge.md) exercised the complete script in isolation, including the actual layer sizing and seed handling. It matched 24,433 operations after scaling per build. Rounding the synthetic scale of 0.67 gave a layer 515 pixels across. There is no pixel or speed evidence here.

## Recheck

Use a separate clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and Node 24.22.3. Copy the two evidence folders beside the checkout. Remove only the final .txt from [compare](bark_layers-output/compare.mjs.txt) and [layer](bark_reader-output/layer.mjs.txt) in the copies and inspect before use. The patch applies as saved. To recover the original diff, restore the space on blank context line 232 and verify SHA-256 `51b5319f6347ea8eca263181697b30637224866eb39c20336bb8de7f0b3b423f`.

```sh
set -eo pipefail
git show HEAD:render/core.js > ../bark_layers-output/before.js
git apply --index ../bark_layers-output/candidate.diff
git diff --cached --check
git write-tree
node ../bark_layers-output/compare.mjs ../bark_layers-output/before.js render/core.js
node ../bark_reader-output/layer.mjs ../bark_layers-output/before.js render/core.js
```

The standalone tree was `dc38423bb3dcb3c83a11f25fa03f3f3bf3b857f8`. Adding the same diff to the [wider beetle proposal](../2026-12-29-sprites/HANDOVER.md) at `f92d2c5edc51e38f8dd4b415535d58c7661c341e` gave `1ea729d72ff1757dab987421bead3b3be99d9acf`. Both layer checks and the 611-event dispatch check matched on the wider tree. Crossings and markup passed. The unchanged structure check read 2,206 functions and 328 imports with 18 unresolved imports. Its two obsolete entries still concern updateHud and drawBeetle. Preserve the earlier selector, performance, load and tracking concerns. No suite or browser result transfers to this new tree.

## Recovery

Parent `006e3bec5dad1316cfdcf0eb22ed0a6f8150d1f7`, tree `15c6689cfc24fc1198c612c26330e6f4191fa931`. Verify its [manifest](../2026-12-29-records/SHA256SUMS) against SHA-256 `1ae0c86b1b80ea4bd79542da81199c3689c35733538ae6508ac6f7b47b18ef46`. Check all 3,001 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
