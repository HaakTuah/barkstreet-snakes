# Barkstreet Snakes · 29 December 2026 · Chatter and card controls

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #843 · Which changes to keep separate

A player can be editing a name when the final card arrives. Preserve the one celebration, the one name offer, an active draft and the correct next keyboard target. Hidden fields deserve special attention. A separate phone concern is whether chatter still offers a focus target when no line can be seen.

**Chatter.** The [proposal](chatter_fit-output/fit.patch) separates the fold control, line fitting and padding in game/screen.js. It still reads live style twice, resets clipping before measuring and publishes the chosen fit before fading. The [writer](chatter_fit-output/report.md) matched 20 synthetic cases. The [reader](fit_review-output/challenge.md) matched 90 events over five cases per side including a nested fit. Both versions can leave role, tabindex and expanded state on a phone section when its children are hidden for lack of room. The cleanup leaves that inherited risk alone. A fix needs separate tests, including the final visibility after help gives up room. No proof of visible focus or how much text fits a particular device.

**Cards.** Keep the [main-only alternative](card_presentation-output/card.patch) out of the earlier #916 split. It duplicates reward work. The [writer](card_presentation-output/report.md) matched 42 displays with 4,082 events on each side. The [reader](presentation_review-output/challenge.md) matched seven more displays and 63 calls per side. Both versions can hide the name row when an active editor loses rank eligibility. The synthetic field retained its value. No real typing, focus, blur, persistence or screen-reader behavior was observed.

**Existing #916 work.** Prefer the [staged comparison](card_bridge-output/report.md) for the earlier controller assembly. It covered 16 solo invocations including a callback that shows another card. With a stable panel, all snapshots matched. The split looked up the panel 16 times versus 61. Removing exactly 45 repeated groups of three lookup events leaves the same 1,828 events. Both requested focus 13 times. A deliberate panel replacement in the announcement callback changed the result. Main focused the replacement while the split retained the original. The installed say function in game/toasts.js updates announcer text on both inputs. No actual panel replacement during that call was established. Keep the loading and binding differences open.

## Recheck in isolation

Verify the manifest and inspect each file. Copy the five output directories beside a separate clean source checkout on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`. Remove only the final .txt on working scripts. Use Bash with `set -euo pipefail`, Node 24.22.3 and LF. Check and apply each selected patch using `git apply --check --index` then `git apply --index` on a fresh input. Verify staged whitespace, touched path and `git write-tree`.

| Comparison | On exact main | After applying only the named option |
| --- | --- | --- |
| Chatter | Run the [independent script](fit_review-output/check.mjs.txt) with no stdin. It reads the patch. | Tree `fedf54cc76338488f6a1a4909a95f6ab9d38206c`. Pipe `git show HEAD:game/screen.js` to `node ../chatter_fit-output/check.mjs`. Require 20 matches on changed source. |
| Card alternative | Feed the patched game/cards.js from a second checkout to [the independent script](presentation_review-output/check.mjs.txt) on original main. | Tree `138b47c7917c8b9ed92b99ed81a25f258d9cc5ff`. Pipe `git show HEAD:game/cards.js` to `node ../card_presentation-output/check.mjs`. Require the 42-card patch comparison. |
| #916 comparison | Use [the staged input](../2026-12-29-round-results/HANDOVER.md) at `4fc059f55ae2f694a4082ab322baf60df8a4a221` beside the clean checkout as card-assembly. | Use [the separate probe](card_bridge-output/check.mjs.txt) with the two exact streams in the staged comparison report. Preserve the panel replacement difference. No main-only patch. |

The installed structure check against unchanged main passed on the standalone proposals. Chatter read 2,191 functions and made the fitChatter entry obsolete. The card option read 2,190 functions. The outer showCard still spans 68 lines and remains listed. Both reported 328 imports, 18 unresolved. No baseline changes. The earlier controller assembly still has a failed structure check. Neither option establishes rendering, live input, timing or delivery readiness.

## Recheck of the saved Hall estimate

Two separate inputs reached the exact prior [rank and regression trees](../2026-12-29-rank-regression/HANDOVER.md) using the test patch with its restored space and the [estimated rank patch](../2026-12-29-offline-rank/HANDOVER.md). Run `node --permission --allow-fs-read=. tools/records-test.js` at each rank tree. All 54 assertions now passed on both. Apply the chatter option next, then pass the screen source **from the starting tree** to its writer’s script. All 20 fits matched on both. These exercises keep the backward-clock counterexample and the hidden-editor risk open.

| Starting tree | With both rank patches | Then with chatter |
| --- | --- | --- |
| [Gesture controls](../2026-12-29-gesture-controls/HANDOVER.md) at `3f776646581740cc30589ddcaf65b9b4440a452c` | `efc7ca87176cc8366646a836f9f6571b5ebc8d64` | `e050825a1da56841133c2cb893456cd01b9f5a55` |
| Round assembly at `4fc059f55ae2f694a4082ab322baf60df8a4a221` | `dcd1db166a87bd7eab0b005d22045ad7415fb203` | `2448d3f11659d4fbfee230c494abe69f9036bbaa` |

Adding the main-only card option on the first row gave `17ccf1c61596b097a46243f5236c110da8393f67` and the same 54 assertions. It did not apply on the second row at game/cards.js line 26. Do not force it. No change to any hosted branch under review.

## Recovery

See the [preceding strike card](../2026-12-29-strike-card/HANDOVER.md) and [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `d8b5f35cef114a0ddb2859cca63c2ec2b382d8df`, tree `d8339a30ec4be77504c4520a0cc81a9f53a1c4e7`. Verify its [manifest](../2026-12-29-strike-card/SHA256SUMS) against SHA-256 `2562a6c05e6014f8e1f2e62c02c26e1c0ed6fe85cec03c68a72beba97e0efdb1`. Check all 3,248 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
