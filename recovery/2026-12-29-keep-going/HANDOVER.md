# Barkstreet Snakes · 29 December 2026 · Keep going

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Keep going

**Separate from the two meal proposals.** From main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` apply [keepgoing whole](teach_keepgoing-output/whole.patch). Alternatively use [startwords](../2026-12-29-the-first-touch/teach_startwords-output/fix.patch), compare `588d5b61cb23d9440ffadaeb6b153a00e972dfcd` then apply [this increment](teach_keepgoing-output/fix.patch). Use `git apply --index` and `git write-tree`. Both yield `0a542b90b0bc911aebca4855c0290bd99cacb6e1`. The increment changes game/round.js alone. The whole also includes the start change in game/lessons.js.

On the opening of a lean season with touch help hidden, choose Play and Go, swipe ahead twice with one move each. Green dashes then gets refused. The active controls lesson has season news, the season rule, stamina and that refusal waiting behind it. Pausing and waking on the previous proposal dropped the refusal. Cancelling a restart or pausing again during Ready lost the list. Saving the same queue through interruptions now restores the original order and ages. Keeping going writes “Awake.” then announces the first eligible line. Actually restarting clears the old list. [Report](teach_keepgoing-output/report.md) · [Nine routes](teach_keepgoing-output/check.mjs.txt).

The [earlier challenge](../2026-12-29-the-first-touch/teach_startread-output/check.mjs.txt) passed with `--fixed`, including the two interruptions. The [40 starts](../2026-12-29-the-first-touch/teach_startwords-output/check.mjs.txt) still passed. The new check failed on the immediate parent and passed here.

### Hold the combined tree

A [separate review](teach_napread-output/challenge.md) found two stale prompts. Both are newly replayed after cancelling a restart. Both already recurred on ordinary wake. The standalone first Go correction remains separate.

* Seed 12, Down 8, Left 15, Up 22, Right 29, Up 34 and Left 37. On 38 hunger is current. On 39 Green eats at (7,0). R then Down, or R then tap Keep going, now puts a hunger warning ahead of the meal lesson. The warning is no longer true.
* Seed 552 with help visible. Green has the dash prompt at (10,7) on 67. Left on 68 dashes. Left again on 69 is refused. The same continuation says that the dash is ready before explaining stamina or the refusal. The prompt was correct on 67. Keep those earlier cases as controls.

The [independent replay](teach_napread-output/check.mjs.txt) uses `--main` on main and `--parent` on startwords. The default on keepgoing reproduced both stale messages. Four full queues retained their lessons and turns without repeating the taught refusal. `--fixed` failed on the first stale hunger warning. The structure check passed with 2,189 functions and 328 imports. Use Node 24.22.3 with each .mjs.txt restored as .mjs under its own sibling name. The two scripts here are self-contained. These results use four scripted human seats, actual input listeners, inert recipients, manual callbacks and memory only. They say nothing about speech delivery or actual elapsed time.

The [previous smaller proposal](../2026-12-29-the-sliding-lesson/HANDOVER.md) also passed the five offline suites. Chatter 7,090, rules 690, records 49, service worker 79 and 101,837 guest checks over 5,360 ticks. The expired refusal on 154 still blocks the first jump explanation.

### Original bytes

Both patches apply as stored. Only to match the builder bytes, restore one ASCII space on each named blank line, counting from 1. Increment line 51 gives SHA-256 `fadaebe856b2cdeb39a8a02fed91a7afc5c56ba2ca3a71109483fdb6165fa4de`. Whole lines 28, 67 and 95 give `407188d965b2ab728c1bbd98952260109899592dd7858ddb09c651fe0eedfad2`.
