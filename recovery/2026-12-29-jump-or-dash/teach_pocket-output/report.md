# A pocket with a way out

Proposal on tree `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. The patch changes only game/banners.js and game/lessons.js. Run check.mjs from that tree with the patch applied using Node 24.22.3.

## What changed

“My dash can snip my tail.” is a 25-character observation. It names no key, orders no move and promises no escape. The existing voice places it by the head, logs it and writes its status line. Only the first visible placement earns a round, up to two rounds on the device. The existing cut reaction and routine key reminder remain separate.

**Cause.** The old check stopped at the cell beyond the snake's body. It missed the hole under the body and the golden dash's third cell. Its banner could also keep advising a dash after the next choice changed.

**Reading taken.** Teach a clear example with a substantial tail immediately ahead. Require clear ground along the entire ordinary or golden move and stay quiet where a rival could contest it, even across an edge. Keep the existing pocket search on offer only. Withdraw the bubble on a new tick. Before then, recheck the live player, queued inputs, available move, body and whole lane at display. This leaves the existing four-tick opportunity sampling intact and gives landing news and hunger priority.

**Limits.** The example is deliberately narrow. It omits more distant cuts, double layers, crowded lanes and some usable short tails or wrapping dashes. The lesson can be visible for less than its usual reading time because only one move remains. The log keeps the line. This makes no prediction about future world events. The general key reminder can still show independently, including near a hazard. No engine, controls, key reminder, cut reaction, guide or design text changed. For integration the quoted pocket lesson in design 40 and banner notes in design 30 need the revised wording and lifetime.

## What let it through

An opportunity check must try the press the player actually has.
The old detection accepted the same lane for both dash lengths and looked past the body.
The staged check now verifies what happens to the player as well as the words shown.

## Evidence

Reproduced the imperative on both lethal and both clear positions before editing. The new assertion failed first on the bridge. After editing, the fixed presses and placement checks passed.

- A plain dash into one's own body over a hole kills the player. A golden dash blows up on a hole in cell three or over the edge. None got the pocket lesson. Jumping over the body in either hole case landed alive at column 10.
- Clear plain and golden dashes dropped three and two segments, reaching columns 10 and 11 alive. A hole in cell three remained irrelevant to the plain dash. A queued turn into a hole withdrew the line before a fatal golden press.
- Two rival starting positions a cell apart gave a clean crossing and a double crash. Only the clear one offered the lesson. A coil with room stayed silent. A competing hunger warning spoke and the dash still worked.
- Invalidating an offer before or after placement cleared it. Hidden, blocked and repeated layouts spent no extra round. The two visible rounds kept the other lesson's receipt. Round three stayed quiet.

**Readings and helpers.** Project instructions, imports, builder and reviewer guidance, security, privacy and input, bug, game, test, code shape and player text guidance. Teaching entry 4, its spec, designs 30 and 40. Traced the supplied challenge, control and move paths, lessons and Chatter. The supplied harness was adapted to use fixed human choices, engine steps, real voice logic, synthetic placement and inert receivers. The patch passed whitespace and reverse applicability checks. No suites, real storage, live play, rendering, online delivery or screen reader output were tested. All holds remain.
