# The next dash after banking twice

Stance: adversarial.
Score 7/10. Hold the combined lesson change for two actionable failures in the routine dash reminder.

## 1. The offered swipe does nothing on landing

Blocking. In game/lessons.js 472–481 and 727–728, the reminder checks affordability but ignores the control guard in game/input.js 64–68 and 351–354. The pickup control has a guard at game/lessons.js 155–164. The routine reminder is a separate path. The keyboard line includes the same invalid direction key alongside working E and Shift.

With two visible bank readings on previous boards, start at three facing right at (10,9). Turn down and make a short golden jump over a body. Land on an ordinary apple at (10,11) two moves after turning. The dash is affordable and another thin body section crosses the path. The sole touch prompt offers a forward swipe. Swipe down and the game treats it as confirmation of the turn. No dash fires. The collision kills at three. The same happens with a fresh Down key. A tap or Space clears the body, and E cuts it. Each reaches (10,13) alive. Turning directly onto the meal without jumping reproduces it too. With three ground moves since the turn instead, Down and swipe both cut safely.

The older tree gives the bank banner on this meal every round. The new first two readings protect this move, then the key appears on board three. A prompt already showing can also persist across a fresh turn and the same lethal repeat on both trees.

Apply the direction guard both before spending the reminder and while it shows. Reuse the pickup check for touch. Cover the keyboard direction option too, or offer only the working dedicated keys then. Keep the input guard itself.
Rule: docs/design/40-powers-and-moves.md, Two powers, two presses, The key ahead flashes.
Job: asked.

## 2. The key works at the edge and the dash kills

Blocking. In game/lessons.js 476–481 the nearby hole check has no corresponding check for a dash leaving the board. A three-long player moving right eats the first ordinary apple of this round at (23,9) after two earlier bank readings. With no turn pending, the new reminder gives the binding. This time a forward swipe or E does dash. The edge ends the round at three before the meal grows the snake. Turning down lives. At column 22, a dash grows the snake then stuns it at the edge. Crawling reaches 23 safely. At 21 the full dash reaches 23 safely. The older tree taught the bank on each of these boards.

Defer the routine suggestion when the forward plain dash would run off the board. Keep a valid wrap in mind. Apply this to first appearance and withdrawal, retaining the safe two-cell control. This addresses a fixed boundary without predicting opponents or building the move coach.
Rule: docs/design/40-powers-and-moves.md, A failed flash.
Job: unforeseen.

## Evidence and limits

Node 24.22.3 passed check.mjs in observation mode on staged tree 8ec3f2790d6c412dc6f3d93e6ac37038ab5d6c4b. The control passed with --prior and game/lessons.js from staged tree dccc79ac664c8c07c925ddb7111778a5cca0f11c on standard input. Optional --fixed expects the reminders deferred and an older one withdrawn. No repair tested.

Adapted the supplied inert gains harness with its real local input listeners, banner selection, Chatter placement, seeded bare engine boards and synthetic clock. The two bank counts come from actual placements on fresh scripted boards with in-memory receipts. Board geometry, previous minimum-length lesson and prior first golden flight lesson are fixtures. These are fixed human inputs, with no conclusions about reading speed, frequency or device layout. No live game, renderer, browser, AI decisions, real storage, audio, network play, studies, suites, gates, publication or helpers. All holds remain.

Readings taken include AGENTS and imports, other-builders, both roles and review guides, security and floor privacy and input, bug, game, tests, writing, shape and player copy guidance. Read the teaching entry and handoff, design 30 and relevant moves in 40. Checked the supplied gains report and fixture and earlier challenges against the two staged lesson paths and the relevant input, banners, Chatter, powers, food, step, crash, setup and tuning passages.
