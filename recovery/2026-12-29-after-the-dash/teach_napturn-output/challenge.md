# A meal separates two hunger warnings

Stance: adversarial.

8/10. Block the hunger correction. The dash change passed the paired challenge. All holds remain.

## P1 · Green hears “Starving at 3” after growing to four

Seed 552, normal season, Play and Go with help visible. Count the first move as 1. Green turns Up 1, Right 2, then presses Right and Down before 20. Down takes effect on the first dash. Continue Left 24, Down 26, Right 30, Down 32, Left 36, Up 47, Left 54, Down 60, Right 66. The other three human seats turn clockwise every four moves.

The mushroom at (23,6) on 22 shrinks Green to three. The first hunger warning queues on 25 with a full cheek. Green spits and eats the apple at (23,11) on 31. Hunger clears. Growth on 32 leaves four segments. On 36, interrupt the stamina lesson with a nap or Enter to ask for a restart. Wake and finish Ready, or cancel with P or the Keep going button. Stamina returns. Advance to its next banner at one of these two points.

- On 67 the stale warning is skipped. The wet mushroom lesson comes first.
- On 68 the engine warns of hunger again. Both banner and status say “Starving at 3, with nothing to spare. Eat now.” Green still has four. The queue had three lessons at admission, so the new ordinary hunger warning is missing. Only wet remains.
- Add one Down on 23 for a resting refusal. Advance from the restored stamina lesson on 44 and the refusal comes next. Advancing again on 67 gives no warning. On 68 the old urgent line again wins, now ahead of the new ordinary warning. The latter can show on the next manual advance.

The warning from 25 is still within the queue age limit on 68. In game/lessons.js 41–47 the words depend on size at admission. Its continuing predicate tests only life and present hunger. It becomes true again in another episode. The check in game/toasts.js 212–214 comes after the slot limit at 163. Retire the waiting warning when that hunger ends, so it cannot take a later episode's turn or slot. Preserve the order, age and cap of useful lessons. A separate size test alone would still lose the fresh warning with a full queue.

This is a remaining defect in the proposed fix. The parent already gives the false line on 67 as well as 68. The candidate corrects 67. Both still use the existing “Eat now” wording when at three with food in the cheek. That wording and the first mushroom's competition with the size lesson are inherited and separate from replay after growth.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round and Waiting.
Job: asked.

## Paired play

Seed 552. The host steers Up, Right, Down on 1–3 for the first banked apple. Keep turning clockwise every four moves through 47. The guest turns clockwise every four moves. Two alternatives for the guest are Down on 1 and 3 or Down just before Left on 37. The first gives a real refusal as the host banks the meal. The second gives the guest's first dash on its first warning. Only that guest counts it. The host still gets the ready cue on 50. On 52 the host presses Right and dashes as the guest presses Down and gets a refusal. The host's ready cue starts leaving, with stamina waiting. The guest retains the first refusal or hears it for the first time. Success on both seats is remembered before the competing lesson is chosen. On the parent neither first dash counted. Both combinations of keyboard arrows and touch swipes passed.

## Reproduction

Node 24.22.3. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Keepgoing parent 0a542b90b0bc911aebca4855c0290bd99cacb6e1. Readyagain candidate 4ddbe6a94e2ce3ae1ac9d7021d384ec523382766. Starting on the candidate, both default and parent modes passed 16 local routes and four pairs each. The final command intentionally fails on the candidate with old starvation instead of wet. It requires the surviving lessons, the ordinary warning on 68 and no stale line. Syntax, patch round trips and scoped whitespace passed.

```sh
git apply --reverse --index ../teach_readyagain-output/whole.patch
git write-tree
git apply --index ../teach_keepgoing-output/whole.patch
git write-tree
node ../teach_napturn-output/check.mjs --parent
git apply --reverse --index ../teach_keepgoing-output/whole.patch
git write-tree
git apply --index ../teach_readyagain-output/whole.patch
git write-tree
git diff --cached --check HEAD -- game/lessons.js game/round.js
git diff --quiet -- game/lessons.js game/round.js
node --check game/lessons.js
node --check game/round.js
node --check ../teach_napturn-output/check.mjs
node ../teach_napturn-output/check.mjs
node ../teach_napturn-output/check.mjs --fixed
```

An initial seed 12 path left the live-only fixture at 26, where its absent finishSnake stopped it. I discarded it. The first no-refusal expectation missed the wet lesson that fit its third slot. A guest repeat on 51 gave no refusal and the host's late manual banner advance left no free cue at 50. Move 52 gave both confirmed events, with the host's previous banner advanced on 42.

## Readings and limits

Read the brief, AGENTS and imports, other builders, reviewer and both review guides, security and input, bugs, tests, code shape, game design and game screen guidance, teaching queue entry and handoff 249–275, design 09, design 30 including 174–186 and relevant rules in 04, 38 and 40. Checked the two patches, readyagain, keepgoing, napread, startread, redline, nextmeal and twomouth evidence, controller, banner, input, lesson, hunger, food, power and guest paths and the permitted card excerpts. No new save, transfer, external input or markup sink in this change.

Adapted readyagain and napread inert recipients. Real listeners, engine, Chatter, memory-only records and offline Online.tick and Online.apply. Guest input mirrored independently on the host. No shared speech, log entries or teaching receipts. Manual transitions test queue order and status writes only. No claim about real delivery, elapsed time, screen layout or comprehension. No live game, real storage, network play, renderer, audio, AI decisions, suites, gates, product edits beyond applying and reversing the named patches, commits or publication.
