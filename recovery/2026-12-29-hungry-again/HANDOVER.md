# Barkstreet Snakes · 29 December 2026 · Hungry again

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Two hunger alarms

**Separate opening and pause proposal.** Apply [turnback whole](teach_turnback-output/whole.patch) by itself to main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, or [readyagain whole](../2026-12-29-after-the-dash/teach_readyagain-output/whole.patch) for `4ddbe6a94e2ce3ae1ac9d7021d384ec523382766` followed by [this increment](teach_turnback-output/fix.patch). Apply with `git apply --index` as stored. Both reached `ca5e59bd07dec294f23df76925afaac042671c52` by `git write-tree`. The two files together are game/lessons.js and game/round.js. The increment changes only the first.

On seed 9 Green gets hungry on 37. A mushroom at (19,14) brings Green down to three on 41. An apple on 53 still leaves the snake at three and hungry. On 54 growth clears hunger. On 60 it returns. A guest has the corresponding turns on 37, 38, 50, 51 and 57. See the [two steering sequences](teach_turnback-output/report.md).

* The alarm sounds twice on both versions. On the earlier one the first advice can stay mild through shrinking, then take the second warning's place even though the player ate and grew. On the new one the words change once on shrinking. If the line was still waiting, its age stays the same. A visible line begins a new reading only when its message changes. Growth frees both old waiting places, including “Down to 3”. The second alarm gets its own place and words.
* [36 runs](teach_turnback-output/check.mjs.txt) passed on readyagain with `--before` and here without it. The stricter comparison on readyagain failed on the ordinary line after shrinking. The [16 returns and four paired starts](../2026-12-29-after-the-dash/teach_napturn-output/check.mjs.txt) pass with `--fixed`. On seed 552 a return at 68 now gets wet and fresh ordinary advice without the old warning at three. The five earlier opening and pause checks also passed, including [the 40 starts](../2026-12-29-the-first-touch/teach_startwords-output/check.mjs.txt).
* **Hold.** “Eat now” is still wrong for a full cheek. A snake can pass over an apple while holding a mushroom. The builder proved a continuing warning on shrinking and clearance on growth. Growth that leaves the warning active needs separate evidence. The countdown and two instruction sentences still share one status write.
* Structure passed with 2,192 functions and 328 imports. All five offline suites passed on Node 24.22.3. Chatter 7,090, rules 690, records 49, service worker 79 and 101,837 guest checks in 5,360 ticks.

### A lost chance to teach the slide

**Hold the separate smaller meal proposal [goldroom](../2026-12-29-a-shield-in-time/HANDOVER.md).** Its first landing deadline is too narrow. On seed 7 leave out the earlier jump and dash requests listed in the [independent review](teach_roomread-output/challenge.md). After the original slide swallow the dry mushroom on 159. Go up on 160 and left on 166. The next one lands on 170. Slide on 172. Down 173, left 176, up 180 and right 183 bring a dry swallow on 186. Down 192 leads to another landing at (16,18) on 197. One cell away on 198, the player has a wet mushroom ahead and no competing advice. The only lesson about it has waited about 5,168 game milliseconds. Goldroom skips it. Both keyboard seats then slide on 199.

The [40 paths](teach_roomread-output/check.mjs.txt) use the same oldread, wetread, nextmeal and redline inputs as goldroom. They passed as observations on goldroom and with `--before` on oldslot. Requiring a useful second window with `--fixed` failed with zero readings instead of one. Keep the original deadline for an isolated landing, the original queue age, the placed reading and the first shield paths. A rival taking the mushroom on 157 still allows the lesson on 158. This remains a judgment call.

### Replay details

Restore .mjs.txt as .mjs in the named sibling directories. Only for turnback's original bytes restore one ASCII space on each named empty line. The increment needs lines 15 and 55 for SHA-256 `b9ded2522a5890d346cd1b17cf3dba11418b4adc07c2ab6b8577a65036fae4d5`. The whole patch needs lines 28, 42, 157 and 185 for `2c53ced3729c3609763f862d72730dc364be46668313433ac47c9b1106463856`.

Both goldroom routes replayed from local Git. Scripted keyboard and touch actions, offline copies, synthetic space, manually advanced callbacks where marked, memory records and inert recipients. No real speech, reading time, display or transport claim.
