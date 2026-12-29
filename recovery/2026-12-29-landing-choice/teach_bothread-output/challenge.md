# The missed refill on the return shot

Stance: adversarial.
Score 8/10. One blocking choice on tree b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8, staged from 626653aed2edf3842c4e19ae5f5fdf1189582b7c.

## A delayed golden mushroom takes the last chance to teach the refill

Blocking. At game/lessons.js 763 an unread wrap duration gets the voice ahead of the refill priority check at 771. The new request reserves speech via 692–696 and 372–374. With shared news on the banner, 529–531 then gives the fresh refill no place. This is a duration lesson with more than ten seconds left on the wrap. The edges are still open.

- Start at (7,0) going right, with five segments and empty stamina. A second human at (6,3) goes right. The golden mushroom at (8,0) cannot get a bubble between the board edge, the player and the other head. The ordinary mushroom at (9,0) leaves three. The first clear voice explains aiming. Fire at (14,0) brings the warning to eat early. The apple at (15,0) stays under the full mouth.
- Down on move 10 and Right on 11 launch the shot from (16,1) and take the golden apple at (17,1). The other snake falls from seven to three. A jump just became affordable. With shared news occupying the banner, the only speech is “I wrap edge to edge, up to 12s.” No refill receipt. The same board with ordinary food replacing the golden mushroom speaks the refill. Without shared news the refill gets the banner.
- Tap or Space clears the hole at (18,1), survives fire on move 12 and lands at (19,1). Crawling kills. Repeating Right while the turn is guarded also kills, including a fresh forward swipe with the turning finger still down. No dash prompt was offered. With an ordinary apple the jump fizzles and the player dies. Entering fire one move earlier kills on the launch move despite the golden meal.

Extend the existing refill priority to delayed pickup explanations including the initial wrap duration. Let that duration wait for another opening while valid. Preserve the separate warnings about edges returning and a fresh dangerous dash.
Rule: core/kinds/game/game-design.md, No rule untaught.
Job: asked.

## Evidence

Run in the staged checkout on Node 24.22.3.

- check.mjs passed in observation mode. With --fixed it failed at 188 on the old wrap duration. That mode expects the refill in speech and its receipt on the same move. No repair tested.
- shot.mjs passed. In the separate copy of the spit2 check the hungry player gets the last-life line first, with no wrap banner. The meal at (14,2) clears hunger. The returning-edge warning has no room there, then speaks and logs on the left at (15,2). A fresh goldcap speaks the duration with an empty cheek. The copy supplies the running state for those voice checks. The remaining blocked, expiry, reply and count assertions passed.
- bank.mjs --fixed and bank.mjs --fixed --reachable passed. In the separate rests2 control copy both leaf approaches check goldHeld in speech and its extra log entry, plus the warning-only banner. The retries still blow up at the rim. Turning first lives. The injury, blocked refill, bank counts and denied storage checks also passed. Both originals remain intact.

Read AGENTS and imports, other builders, reviewer and review guidelines, floor privacy and input, SECURITY, bugs, game design, tests, test writing, shape and player copy guidance, teaching entry and queue section, design 30 and relevant moves in 40. Checked the supplied combined report and fixture, gains and heat and shot evidence, and the named lesson, control, Chatter, toast, setup, tuning, food, flight, burn and movement passages. Adapted the combined fixture for the top row, with fixed human inputs, real Chatter selection and placement and inert recipients. Speech boxes are synthetic at 185 by 20 on a 360 board. The banner receiver uses 160 by 20. No artificial obstruction rectangle. These checks establish selection and engine outcomes only. No live game, real display, storage, audio, game network, AI decisions, timing measurements, studies, suites, gates, publication or helper agents. All holds remain.
