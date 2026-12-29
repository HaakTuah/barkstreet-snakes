# A jump lesson takes the shield's place

Stance: adversarial.

**8/10. P1 on the smaller proposal.** Allowing an expired refusal to give way on 154 costs the player a first shield explanation that the parent actually announces on 238 or 244. All holds remain.

## Where the change matters

In game/toasts.js 215–227, the refusal is too old to show on 154. Oldslot removes it then, letting “Too early: a jump waits 5 moves, then gives up.” in. On wetslot it stays until the next scheduled advance. The queue refuses “Too early” there and the stale refusal leaves on 164 touch or 170 keys. That frees a place before the next pickup.

The words in game/lessons.js 428–431 and design 40, “The plain jump hops islands”, match the expiry of the press on 149. A hurdle is in range on 154 but the press has run out. The words explain the five-move window. They do not say the new press failed. The selector at 221–226 makes no later test of the player’s jump. I found no naturally late misleading announcement on either path. Even if a human could have used this advice immediately, the normal callbacks cannot reach it before the decision on 155. At the actual advance it has expired.

On 192 Green takes the golden apple at (23,20). The waiting lessons are aiming (5754 ms), wet (4482 ms) and the missed jump (4367 ms). All three are genuinely within six seconds. The first shield explanation drops, yet game/lessons.js 320 marks it told. The same happens on 193 to guest Orange at (19,9) and on 194 to Green. An extra column west and back takes two moves. On 195 Orange and 196 Green the aiming lesson is old enough to free a place and the shield explanation comes through.

With only normal callbacks, “It’s down to Peach and you.” shows on 164 touch or 170 keys, followed by “Golden hour: golden apples are ripening.” on 201 or 207. On 238 or 244 all three older lessons expire unheard on the affected paths. Wetslot reaches the announcer with “Golden apple: full stamina and a shield for one bump.” on that move, before its own six-second limit and with shield and spare stamina still active. Oldslot never does. This is a new loss even though the queue really was full at the pickup. A late shield lesson still serves a decision. On 270 Orange or 272 Green, turn Up at the edge to keep the shield or keep going to spend it. The latter causes a stun, takes no segments and leaves all six. The moves and outcomes are identical on both proposals.

Turning around Peach instead of jumping produces the same loss. On this control, advancing by hand on 158 confirms the missed jump lesson can still follow aim and wet in order. That checks eligibility alone. Dropping the feedback only after a successful jump would miss this control. The shield lesson is the player's first explanation of a pickup they still hold. Preserve the earlier admission, the cap and history of announcements when deciding how a pickup can reach the player. No change in formal priorities assumed.

Rule: docs/design/30-teaching-by-showing.md, Your snake’s voice, How long, and docs/design/04-food-and-the-world.md, The golden apple’s worth
Job: unforeseen

## Replay

Run `node ../teach_oldread-output/check.mjs --before` from the parent checkout, omit the flag on oldslot, and use `--fixed` for the same shield announcement while retaining admission on 154. Add `--trace` to see ages and fates. The adjacent wetread, nextmeal and redline checks supply the keyboard and touch listeners, offline Online.tick and Online.apply, independent host steering, inert recipients, real Chatter and memory-only receipts.

* Seed 7, normal season, four people from Go. Follow wetread’s refusal on 99 route through the apple on 102, hunger 140, aim 142 and jump press 149. In Orange’s game Peach turns Down 140, remains headed Down on 142, then Right 150 and Down 152, leaving the golden apple for Orange. Peach goes Right 155 and Down 156 in both games.
* Jump again with Space or a tap on 155, pass over the wet mushroom, leap over Peach on 156, land on (21,16) on 158 and go Up 160. Alternatively omit this second press and take Up 156, Right 159, Up 163. The routes meet at (22,12) on 163.
* Green turns Left 168, Down 174, Right 186. Orange turns Left 173, Down 182, Right 188. The rest of the turns around the board and the paired edge choices are in the replay. No state changes to set up the pickup. An initial Orange attempt missed because Peach ate the golden apple. A turn on 141 took a mushroom instead. Two tighter detours lost to Peach’s body on 157. Later controls needed to rejoin at the same row after moving the pickup back. A draft incorrectly expected the normal 170 advance after manually draining at 158.

## Verification and limits

Node 24.22.3, main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Wetslot tree 02b44eba2102bb304c05696c2c1f68669c1fdbbb, oldslot tree f1a264fb42e0fc2478cc4034416937444be31227. Indexed whole patches reversed and reapplied. Scoped whitespace, index agreement and syntax of lessons, toasts and replay checked. Both observed runs passed 22 paths. Oldslot with --fixed failed the first keyboard path, missing the shield explanation on 244.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, shape, game design, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Compared the two patches, wetread, oldslot, wetslot, nextmeal and redline evidence with the gameplay rules, selectors, input and queue. No product edit, live play, timing test, browser, rendering, real storage, emitted sound, connection, AI decisions, studies, dependency changes, suites, gates, commit or publication. A deterministic sequence of game steps and callback writes proves eligibility and the engine consequences. No claim of actual reading or comprehension.
