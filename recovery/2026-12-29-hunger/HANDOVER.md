# Barkstreet Snakes · 29 December 2026 · Hunger warnings

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## What a meal can change

On main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, a warning can be queued at length three, then appear after the player has eaten. Eating while a warning shows can leave it visible. Hunger can also return while the old warning is still waiting. The text must still apply and the old warning must stay retired.

Use the [revised proposal](hunger2-output/README.md) for further work. It associates each warning with a separate object in the existing field, clears it on observed recovery before higher priority returns, and checks the current player, life, hunger and wording. The [first attempt](hunger-output/README.md) is superseded. The [first independent reader](notice_reader-output/notes.md) found that it could deliver two warnings for one return of hunger. In a scripted lean season test, the revision skipped the stale message and wrote only the fresh one at 3,740 ms. Both legitimate cue requests remained.

The [second reader](episodes_reader-output/review.md) checked both forms including a simulated guest and an off-board banner. **Delivery is still conditional.** If three obsolete lessons occupy the queue, a fresh hunger warning can be dropped and all three old lessons later skipped. The current candidate leaves the three-slot rule, waiting time and ordering alone. A recovery that is never observed cannot separate episodes. These checks show banner state, sound requests and writes to an announcement region. They do not measure prevalence, real play, speech, rendering or network delivery.

## Evidence on main

| Local check | Base | Revised main proposal |
| --- | --- | --- |
| [Independent routes](hunger-output/independent.mjs.txt) | Four failures, one passing control | All five passed with matching final random states |
| [Warning episodes](hunger2-output/episodes.mjs.txt) | Seven failures, two passing controls | All nine passed |
| [Return of hunger](notice_reader-output/repro.cjs.txt) | Two banners in one new episode | Only the fresh banner |
| Lesson keys matched to Field guide rows | 54 | 54 |

Applying only [this patch](hunger2-output/hunger.patch) yields tree `1aae7809d2beb3c6c0c3611b3c4b9149ad341175`. On Node 24.22.3 the rules suite passed 690 checks. Online, records, service worker, markup, crossings and the unchanged structural check also passed. The latter retained 3,079 listed entries with 18 unresolved imports noted. The lesson module was called directly with the page script list. Full scope and browser checks remain open.

## With the pending extractions

Start separately from the [step 16 placement tree](../2026-12-29-placement/HANDOVER.md), `be6fbc95ab053e0eecc34080ae73540c7a83a5b3`. The [after-05 alternative](hunger2-output/hunger-after-05.patch) uses the extracted round record. Never stack it with the main patch. A [separate suggestion](placement/placement.md) limits the lifetime of the new test variable using [two braces](placement/15-turn-credit-scope.patch) in the uninstalled timing example. It keeps all existing bytes, selectors and assertions in order.

| Difference from the step 16 placement tree | Whole resulting tree | Structural failures against main |
| --- | --- | --- |
| After-05 warning only | `b94f8ba7df60816b0b6e29260b6bc953878dbe2d` | turnCredit, shiftAlone |
| Test scope only | `7ea68007fed9a1a8873a14fb55e43dc49e085b1c` | shiftAlone |
| Both | `c330d2a7c3122c27a7e0934987eafcf43a324b19` | shiftAlone |

The remaining entry records a variable already moved into a block in step 12. Keep the check binding. No baseline change in either proposal. Neither test registration nor delivery follows from this comparison.

## Reproduce

Check the hashes first. Inspect the texts before using them. For each working copy, use an empty directory outside the game and set `folder` to this verified evidence folder by absolute path. Use a clean main checkout named `notice-base` alongside the evidence copies. Git can apply the stored patches directly. For the independent reader's exact source digest, restore the single omitted blank-line context marker in each hunger patch. In Bash from the parent directory run

```sh
cp -R "$folder"/{hunger-output,hunger2-output,episodes_reader-output,notice_reader-output} .
for source in *-output/*.txt; do cp "$source" "${source%.txt}"; done
for patch in hunger{,2}-output/*.patch; do sed 's/^$/ /' "$folder/$patch" > "$patch"; done
cd notice-base
git apply --check ../hunger2-output/hunger.patch
git apply --index ../hunger2-output/hunger.patch
git diff --cached --check
git write-tree
node ../hunger-output/independent.mjs
node ../hunger2-output/episodes.mjs
node ../notice_reader-output/repro.cjs < game/lessons.js
```

For the [second comparison](episodes_reader-output/episodes.mjs.txt), also reconstruct the step 16 placement tree in a sibling checkout named `banner-composition`. Verify that tree with `git write-tree` before continuing. From `notice-base` run `node ../episodes_reader-output/episodes.mjs`. It reads Git objects from the two checkouts and verifies both patch digests. Both versions produced the same capacity limitation after restoration.

## Recovery

Parent `24d4fad2dce55f8826b32348fa3b02df479755ed`, tree `b95def85c38796ebad8708273b7515623046e942`. Verify its [manifest](../2026-12-29-placement/SHA256SUMS) against SHA-256 `790dab1c47ac35270995fc86d3ced4d6e5a95b28863f73262d8736b8d9c1792d`. Check all 2,908 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
