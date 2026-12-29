# Barkstreet Snakes · 29 December 2026 · After the dash

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Waking after the apple

**Standalone opening and pause proposal.** From pinned main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` use [readyagain whole](teach_readyagain-output/whole.patch). Or use [keepgoing whole](../2026-12-29-keep-going/teach_keepgoing-output/whole.patch) for `0a542b90b0bc911aebca4855c0290bd99cacb6e1` then [this increment](teach_readyagain-output/fix.patch). Apply as stored with `git apply --index` and compare `git write-tree`. Both yielded `4ddbe6a94e2ce3ae1ac9d7021d384ec523382766`. The increment changes game/lessons.js. The combined proposal also changes game/round.js. Keep it separate from both meals and the older guide.

Hunger is current until Green eats at (7,0) on 39. A regular wake and cancelling a restart now announce banked stamina first after the meal. Before eating, hunger still returns. At (10,7) the dash really is ready on 67. Dash on 68, try again on 69. The first stamina lesson and refusal still return. The prompt claiming a dash is ready does not. [Earlier objections and turns](../2026-12-29-keep-going/teach_napread-output/challenge.md).

### Two distinctions

* On seed 12 dash on 4 to get to the apple on 38. Let the queue advance on 37 and hunger still shows. Advance on 38 and it skips. This works without pausing.
* On seed 552 make the dash on 4. Stamina takes the line. On the earlier proposal the game could try to teach the key again once the same snake recharged. Successful use now counts even if another lesson gets that move. In paired play each of two players keeps a separate record. [Builder report](teach_readyagain-output/report.md) · [Checks](teach_readyagain-output/check.mjs.txt).

The new check failed on the parent and passed here. The [independent pause check](../2026-12-29-keep-going/teach_napread-output/check.mjs.txt) and [opening review](../2026-12-29-the-first-touch/teach_startread-output/check.mjs.txt) passed with `--fixed`. The nine interruptions and 40 starts still passed. Structure passed with 2,190 functions and 328 imports. The separate question about counting the countdown and two instructions as a single status remains.

### A second episode still breaks the warning

**Hold this combined change.** On seed 552 take the mushroom on 22, drop to three, get hungry on 25, spit and eat at (23,11) on 31. Green grows to four on 32. Pause or cancel a restart on 36. At the next manual advance on 67 the earlier hunger line rightly skips. Advance instead on 68 and hunger has returned. The old “Starving at 3” line suddenly qualifies again. In a full queue it also costs the new ordinary warning its place. With an extra refusal the stale line can come first even when the current warning was admitted.

The [independent reviewer](teach_napturn-output/challenge.md) distinguished this from the dash correction. A guest’s first dash during a hunger warning and a host’s first dash during a guest refusal both count for the correct player. The [16 returns and four paired openings](teach_napturn-output/check.mjs.txt) reproduced on keepgoing with `--parent` and here with no flags. The `--fixed` assertion failed at four. The earlier instructions to eat with a full cheek remain a separate concern. Keep the new hungry episode eligible, without letting the stale one take its place.

All five offline suites passed. Chatter 7,090, rules 690, records 49, service worker 79 and 101,837 guest checks over 5,360 ticks. The preceding timing cases replayed from Git on both the smaller and larger proposals, including the failures as observations. The builder reported three numbered filename patterns during setup. They returned only the three intended design names. Subsequent briefs use their full paths.

### Reproduction

From the checkout run checks with Node 24.22.3 in named sibling folders with the .txt suffix removed. Use scripted humans, actual input listeners, manual callbacks, offline board copies, synthetic space and inert recipients only. No actual speech, time, layout or transport result.

Only for the original patch bytes, put one ASCII space back on each listed empty line, counting from 1. Increment line 16 gives SHA-256 `79e27cb644a83f1d1cf137e2fd2a755b44ffb1821014ea19705a09c1542b5030`. Whole lines 28, 41, 121 and 149 give `a14057fe6c8d40beec8267f477759774e26b01cb37fd27c45106cc795f449d6d`.
