# Leaving a moving bridge

Entry 4, step 3. All holds remain. Apply fix.patch to tree 394811fa3ca73119d6bd0d93a780eb673b41fa56. The changes are in game/lessons.js and the Bridges lesson in design 40.

## Last saving turn

Up on move 8 gets off the bridge. On a fixed human board the rider arrives at (11,11) on 6, turns left along another snake’s back to (10,11) on 7 and can still turn up onto bark at (10,10). The other snake moves right one cell each turn and keeps all 12 segments.

Going straight on 8 bumps the hole at (9,11) just as the tail leaves it. The rider survives there at (10,11), stunned on the last segment. Up on 9 enters the queue but cannot move the head. The tail leaves (10,11) on 9 and the sole event is the rider’s death by falling into the hole. No collision on that tick. The same fall occurs without a late input.

## Reading taken

“My bridge goes with that tail.” The snake names what it can see and what it can lose. No promise of a route or a prediction of when to leave. The old banner sampled every fourth tick and needed the banner slot. The new line uses bridgeNear on eligible steps during the approach, including while shared news is up. It gives way to urgent lessons and pickups. A blocked opportunity expires with its step and can be offered again on the next. A visible reading can finish after the turn, ending on a hit. The bubble keeps nearby holes clear using the existing hole query. The Field guide already describes how to leave.

## Evidence

The supplied base passed the fixed movement example and failed the new check on move 2, missing the voice log under shared news. On the changed files, keyboard and touch passed with chatter off. At five cells the snake said nothing. At four the line appeared, even with shared news. Blocking it until move 7 still allowed a first placement before the last saving turn. Blocking it through 7 spent nothing when the bounce followed. Two rounds with a visible line counted, the third was silent. Leaving range while blocked and returning worked. An open hole with the other snake on bark gave no lesson. The check covers the log, local status, unchanged news, no shared speech or key label, and the fixed bubble box against the three crossing cells, head, forward path and queued turns.

Node 24.22.3 passed check.mjs and the supplied both2, both, heatjoin and gains2 checks. Syntax, scoped whitespace and patch application checks passed. Used the both2 inert recipients with the actual input handlers, step, lesson and Chatter code. No real game, screen, renderer, audio, storage, opponent decisions, game network, studies, measurements, suites, gates, commit or publication. The result establishes the playable choice on this board. It does not establish device fit, reading speed, player reaction or guest delivery.

Read AGENTS and imports, other builders, reviewer and review guidance, floor privacy and input, project security, bugs, game design, tests and test writing, code shape and player copy guidance. Read the teaching entry and queue section, design 30, the bridge section of 40, named lesson, banner, speech, input, engine, tuning and fixed setup passages, supplied reports, line suggestion and check material. No helper agents. No other changes proposed.
