# The second jump during a stun

Stance: adversarial.
Score 9/10 for the guest double-press fix. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bitewide gave 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. Applying twicejump gave a1b7fe2001799d90c8ffeec66bcb684a1e4280b7.

## Finding

**Blocking for double-press parity.** In game/lessons.js 867–874, 889–899 and 949–951, a second jump during a stun can cost a guest one teaching round. They see “I need two presses on bare bark.” or its touch equivalent after they already pressed twice. Local play stays quiet. The advice remains usable on the next try, but spending the credit can deprive the player of a later lesson.

Engine/powers.js 9–13 accepts each press while stunned. The first sets the end of the wait to the wake tick plus five. The second sets leapNow and leaves the same end. After the guest saw the first wait, the second press has to produce a larger end for followJump to keep the evidence. It cannot here. The pending record expires before or on the lesson check, and the copied snake has no leapNow. This needs neither delay nor a missing input. Each action reached the human board immediately and each move reached the guest.

Keep evidence when a fresh second press during the same wait has the same end through wake. The single after a withdrawn hold needs the discount it already has. A bare change to greater-than-or-equal would also accept unchanged unarmed states and could turn a fresh wait into a double. Keep the ordinary single and withdrawal controls.
Job: asked

## Reproduction

From Go on a small rules board, four human seats, normal season, seed 7. The learner starts at (9,16) moving right, four long, and dashes on move 1. Three ordinary apples at (12,16), (16,16) and (20,16) bring the length to seven. The learner hits the edge on 14 and survives at four. Turn up and press jump on 15. Press jump again on 17. Use fresh Space presses or taps. The three other humans turn well away from this path.

The learner moves again on 19. Both presses arm through tick 23. The bar is still short going into move 24 and can afford a jump afterward. Neither a leap nor a refusal fired. At 24 the guest has a bubble, log line, live words, round flag and one leapNothing receipt. The local learner has none. The same board and inputs in both seats give these controls.

| Jump input by move | Local credit | Guest credit |
| --- | --- | --- |
| 15, 18 or 19 alone | 1 | 1 |
| 15 twice before the next board | 0 | 0 |
| 15 and 17, 18 and 19, or 15 and 17 and 18 | 0 | 1 |
| Hold Space on 15, key repeat 17, lift 18 | 1 | 1 |
| Tap 15, second held touch lifted or interrupted after asking for a jump | 0 | 1 |
| Tap 15, second hold becomes an upward swipe on 17, one fresh tap on 17 or 18 | 1 | 1 |
| Same withdrawal, two fresh taps on 17 | 0 | 1 |
| Same withdrawal, two fresh taps on 18 after the cleared board | 0 | 0 |
| 15 and 20, jump launches on 25 | 0 | 0 |

## Evidence and limits

Run node ../teach_singlejump-output/check.mjs from the candidate checkout with Node 24.22.3. The final assertion fails on nine guest double charges among 46 short routes. All tested genuine singles earned exactly one receipt. The control after the wait extended launched correctly. No lost legitimate single was demonstrated. Syntax, tree and scoped whitespace checks passed.

The check reuses the recharge and openmeal fixture helpers with an assertion requiring exactly one ordinary surviving bump on 14. The rules produce the stun, stamina and leapNow. It uses keyboard and touch listeners, Chatter with inert recipients, in-memory Records, and Online.tick and Online.apply on every guest move. The unmodified listeners handle touch holds in the fixture. No wall-clock or device behavior is tested.

Read AGENTS and its imports, other builders, reviewer and both review guides, SECURITY and input floor, bugs, game design, tests, code shape, the teaching entry and handoff, designs 09 and 30 and relevant 04 and 40 passages. Used the twicejump, recharge, powerheard and openmeal materials and the relevant listener, lesson, gameplay board, engine, tuning and setup paths. No source edits, live game, browser, rendering, audio, network play, real storage, AI decisions, studies, dependencies, suites, gates, commits or delegation. All holds remain.
