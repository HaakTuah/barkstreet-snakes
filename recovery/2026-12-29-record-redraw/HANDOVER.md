# Barkstreet Snakes · 29 December 2026 · Record badge regression and adversarial cases

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Regression for a badge after clearing the Hall

The [earned-result proposal](../2026-12-29-earned-result/HANDOVER.md) takes the badge number from the round that earned it. On clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` the same round instead shows zero after the book is cleared. Clearing the book must still remove the saved best, personal rows, statistics and name offer. The proposal keeps the historic award for that round alone. Confirm this reading of the design before adoption.

Use [revision B](badge_guard2-output/report.md) if revisiting the test. It exercises scores 16, 17 and then 18 or 19 on a reused badge. After the pause, reset and quiet redraw, three rival rows return for the final card. The player has no saved personal record. A quiet card draw makes no announcement of its own. A real wake can still have a separate status message. Fixed inputs supply the awards and deaths, so these assertions test their presentation, persistence and effects. They leave actual controller and live speech behavior open.

## What the challenges found

The [first review](badge_review-output/challenge.md) exposed four changes that pass [A](badge_guard-output/report.md). They reuse stale badge text, repair only an empty book, drop the death announcement or hide the initial name prompt. The [second review](badge_review2-output/challenge.md) caught all four with B. Both proposals are retained separately. The second checker also rejected a false award on a quiet redraw of the first positive score after clearing. That deliberately wrong repair passed the 26 standard assertions. The actual flat correction passed the extra probe. One reviewer attempt hit a 500 ms VM limit. Its full rerun used 5 s.

## Restore and verify

The two patch files are alternatives. In a separate copy restore one space before the newline on the indicated one-based blank context line in each test.patch. Verify the original SHA-256. Keep all check.mjs files outside the source checkout in the matching sibling folders, removing .txt. Use Node 24.22.3 and invented storage only.

| Alternative | Context line | Restored test patch SHA-256 |
| --- | ---: | --- |
| [A](badge_guard-output/test.patch) | 58 | `aabde848c80c312cae8ca04429a5bc8714b0abb428ea234bede0f7aea4b0bf3d` |
| [B](badge_guard2-output/test.patch) | 74 | `a0adb13de747e9bbac25d8772a9668ec6584880484111857c823ca5f8581ac34` |

| Tree from main | Test alone | With the [flat correction](../2026-12-29-earned-result/best_replay2-output/fix.patch) |
| --- | --- | --- |
| A | `4b3d1a2035d3902a9688a4e15ac3116ca419d1c0` | `6e8632f08cf7d9cbbd9d5e5008274d7c5b33de64` |
| B | `2d23f91456a27e15e0add06edcbf6249df6ae77d` | `e1ad886cfb462fb5c7955ff0bc74b6becd360654` |

On main run `node ../badge_guard2-output/check.mjs` with and without `--candidate`. The latter option reads the sibling best_replay2-output/fix.patch. Run the independent `node ../badge_review2-output/check.mjs` from clean main. Drop 2 for the first pair. Each original insertion exited 1 on the wake badge, expecting best 18 and receiving best 0. The candidate passed 22 and 26 assertions respectively. The same probes on the two corrected physical trees without the option matched their candidate output exactly.

On the two B trees run `node --permission --allow-fs-read=. tools/records-test.js`. The test alone stopped at the same wake assertion. After the correction 75 checks passed, output SHA-256 `40923099e319426c7ad7408aafa4923b53dee4241a9456e41a0aff8d0cec6522`. The nonwriting structure check passed on the corrected B tree with 2,188 functions and 329 imports. No gate, baseline or selector changed.
