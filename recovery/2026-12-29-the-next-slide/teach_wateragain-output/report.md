# A second chance to explain a slide

On the roomread keyboard route the waiting “Still wet” reaches the banner and announcer at 198 on Green and guest Orange. The head slides on 199. No manual advance there. The touch route needs one advance at 198. The first shield lesson still arrives on touch 238 and keyboard 244 before the edge decision on Orange 270 or Green 272. All holds remain.

## Cause and scope

Goldroom captured the first landing tick. The lesson was already offered, so each new landing passed the once-only selector without changing the tick. Now the waiting lesson checks for a fresh example before the news selectors run. The engine's spat event identifies the snake and supplies a landing cell, including on the guest. A launch, an off-board shot and another snake's landing cannot count. The latest such move starts the existing six-move slide window. Its first move is the landing, since announcements follow the step's increment. As on goldroom this measures the opportunity to teach the rule even if the mushroom moves or is taken.

The original queue entry retains its age and place. Only a waiting, never-shown entry can receive the callback. Showing removes it from the options kept for interruptions. A dry entry can still give way, a stale one still expires, and a skipped, dropped or read one gets no new offer. A dry first offer discarded before a later landing can therefore still leave the player untaught. That is the once-only boundary of this proposal. Ordinary hunger keeps its existing tests. No change to rules, controls, clocks, warnings, copy, first crash, death, saved or shared fields, or storage.

## Replays

Run node ../teach_wateragain-output/check.mjs from the checkout, adding --before for goldroom. Uses roomread's helpers and their adjacent oldread, wetread, nextmeal and redline sources. Seed 7, normal season, four people from Go. The added paths advance to the waiting offer by hand to test eligibility, ordering and announcements.

- Follow roomread's repeated swallow through 168. Go Up 169, Right 170, Down 171, Left 172. Left again 175 dashes to (11,10) on the last slide move with an empty mouth. Start reading at 170, 174 or 175 and the lesson comes once. At 175 it stays through 176. Start at 176 and it skips. Start at 158 or 169 and the later landing cannot duplicate the first reading or undo the skip. The queue on 170 still holds aim, wet and jump in order when all three are waiting.
- Peach eats ours on 157 and spits to (15,6) on 168, then slides on 170. Our turn at 169 skips. Our own shot over the edge on 168 also skips on 169. Both paths, like the dash, run on both seats and both inputs.
- Green dashes to the apple at (0,13) on 185, eats another mushroom at (1,20) on 193 and lands it on (6,12) at 204. At 205 the offer is about 5966 ms old and starts. At 206, about 6080 ms, the same wait goes stale even while sliding. Both inputs. A route missing the apple ran out of food and a turn toward the other edge ended on 157. Orange has different food positions, so I claim this age boundary only for Green. An early off-board test inherited Left at 166 and missed the intended shot. The explicit Up on that move gives the checked shot.

Roomread reproduced 40 parent paths. Its --fixed and my strict check each failed first on a missing announcement. My --before and final checks passed 36 each. Final roomread --fixed passed 40, goldroom 32, oldread --fixed 22, oldslot 24, wetread --fixed 40, wetslot 32 plus 4 expiry controls, nextmeal --fixed 68 and twomouth 40. Standalone redline failed identically on goldroom and this tree at its first plain Green keyboard path, expecting the three-line history including the earlier stamina and ordinary hunger voice lines. It saw an empty history. Those extra voice changes are outside this smaller proposal. No checks were edited.

## Revisions and limits

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Goldroom parent c6f92baa350ef0056f3b1534a62a1480ff2f8777. Result fd08d8fbd574ad11d3f5f294d58c46591d2c1204. Both scoped patches matched the index and reversed and reapplied to these trees. Scoped whitespace, working files against index and syntax passed.

Read AGENTS and imports, other builders, builder and both review guides, security, input, bugs, tests, code shape, game design, the teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked roomread, goldroom and earlier controls against the selectors, queue, movement, gameplay copies and food rules. Node 24.22.3, real keyboard and touch listeners, Chatter, inert recipients, memory-only records, offline Online.tick and Online.apply with separate host steering. No connection, live play, browser, real display, audio output, storage, rendering, AI play, studies, timing tests, dependencies, suites, gates, publication or commit. No claim about readability on screen or human comprehension.
