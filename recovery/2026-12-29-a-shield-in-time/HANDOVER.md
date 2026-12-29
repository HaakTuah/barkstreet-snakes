# Barkstreet Snakes · 29 December 2026 · A shield in time

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · The first shield

**Smaller meal proposal.** On the seed 7 route press jump on 149, then go around Peach. Up on 156, left on 157, down on 158, right on 159. Green and Orange each swallow their own mushroom at (18,16) on the last move. Starting “Still wet” after the swallow tells the player the opposite of what just happened.

Use [goldroom whole](teach_goldroom-output/whole.patch) alone on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Or start with [oldslot whole](../2026-12-29-one-press-later/teach_oldslot-output/whole.patch) for `f1a264fb42e0fc2478cc4034416937444be31227` and add [this increment](teach_goldroom-output/fix.patch). With `git apply --index` as stored, both gave `c6f92baa350ef0056f3b1534a62a1480ff2f8777` from `git write-tree`. The increment changes game/lessons.js and game/toasts.js.

* The landing starts a six-move window. In the [return and bypass check](teach_goldroom-output/check.mjs.txt) a manual advance can start the lesson on 157 or 158. It finishes an existing reading. Starting on 159 skips it even without competition. On oldslot `--before` passes and the new test fails with “Still wet” instead of “Too early”. The 24 return and bypass runs and eight shield decisions pass here.
* On the [earlier missed pickup](../2026-12-29-one-press-later/teach_oldread-output/challenge.md), the waiting wet lesson gives up its place. A shield can enter on 192 Green or 193 Orange and reach the announcer on 238 touch or 244 keys. Turn up to keep the shield on 272 Green or 270 Orange. Go straight to spend it without losing a segment. The 22 oldread checks now pass with `--fixed`. Aim and the missed jump still expire unheard.
* A second landing, a moved mushroom or a rival can change what advice is useful. The [builder](teach_goldroom-output/report.md) measured the original landing window alone. Hold for independent challenge. The earlier finding that the jump warning comes too late stands. No extra room was added. Three valid lessons can still crowd out a fourth.
* The 40 wetread, 68 nextmeal, 24 oldslot, 32 wetslot and four expiry cases pass. Six other checks cover returning warnings, snow, both mouths and the first turn. Structure passed with 2,227 functions and 328 imports. On Node 24.22.3 all five offline suites passed. Chatter 7,090, rules 690, records 49, service worker 79, and 101,837 guest checks in 5,360 ticks.
### Replay

Restore .mjs.txt as .mjs in the named sibling folders outside the trial. The check reads [oldread](../2026-12-29-one-press-later/teach_oldread-output/check.mjs.txt) and its [wetread](../2026-12-29-the-sliding-lesson/teach_wetread-output/check.mjs.txt), [nextmeal](../2026-12-29-when-hunger-returns/teach_nextmeal-output/check.mjs.txt) and [redline](../2026-12-29-a-press-and-a-peck/teach_redline-output/check.mjs.txt) inputs.

To recover the original goldroom patch bytes, put one ASCII space on otherwise empty line 8 of the increment for SHA-256 `82462332da3de73959a96100d159f5f063f54defe9df591f2b93a6e31ce58eb1` and on lines 8, 16, 37, 57, 62, 85, 311 and 403 of the whole for `cb822d0b23f9c9e765372d5826f77df0c8adcd8e48478457dc78851603bed298`.
