# A turn to eat before the burn

Revision 2 is a complete replacement for the first fire patch on staged tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab. It changes only game/lessons.js. All holds remain.

## Reading and decisions

“Fire bites my tail. Fatal at 3.” teaches the cost. “At 3, a burn ends me. Eat early!” adds a possible response. The words are 31 and 32 characters. Tone remains for the owner. Neither line promises that one apple suffices or a safe path exists.

The engine moves before it eats and singes. A bite of food on the damage move is too late. While flying, the landing ring already gives the number of moves to landing. Offer food only if there is still a turn to act after that landing and before the damage. Missing ring information leaves the danger alone. A fixed landing on an apple can sometimes help, but it is no longer a turn to choose. No route, queued turn, future action or rival decision is used. The same check ends visible advice as soon as the choice disappears. An unseen warning can show just the danger. An instruction already seen is retired without repeating the warning for that bite.

The split separates the burn schedule, available movement, placement accounting, eligibility, live line and dash prompt. The interval calculation must stay aligned with singe. Each new function is below 15 branch points by inspection. No structure gate was run. The first dash prompt stays available after the burn, even when the warning at three could not fit. The existing flash and shared notices keep their order.

Ordinary fire counts once per visibly taught round, for two rounds. Fire at minimum length remains available every round, separate from both ordinary counters. A visible combined food warning covers the same continuous hunger episode. When a lean meal on move five leaves the bar in range after the burn takes the new segment, the snake can teach the crash danger without immediately asking for another meal. A blocked warning spends nothing. An earlier meal can clear the bar and let the next real warning speak. There is no separate starvation countdown in this line.

## Focused evidence

Run check.mjs from the patched checkout in Node 24.22.3. It passed with fixed human queues through the engine, lesson ordering and Chatter selection, reservation, placement, log and status. Recipients, sizes, clock and record storage are synthetic.

- The supplied burn trial on revision 1 reproduced both the blocked and previously visible food instruction in a committed jump. On revision 2 that unmodified trial stops at line 127. It requires no visible line after move five even in the airborne case where the apple is still on the board. The corrected check requires the earlier instruction to be invalid, and explicitly requires the danger-only line to remain for a previously blocked offer. The ground control still requires silence on the eating move. No supplied test was changed.
- After a double jump press before move three the ring gives three moves to landing. The player cannot take the apple on move five. A queued down turn stays unspent and the snake dies of fire on six. With a short hop over one hole the ring gives one move and food advice remains valid. Turning down on five saves the snake. Going straight without jumping to an apple on five also survives. Eating on six dies despite the eat event.
- The dash test first reproduced a key banner on ignition with a blocked line at three. Now the first eligible prompt waits through the danger and appears after the rain ends the burn. A control without fire gets the original prompt. This is a staged threshold check, not a claim about naturally occurring weather six seconds into play.
- Covered dry burns, ordinary and golden apples, rain cutting damage short, competing hunger and starvation, lean meals, delayed and expired offers, separate counters, the third round, stale callbacks and seats. The first fire check and the first-two hunger check also passed. Whitespace and index applicability checks passed.

Read the supplied challenge and check and revisited relevant movement, power, hunger, fire, landing, food, lesson and voice logic. Prior readings included AGENTS and imports, other builders, privacy and input, SECURITY, bug, game design, screen, testing, test writing, shape and text guidance, entry 4, its specification, designs 30, 40, 41 and weather, the local harness, line proposal and hunger materials. No other helpers. No game interface, rendering, audio, browser, real storage, live networking, AI decisions, studies, clock measurements, suites or gates. Guest delivery and actual readability remain unverified.
