# Turning before the mushroom leaves

Entry 4, step 3. All holds remain. Apply fix.patch to a42426df4c846b70c6fe1bff4bc7e5190269673e. The staged result is 09b8686d0014209fe48c3cb76109589c1ee42304. Only game/lessons.js changes. I verified each parent and the independent mushroom tree before joining them.

## Decisions

One pass over the move records a mushroom swallowed or a shot received. The local player and launch tick identify it through landing. The real queue, stun, flight and launch deadline are checked again before the first placement. The words explain how turning works, so a line that began while steering could help can finish after launch. The reply teaches aiming in that round. Only the reply counter advances.

A warning that food is urgent at three takes priority, including with a wrap banner. A turn that can still aim the shot takes priority over an ordinary warning, the general warning about crashing at three, a refused dash or a banking lesson. An ordinary warning that has not yet spoken can return. The inherited golden refill and shield still get their pickup turn. A first wet landing yields to a visible aiming line. A blocked or expired chance spends no count.

## Fixed turns

The new check failed on the parent when the first dash attempt after exhaustion was refused. The crawl swallowed a mushroom and the voice offered the crash rule at three. The aim came as a banner. On the combined tree the voice explains aiming instead. No refusal is counted on that pickup.

- From (6,12) at length six a plain dash lands at (8,12). The refused dash carries the snake to (9,12) and shrinks it to three. At (16,12) the last useful Up sends a strength-four shot from (16,11) into the opposing head at (16,9), shortening seven to three. Down misses and leaves seven.
- On the hungry board the first dash gets the ordinary warning. The same refused dash and mushroom get the urgent warning at three. The full mouth passes food at (10,12). The starvation deadline falls on the launch move. Up before launch lets the snake eat at (16,10) and live. Down starves. Gold in place of food also restores the jump and gets the refill voice under a busy banner. These routes passed with and without an initial fit.
- An existing bank alone earns no new banking count. A preceding apple earns the bank line only when placed. With no fit before the mushroom on the first two boards, the bank gets its first count on the third, once aiming is learned. Across a single dash, gold before the mushroom refills and then allows aim, while a mushroom first leaves the gold untouched.

The unchanged mushroom check confirmed that two queued turns can lock the shot. With just one replaceable turn the correction hits. A hit during a jump gets its reply on landing with five turns left. Turning down fires back at strength five, reducing eight to three. Turning up leaves eight. It also covered ordinary and wrapped edges, waking, urgency, wet landings, guard conditions and first-two counts.

## Evidence and differences

Passed with Node 24.22.3 from the patched checkout.

    node ../teach_shotjoin-output/check.mjs
    node ../teach_spit2-output/check.mjs
    node ../teach_rations2-output/check.mjs
    node ../teach_foodread-output/check.mjs --fixed
    node ../teach_rests2-output/control.mjs --fixed
    node ../teach_rests2-output/control.mjs --fixed --reachable

The two control commands assume opposite answers for whether a head can reach a ring. Neither checks that geometry. Syntax, whitespace and incremental patch application passed.

The original rests2 check stops at line 161. It expects silence and no writes for a mushroom over an existing bank. I disagree with silence there. The new check requires aim and verifies no bank count. The original is unchanged and its later assertions did not run in that command. The older bite and ordinary hunger checks assume earlier banners. The earlier aiming challenge asserts defects. I read those originals without running them against changed expectations. The independent rest challenge lacks the ring predicate supplied in the two controls.

These checks use fixed human moves, seeded rules boards, synthetic clocks and boxes, and inert receivers. No live play, browser, renderer, audio, real storage, network play, AI decisions, studies, timing measures, project suites or gates. No claim about reading or reacting in time. The inherited golden refill can use a banner alongside shield speech and then lacks a personal log entry. A pickup or warning can interrupt a reading. No coach, guide, engine or new leaf work.

Readings taken include AGENTS and imports, other builders, floor privacy and input, security, bug, game and screen, tests, test writing, shape and text guidance, entry 4 and its handoff, designs 30 and 40, the supplied parent and challenge materials, and relevant player, input, lesson, banner, Chatter, tuning, rules setup and engine passages. The new check adapts the supplied mushroom fixture. No delegated helpers.
