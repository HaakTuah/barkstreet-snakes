# The last turn before a mushroom shot

Apply fix.patch to warmbank tree 81dd4e2a335a90b286ab18291118caab270c08a7. The resulting tree is bbc99011e57cf18437aebd67cdebb5c6797ea1ca. The only change is in game/lessons.js, in canAim. All holds remain.

## Cause and scope

The guest’s copy clears the input queue on each tick. The bubble already keeps off locally observed turns, but aiming advice did not count them. With two queued turns and a single move left, the first turn is fixed. The player could spend a lesson after losing the chance to follow it.

When the ordinary queue is empty, canAim now reads guestTurns. The existing opportunity check runs again at first placement, including after a press between the tick and layout. A single replaceable turn stays eligible. A line already shown can finish reading. The direct and return shots share this check. Neither the stun rule nor the launch deadline changes.

I checked the related dash and jump decisions, which already guard against pending guest turns. Held-flight steering uses a field absent on the guest copy and is outside this change. There is no new tracking, saved data, wire data or control change. The guest observes presses and headings, with no confirmation from the host. A delayed turn can outlast the three unmatched ground opportunities. An unaccepted press can temporarily suppress advice.

## Evidence

Node 24.22.3, two human seats, real keyboard and touch listeners, game steps and offline tick and apply, real Chatter with inert recipients and memory-only records. The new replay uses the pressjoin2 helpers and the same 182 by 40 text box as lastaim on a synthetic 360 square. No conclusion about device fit, human reading time or network behavior.

* On the supplied tree, lastaim counted 16 late guest credits in 64 pairs. Its strict run failed on tick 8. With the fix, lastaim --fixed passed all 64 pairs with zero late credits. This covers both ways to get the mushroom, a change from miss to hit, input before placement and an existing reading through launch.
* Run node ../teach_aimturn-output/check.mjs from the checkout. Before the fix a guest logged and announced the locked line on landing at tick 8. After the fix all eight landing pairs pass. The learner eats at (6,1) and jumps from (9,1). Up and Right pressed in flight remain queued at (13,1). Down goes third, so the learner fires up from (13,0) and misses. With only Up queued, Down replaces it and the shot from (13,2) hits at (13,4), reducing seven segments to three. Without correction both miss. The check compares queues against actual movement and checks the log, live text, bubble, round flag and saved count.
* Unchanged pending2, pressjoin2, powerheard, warmbank (48 pairs) gofruit --fixed (66 paths) and redline (144 replays) passed. Redline still reported earlier gaps at moves 72–76, 80 and 82–84. Scoped whitespace, syntax, patch bytes, reapplication and working copy agreement passed. The ordinary index needed a stat refresh after reversing the working copy patch. Rechecked gofruit after reapplication. Inspected function shape by hand.

## Readings taken

AGENTS and imports, other builders, builder and reviewer, both review guides, security and input, bugs, tests, code shape, game design, voice and copy, teaching entry 4 and handoff, design 30 lines 174–186 and relevant rules in 04, 38 and 40. Traced the earlier aiming challenges, turn and jump examples, input, movement, board copy, lesson and Chatter paths. No other defect confirmed in this change.

No live play, browser, renderer, audio output, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, gates, commits, delegation or publication.
