# Can a first-time player use the hunger warning?

Stance: adversarial.

Score: 9/10 on the opening challenge. No blocker for a one-turn apple after the mouth clears. One qualification for the teaching decision below. All holds remain.

Run `node ../teach_openmeal-output/check.mjs` from the supplied candidate checkout with Node 24.22.3. The first patch on 626653aed2edf3842c4e19ae5f5fdf1189582b7c gave c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. Syntax, focused assertions and whitespace on the examined controller and Chatter changes passed.

## The choice

Seed 7, normal season, all four seats human, Chatter on. Green is the local first seat. Each replay begins afresh with Go. The other three humans follow the same outside rectangles. Count moves from 1 and turn before each numbered move. There are no collisions or powers.

Green starts at (5,3), going right. Turn Down 11, Left 19, Up 29, Right 37 and repeat those four turns 36 moves later. Turn Down 79. On move 37 at four, the ordinary hunger warning starts. Its banner and then the dash lesson show. At (11,12) on 87 a mushroom leaves Green at three. The aiming lesson queues. On first placement Green says “At 3, I need food now.” The warning gets credit then. The log and live status receive the line once under Green. The alarm is requested once across the whole sequence.

* Turn Right 93. Move 96 empties the cheek and puts Green at (15,17) going right. The original apple one square above is clear before any Up input and after queuing it. Turn Up 97 to eat it at (15,16). The warning and live words go away that move, the log remains, and the next step grows the tail to four.
* Omit only Up. Green passes the apple and starves on 102.
* Turn Right 92 instead. At (15,16) on 95 the apple is still there under the head. The mouth is full. Going straight after that loses to hunger on 102. In a separate replay keep this path through 96, then turn Down 97, Left 99, Up 100. The same apple feeds Green on 101 and the tail grows on 102.

## Nonblocking · a direct turn can arrive too early

The warning describes a real need. It does not tell a learner why crossing the apple may do nothing. The aiming lesson was still queued when the cheek cleared and through the end of this check. The synthetic 140 by 30 box on a 360 board also covered the apple tile on move 91, four cells to the right, and cleared it when adjacent on move 96 of the saving route. This limits claims about spotting food before a turn or eating immediately. Keep the warning and check the full-mouth case when mapping the mushroom lesson. No route prediction is necessary to explain why Green slides over food.

Evidence in game/lessons.js 38–66, 81–90 and 186, chatter/talk.js 345–357 and 399–431, engine/food.js 126 and 215–220, engine/step.js 28–38 and 345–351. Design 30 asks the voice to keep off its subject. The immediate apple meets that test here. The farther tile is a separate visibility risk.

Job: unforeseen

## Scope

Read the project instructions and imports, other-builder and reviewer guidance, both review guides, security, privacy, input, bugs, tests, shape and game design, entry 4, the queue specification, designs 09 and 30 and the hunger section of 04. Checked the supplied opening adapter and earlier hunger, placement and queue evidence against the rules setup, tuning, engine hunger and eating, Go, controls, lesson, banner and Chatter paths.

The check adapts the startfresh inert recipients. Real keyboard and touch listeners take synthetic input. The other seats use the turn function. The rules setup pins later acts. The engine advances untouched from the initial board, with no edits to time, meals, moves or prior lessons. Banner callbacks due by a step run at that step. Placement uses fixed cell centers and synthetic dimensions. The check proves a reachable choice, with no claim about real screen visibility, comprehension, reaction time or frequency. No live game, real devices, browser, renderer, sound output, AI decisions, network play, real storage, suites, gates, helpers, commits or game changes.
