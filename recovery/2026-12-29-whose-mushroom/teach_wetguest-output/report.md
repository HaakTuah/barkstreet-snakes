# A guest’s wet mushroom

The missing lesson and its missing space reservation are fixed on the paired boards. All existing holds remain. This is a local candidate for independent review.

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c has tree 540abe9b561eacc56774fbebe7224e378109a5d1. The supplied wakeread patch gave parent tree 9fca69512e97296b7845c73aa40d435a530e60f2. Apply fix.patch there for game/lessons.js alone, or whole.patch to main. Each gives tree a7b97444f6ce10e74251b26aae9833ba2a8eb052.

## Cause and decision

On the parent, wakeread --wet-only recorded four local-only credits. Adding --fixed failed for seat 1 at move 21. After an incoming shot and a stun, Right on waking left a wet mushroom at (19,0). The guest got no explanation before crossing it on 23. The host knows the owner through spitBy. The guest’s food has no such field, so wet and keepClear both missed the match. A shared deadline and strength alone can belong to two players at once.

The existing personal guest meal record now holds the matched food reference in memory. A spat from the learner with no hit must name a real landing. The mushroom’s position, strength and wet deadline must agree. The engine lands the shot before advancing the tick, hence the one tick adjustment. The next cheek takes nine ticks, long enough that there is only one wet shot to follow. Each new food list needs a fresh match. Eating the mushroom ends the trace, and a knock follows the destination the bird supplied. A deadline, a tile or an incoming shot alone earns nothing.

The lesson and placement now share the ownership test. The match is maintained before priority decisions, so a busy voice can still use it later. The existing placement callback alone credits a line. A reading already started can finish after drying. There is no added saved or transmitted field and no change to controls, rules, timers, words, first crash or death.

## Reproduction and checks

Run node ../teach_wetguest-output/check.mjs from the checkout under Node 24.22.3. It uses the aimreply and pressjoin2 fixture code for game listeners, real Chatter with inert recipients and in-memory receipts, local seat 0 and offline Online.tick and Online.apply for seat 1. Two humans follow the same routes on paired boards. Aiming has two previous credits and the crash rule has already been told.

- Take the mushroom on move 1. Queue Up and Left together, turn Down for 5 and Right for 7. After 9 queue Up and Right. The shot still flies from (9,11) to (14,11) on 12. With two simultaneous shots, both at strength four and wet until 17, each learner reserves only their own wet tile plus any adjacent food. With the other player’s shot alone neither learner gets a wet line.
- At the landing an apple rolls the shot to (14,12). With a blocked slot the lesson can start on 13. In open lanes a slot first clear on 16 can earn the second credit. First clear on 17 earns nothing. Two previous credits suppress another lesson and still keep the mushroom clear.
- A rival eats the shot immediately, or on 13 just as the blocked slot opens. In one route only the rival’s own equally fresh shot survives on (14,9). Another route sends the swallowed mushroom back at strength five on 24, rolling off food at (14,10) to (14,11), the old tile. Neither earns the learner any credit. An initial return aimed at (14,12) missed the intended roll because the rival had eaten that apple on approach. The final path checks the actual roll. An isolated harness trial also failed to load a nested module, so the final check ran directly.

The parent failed on the guest’s reservation at move 12 before the rival ate the shot. The final check passed 20 pairs covering keys and touch. It checks actual host ownership, pending turns, current reservations, bubble, personal live text, log, round mark and device tally. Both patch round trips, exact patch comparisons, scoped whitespace, working copy agreement and syntax passed. Function shape was read by hand.

The following companion checks passed unchanged. Wakeread --fixed covered four unopposed and 24 combined pairs including the urgent warning at three. Aimreply --fixed covered 36 wake and 32 landing pairs. Clearstun passed 14 pairs, quietspend 20 openings, gofruit --fixed 66 paths, warmbank 48 pairs and twomouth --wide 40 paths. The earlier general Go concern and reported gaps outside this lesson remain open.

## Readings and limits

Read AGENTS and its imports, other builders, builder and review guides, tools, security and input, bugs, game design, tests, code shape and voice. Used the teaching entry, handoff 249–275, design 30 on personal lessons and relevant rules in 04, 38 and 40. Checked the named gameplay, lesson, input, Chatter, food and step paths and the supplied paired evidence.

The knock path follows the engine order by inspection. No staged bird strike was used. These checks use same-step input, synthetic 360 square boards, 182 by 40 text boxes and a synthetic obstruction. They do not establish real fit, perception, network delivery or behavior after a missed event. No live play, browser, rendering, audio, real storage, AI decisions, network play, studies, timing measurements, dependencies, project suites or gates, commits, delegation or publication.
