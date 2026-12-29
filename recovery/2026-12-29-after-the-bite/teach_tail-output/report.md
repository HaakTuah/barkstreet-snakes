# The two sides of a cut

Local proposal only. All holds remain. Apply fix.patch to staged tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab. Only game/lessons.js changes.

## Readings taken

“My dash can cut a thin body.” and “I can dash to drop my tail.” describe choices. A cut need not leave a bead, lower the final length by the amount cut, or get the player out of trouble. “Ow! A dash took 4 off my tail.” reports the actual loss on this event. A missing or invalid amount gets “Ow! A dash cut my tail.” The numbers describe segments removed before growth. These are reactions to moves already made. The separate prompt about dropping a tail stays where it was.

The first two lessons each count once per visibly taught round for two rounds, using the existing device map. Repeat attacker news keeps its existing banner. Each new hit merits a reaction even after those rounds. A first placement needs to happen on that move, while a visible line can finish through growth. A fresh hit takes over. A hit has priority over our own cut, and our own drop over a cut through a rival. The cut cell and adjacent food join the voice's existing reservations. The routine dash key waits at three and during a hit's reading interval. First crash, shared neck news and the existing urgent lines retain priority. Earlier round news or a first crash can still take the tick. A hit while feeding or back at three after the warning has already shown can speak. Other personal banners such as stamina or a golden dash keep their existing paths.

## Focused evidence

Run check.mjs with Node 24.22.3 from the patched checkout. On the staged parent a real dash cut four segments and the stamina announcement took the turn with no cut voice. The increment passes the focused check and the supplied ordinary hunger check. The diff passed whitespace and index applicability checks. The harness uses the seeded rules setup, fixed human moves, real dash requests, a simulated placement box and clock, an in-memory records adapter and inert receivers.

It checks both sides, independently counted rounds, visible and blocked hits on consecutive moves, delayed and expired placement, stale callbacks, watch, autopilot and board changes, regular and golden dashes, a lethal neck cut, growth and warning priority. A turn down then left eats the rival’s bead and grows on the following move. On the same path after a self-cut the bead is squashed. A cut over a hole leaves no bead. Taking a golden apple after seeing the warning at three, growing to six and getting cut back to three exposed a missing reaction in the first draft. That case now speaks. No unrelated bug or additional helper identified.

Read AGENTS and its imports, builder and other-builder guidance, floor privacy and input, SECURITY, bug and game design guidance, relevant test, shape and writing rules, entry 4, its queue section, design 30, cut and dash rules in design 40, the supplied layers and their checks, the earlier report, line proposals and challenge. Traced the local player, lesson, toast, input, chatter, event, food, movement and rules setup paths. No real page, renderer, sound, storage, network play, AI decisions, full rounds, studies, project suites, gates or external writes. Actual appearance and online delivery remain unverified.
