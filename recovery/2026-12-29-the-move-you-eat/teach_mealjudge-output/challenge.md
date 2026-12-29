# The last meal is possible on the spit itself

Stance: adversarial.
Score: 8/10 for this focused review. One blocking finding. All holds remain.

## Blocking · seeing the first line prevents learning the new rule

In game/lessons.js 93–114 the visible “At 3, I need food now.” sets warning.spoken. Eating a mushroom invalidates “now” at line 98. Chatter correctly removes it and clears the live words (chatter/talk.js 390–395). But line 108 never offers “At 3, I must eat once I’ve spat.” while that same warning persists. There is no food advice during the entire full mouth. Only “now” survives in the log. The aiming lesson remains queued and would explain steering, not why Green crosses an apple without eating.

Seed 7, normal season, four human seats, same outside turns as the afterspit fixture. Start a fresh game. Use a fresh forward Right to dash on move 1. Turn Down 10, Left 18, Up 28, Right 36, Down 44, Left 52, Up 60. Green hits the top on 71. Turn Right 76, Down 82, Right 98, Up 102. A mushroom at (11,12) fills the mouth on 93. Compare two continuations with one input difference.

* Continue normally. Green reaches (15,16) on 101, with the apple still under its head. On 102 it spits, moves up to (15,15) and dies of hunger. The apple remains.
* Add a forward Down dash on 96. Green reaches (15,17) on 101. Up on 102 spits and eats the same apple on the very move hunger is due. Green lives, scores one and has one growth pending.

This is a meaningful action change. The last safe turn must be chosen while the mouth is still full. The player can eat on the spit move. Waiting until the following move loses that opportunity. See engine/step.js 28–42, 345–351 and engine/food.js 126, 217–222. The new line is compatible with the engine order. Its delivery is the problem.

Offer the full-mouth explanation once when the mouth becomes full during a spoken hunger episode. Keep the same alarm. Count the new explanation only when seen. Retire an unseen offer when the cheek clears, a meal lands or Green dies. A seen full-mouth line need not trigger another “now” on release.

Rule: core/kinds/game/game-design.md, No rule untaught. Design 30, Your snake’s voice, especially what just hurt you or what you got taking over.
Job: asked

## Controls and scope

Run `node ../teach_mealjudge-output/check.mjs` from the combined checkout with Node 24.22.3. The final assertion intentionally reports eight missing explanations from 16 replays. All engine outcomes and control assertions passed on keyboard and touch.

* Free throughout, or first opening only on 92, gives “now” and no full advice on either route.
* Block through 92 instead. Both routes deliver the full line, log it once and write it under Green in live status. The board and inputs are unchanged.
* Block through 101. No warning gets credit, no stale lesson appears at release after the meal or death, and the log stays empty. Each replay requests one hunger alarm.

The check reuses only the afterspit listener, engine and inert recipient setup, outer turns and expected words. The new routes use game controls, engine steps, lesson announcements and actual Chatter from Go. Blocking is synthetic. No edits to initial board, food, timers, lesson history or game sources. No inference about comprehension, timing or real devices. No browser, live game, rendering, placement study, audio output, real storage, network play, AI decisions, suites, gates, helpers or commits.

Read AGENTS and imports, other-builder and reviewer guidance, both review guides, security and input, bugs, game design, tests and code shape, teaching entry and queue spec, designs 09, 30 and the mushroom section of 40. Checked the supplied mealjoin and afterspit evidence, openmeal and waiting reports, rules setup, tuning, controls, hunger, Chatter and engine order. Main 626653ae with bite, smallturn and mealjoin gave c0c67dd0, bc1ed657 and 4d825166e747ad0c019fe8cb9a3097bd4296a935 in turn. Scoped whitespace and check script syntax passed.
