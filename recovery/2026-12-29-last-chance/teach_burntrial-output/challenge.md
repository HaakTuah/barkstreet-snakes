# Fire and the next move

Stance: adversarial.
Score for this slice: 7/10. One blocker. Local evidence only. All holds remain.

## Blocking — a first instruction can arrive after the last chance to follow it

At game/lessons.js 108–117 the food line checks the bite, stun and cheek. A plain jump can already have committed the snake to staying in the air past its last chance to eat. The same test keeps an earlier instruction live. At chatter/talk.js 309–312 a request for the same live key keeps the old line.

Start at three with zero pending growth, heading right from (7,9) in rain. Enter fire on move 1 with an apple at (12,9). On the ground the head eats on 5 and grows on 6, losing that segment and living. Instead press jump twice before move 3. The plain leap has two more cells to pass over and must land on move 6 at (13,9). At this point the voice can first display “At 3, a burn ends me. Eat early!” after a blocked placement. A line seen on move 1 also stays live here. A down turn queues and remains unspent. On 5 the head passes over the apple, leaving it in place. On 6 the snake dies of fire. This is a committed move, independent of any guess about reachable food. See engine/powers.js 149–168 and 195–205, engine/step.js 62–78 and 162, engine/food.js 120–126.

Use the already known mandatory airborne moves when offering and rechecking the instruction. Keep a truthful danger-only line available if food cannot take effect before the bite. Keep the grounded saving turn. No future input or route calculation is needed.

Rule: core/kinds/game/game-design.md — No rule untaught.
Job: asked

## Hunger interaction to decide

In a lean season repeat with simultaneous hunger and the apple one cell down on move 5. A displayed fire instruction marks hunger spoken at game/lessons.js 117. Growth cancels the only bite on 6. A lean meal lasts 8400 ms, so at length three the same warning object remains in range uninterrupted. The next visible line is about crashes. Blocking that first fire instruction instead gives “At 3, I need food now.” after the bite. Eating one move earlier briefly clears hunger at four and yields a new warning at three. These were observed outcomes. I have not counted the continuous warning as a second missed episode. It is a trade-off if the combined food line is meant to replace the hunger line even after the player follows it.

When starvation falls on move 2, turning down onto an apple on 2 survives through 6. Going straight dies of hunger on 2. The combined line says to eat early and makes no separate starvation deadline explicit.

## Other checks

- A stale blocked instruction cannot mark the bite shown on the last move. Eating on move 6 leaves growth pending and kills the snake. The late line names only the danger.
- Dry fire with an ordinary apple on 5 costs that growth on 6 and kills on 12. A golden apple on 5 supplies three segments and survives all three bites through 18. The instruction offers an action without promising one apple suffices.
- Node 24.22.3, check.mjs from the staged checkout. The final assertion fails for both committed flight cases. The controls passed. The setup adapts the supplied alight fixture with two fixed human queues, a local player and inert recipients. Placement uses synthetic dimensions. This does not judge perception, actual screen fit or remote delivery.

Read AGENTS and imports, other builders, reviewer guides, security and privacy, bug, game design, relevant tests, shape and text guidance, the teaching entry and its spec, designs 30 and 41, all three proposed checks and the alight increment and report. Traced the lessons, voice, input, engine movement, hunger, food, powers, weather, damage, tuning and rules setup. Verified all three staged tree IDs through b5329fde90e531d2c39f1f9ecbdd2564c04eef71. No game edits, suites, gates or further helpers.
