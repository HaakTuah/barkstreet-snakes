# One turn while the mushroom is wet

Stance: adversarial.

9/10. No new blocker in wateragain's refresh of a still-waiting lesson. A fresh landing buys an actual choice on one path. On the neighboring path the original lesson has already been skipped. I would keep the narrow claim and the once-only limit. All holds remain.

## A choice after the warning

Seed 7, normal season, four human seats from Go. Follow roomread's quiet controls through the second slide at (11,10) on 172, with no extra jump or refused dash requests. Peach turns Left 163, Up 175, Right 185, Down 191, Left 201, Up 206. The earlier Right keeps Peach clear of the wider loop.

Turn Down 173, Left 176, Up 181, Right 184. The dry return to (11,10) on 188 swallows at strength 5. Turn Down 194, Right 196, Down 197. The spit rolls off food and lands at (18,11) on 197. Turn Right 198. On both keyboard seats and with the touch help already in view the ordinary hunger and aim lessons are too old. The waiting wet lesson starts on 198 with room for a steering choice. On goldroom it skipped. Up 199 takes a meal at (18,12). Now choose.

* Continue through (18,11) on 200. The mushroom stays, the cheek is empty and length is four. Left 201 takes more food. Finish at five with score three.
* Turn Left 200, Up 201, Right 203, Down 204. Two more bites grow the snake to six. Returning on 204 swallows the dry mushroom and costs three segments. Finish at three with score four.

The last protected move is 202. The line is still visible on that dry return. It began while true, with exactly one announcement. There was no new claim after the swallow. The line keeps its reading as the proposal intends. That could still confuse a player. The fork establishes when controls can change the outcome. It cannot establish that a beginner reads the words and reacts in time.

## P2. A fresh landing just after the dry skip

At game/lessons.js 30, 175–187 and 340 the callback can refresh only the original pending offer. Game/toasts.js 217–219 and 232–252 dispose of it at a dry turn. Its once-only flag remains set.

Make the loop one column wider. Turn Up 182, Right 185, then take the remaining turns two moves later. On 198 the empty banner skips the dry line. On 199 the spit lands at (18,11), with the original wait still under six seconds. There is no competing announcement. On 200 the banner is still empty. The meal on 201 takes the next reading. On 202 continuing slides while the longer route swallows dry on 206. No wet line has been shown all round.

The same miss occurs on goldroom. Wateragain explicitly checks that its skip on 169 stands across the landing on 170. Undoing that skip for a fresh event would conflict with that check. This is a real missed chance on the first visit, but under the specified once-only limit I do not recommend another retry. An interrupted reading is separate. Game/toasts.js 185 strips refresh when first shown, so it cannot take a later landing as a first exposure. I did not simulate a pause.

Job: unforeseen

## Controls and reproduction

With touch and the powers lesson at Go, a useful aiming lesson starts on 192 while the mushroom is still in the mouth. It stays ahead on both paths. The wet lesson waits, then gives way after the dry return. On both inputs the banked meal explanation is admitted exactly once and can reach the announcer. All fork outcomes occur without manual advances. Only after those outcomes do I advance the remaining lines to verify order and eligibility, without claiming normal delivery time for the banked meal. The first apple at the deadline on 102, the slide on 155 and the swallow on 159 remain on both boards.

Run node ../teach_wateredge-output/check.mjs on wateragain, adding --before on goldroom. Each passed 16 paths. Wateragain passed eight additional touch paths with --visible-help, which sets only the inert help recipient's bounds. Roomread --fixed passed 40, including starts on 158, dry skips on 159 and both choices to spend or retain the shield on both inputs and seats. The optional --fixed is a stronger counterfactual, asking for the unseen lesson on the fresh landing at 199. It fails there on wateragain. No existing check changed. An early wider loop crossed Peach on 187. A shorter path slid before the warning. An initial harness assertion compared arrays from two contexts and was corrected by copying the logged fates.

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Goldroom c6f92baa350ef0056f3b1534a62a1480ff2f8777. Wateragain fd08d8fbd574ad11d3f5f294d58c46591d2c1204. Indexed reversal and reapplication, scoped whitespace, indexed files against working files and syntax passed.

Read AGENTS and imports, other builders, reviewer and both review guides, security and input, bugs, game design, tests, code shape, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked wateragain, roomread, goldroom, oldread, wetread, nextmeal, redline and napread with the food, lesson, banner, interruption and control rules. Reused roomread's human routes and helper chain. Node 24.22.3, real key and touch handlers, real Chatter, inert recipients, memory records and offline Online.tick and Online.apply on guest Orange with independent host steering. No real storage, display, browser, rendering, audio output, live game, connection, AI play, studies, timing tests, suites, gates, dependency changes, game edits beyond patch replay, commits or publication.
