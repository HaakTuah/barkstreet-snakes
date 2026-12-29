# A waiting place after six seconds

The jump advice now enters the queue on move 154 of the reported route. This resolves the admission failure. With normal fixture callbacks the player still has to choose on 155 without that advice. Even by the landing on 158 it has not appeared. All holds remain.

## Cause and judgment

At capacity the queue searched only for obsolete hunger. An expired refusal still occupied a place despite having no chance of being announced. In game/toasts.js the queue now looks first for that same obsolete warning, then for an expired lesson. It removes only enough to admit one offer and preserves the order of the rest. The same strict game-age comparison runs at admission and at the front. Exactly six seconds is still eligible. Expiry goes through the existing stale path without the skip callback.

I kept the original obsolete-first behavior when multiple places could be freed. A negative still() alone cannot give up a place. Ordinary hunger may become useful after growth while the urgent voice has yet to appear. A lesson following round news waits for its start while that news is ahead of it. Once first in line, it ages from its existing start, including any refresh by showToast. I checked the season, watcher and first-mark uses, the nap and note paths, and the ordinary warning's skip callback. There is no new global, timer, priority for speaking, lesson wording, rule, control, receipt, saved or shared field, first crash or death change.

## Playback

Run node ../teach_oldslot-output/check.mjs from the checkout with the adjacent redline harness, adding --before on wetslot. The parent passed the reproduction and failed the strict check on move 61. The patched tree passed 24 paths, six each with arrows and Space or swipes and taps on Green and guest Orange. Seed 7, normal season, four humans, chatter switched off with real Chatter local handling, watcher pinned at one second. The recipient leaves timer callbacks inert. Manual advances check eligibility, order and announcer writes only.

* Start from Go. Green takes Right 1, Down 10, Left 18. Orange takes Left 1, Up 2, Right 5, Up 8, Left 14. Continue Up 28, Right 36, Down 44, Left 52 and Up 60. Advance stamina on 2. Watcher news and its lesson queue on 9. Press Left again on 22 for a resting refusal. Hunger queues 37.
* Advance the headline on 10. Jump 55 or 56 with nothing ahead. On 60 the lesson is 5947 ms old and the three places are live. On 61 it is 6065 ms old and gives way to the jump. With the news still waiting on 61 or advanced on 59 before a jump expires on 64, the lesson stays. An exact 6000 ms comparison uses a detached copy of the live hunger entry alongside these adjacent real moves.
* Leave the headline waiting. Ask to dash on 13 instead, Down for Green and Up for Orange. Jump on 58 or 59. The refusal is still live on 63 and expires on 64. The queue skips past the pending watcher lesson to reclaim that refusal on 64. An earlier attempt on 12 fell within Green's turn guard and produced no refusal. The replay uses 13 and asserts the event in every path.
* Manual drain preserves each surviving line and announces the newly eligible jump last. No obsolete or expired line is read in that drain. No local voice or device credit arises on these paths. The queue never exceeds three waiting lessons.

Unmodified wetread reproduced 40 paths on the parent and --fixed failed there on the missing admission at 154. On this tree wetread --fixed passed 40, wetslot passed 32 crossings and 4 expiry controls, nextmeal --fixed passed 68, firstreturn 8 paired paths, snowsmall --fixed 56 pairs with no lost first tired dash, and twomouth 40. The wetread paths include delayed urgent placement, surviving and fatal choices and a genuinely full queue. A manual advance on 154 proves eligibility alone. A genuinely full queue can still drop a first lesson and the event selector can still mark it told.

## Revisions and limits

Node 24.22.3. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c has tree 540abe9b561eacc56774fbebe7224e378109a5d1. Wetslot whole.patch gave 02b44eba2102bb304c05696c2c1f68669c1fdbbb. Applying fix.patch there, or whole.patch on main, yielded f1a264fb42e0fc2478cc4034416937444be31227. Both patches reversed and reapplied with the index, matching their scoped diffs and trees. Working files matched the index. Scoped whitespace and JavaScript syntax passed.

Read AGENTS and imports, other builders, builder and both review guides, security and input, bugs, tests, shape and game design, the teaching entry and handoff and designs 04, 09, 30, 38 and 40. Checked wetread, wetslot, nextmeal, redline, firstreturn and related controls against the queue and actual selectors. Real keyboard and touch listeners, offline Online.tick and Online.apply, independent host inputs, inert recipients and memory-only records. No real game, browser, renderer, storage, emitted sound, connections, AI decisions, studies, timing tests, dependency changes, suites, gates, commit or publication. No claim of fit, delivery or comprehension.
