# First golden dash and delayed controls

**Hold this increment for a lost control hint.** The ordinary first mixed warning works against both an edge and a hole. A second pickup can cancel the only lesson that names a still-unused control. When the wrap warning also has priority, the player can have neither a live dash hint nor a spoken hole warning before a fatal move.

## Unrelated pickups cancel valid instructions

Blocking. Start at (19,9) facing right with no charges. At (20,9) take a leaf. Hold the banner for later. At (21,9) take a spill with one jump alone, then turn up. The two unused dashes are still there at (21,8). The queued line naming E or right-click, or swipe ahead on touch, now fails its own validity check. No replacement arrived. Conversely a golden beetle then a leaf loses the jump mapping with both jumps intact.

In game/lessons.js lines 96 and 115–118 a shared pickup stamp changes on every grab. The old cue fails even though its power, quantity, player and round still match. Lines 249–250 supply no replacement for that power. game/toasts.js lines 31 and 219 retire invalid lines both showing and waiting. Preserve cues independently by power. When the number changes, retire the old number and keep a way to learn the unused control.

Rule: docs/design/30-teaching-by-showing.md, Your snake’s voice, The cue and How long. See also docs/design/40-powers-and-moves.md, Where golden powers come from.
Job: asked

## A hole still kills during wrap

Start at (18,9) facing right with wrap in its warning interval, a leaf at (20,9), the same jump-only spill at (21,9) and a hole at (23,9). The first move offers the wrap warning. The leaf offers the dash cue behind it. The spill invalidates that cue. The wrap warning remains live. Even with speech free, game/lessons.js lines 104–107 suppress all gold speech throughout the interval. The first dash reaches the hole on its second cell, spills charges and kills the player while wrap is still active.

This compounds the lost cue. The banner priority is intentional. Consider allowing a first hole caution alongside it while keeping totals deferred. The evidence establishes which offers were live before the move. It cannot tell whether anyone had time to read a warning.

## What held

- Without wrap, beetle then leaf offers the urgent warning before either lethal dash. At death both the warning and the leaf cue lapse. A late display callback does not count an unseen warning.
- With that warning held across an upward turn and a safe dash, rejected counts never take effect. The next free offer correctly names two jumps and one dash. Using the dash retires the control hint.
- A dash-only spill changing two dashes to three correctly retires the old two-dash text.

## Reproduction

From the isolated checkout with both patches applied, run `node ../teach_dashplay-output/check.mjs` on Node 24.22.3. Tested tree c8799c696e61ba81e0e9d4f61fc50f0aeea19f3f. The script exits 1 with six missed expectations across the two interactions above. All board and comparison assertions completed.

Read the project instructions, core imports, builder and reviewer guidance, security, game design, bug, code shape and test guidance, teaching queue entry and designs 30 and 40. Reused the fixed two-human board setup from the earlier gold move challenge. Checked the patched Lessons.news with inert recorders, the voice acceptance and toast predicates, and the engine’s food and collision handling. No round loop, automated player, interface, clock, suite or gate ran. No holds changed.
