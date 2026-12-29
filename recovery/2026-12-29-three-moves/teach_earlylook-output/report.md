# First cue for a two-press crossing

Teaching entry 4, step 3. P2 only. All holds remain.

The joined patch on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c yielded tree 5be80f90316c2c63c26e6180dfc09cd42103f7fc. Apply fix.patch there for tree 3641247f69aef07018f65a09d769e3e9467da970. Reverse and forward index applications verified both trees. Only game/lessons.js and the Leap now lesson in design 40 change.

## Readings taken

A four-tick slot can miss the crossing or first teach it one move from impact. Use the flier's fixed landing distance for the first offer. With three moves left a player can crawl once, press, crawl, then press again. With two moves left the same jump can work, but the first press must come before the next move to leave a separate move for the second. Waiting one more crawl would force both presses into one interval.

Give up some opportunities to preserve that extra crawl. If placement or news costs the first slot, or a turn first lines up the crossing two moves out, save the lesson for another crossing. A line that actually showed can continue through two and one while the example still works. The original checks of news, placement, control, path and interruptions still apply. A changed landing may cut the example short. No guarantee of reading or reaction time.

## Fixed human moves

Node 24.22.3. On the joined tree check.mjs failed at tick 41 with no first cue. On the increment it passed for takeoff ticks 40 through 43 on keyboard and touch. Both players approached (11,9). One press left the player stunned at (10,9). Two cleared the landing while the other player came down. After one unprompted crawl, pressing on successive moves landed the player at (14,9).

The check also covers the first alignment at two or one, news before request or placement then cleared, placement blocked through two, same-move release, a previously placed line returning, turns before and after placement, a lost landing, last life and hunger. It checks the visible words, control, live announcement, log and round and device counts. The adapter comes from leapnow. A first trial with a short flight over holes dropped the other player into a hole on collision. The final check uses turns to vary first alignment on the same open crossing.

The unchanged jumpjoin, leapnow and island checks passed. Unchanged jumpwatch passed on the joined tree. On this increment its default mode reproduced the separate P1 landing defect, then failed at line 248. It expects silence at tick 41 until tick 43. The new check proves the earlier cue works and stays truthful on this board. No original checks changed. P1 remains for the separate landing fix. Syntax and scoped whitespace checks passed.

Read the project instructions and imports, other builders, security and input, bugs, tests, code shape, game design, teaching queue and handoff, designs 09 and 30 and the jump passages in 40. Consulted the supplied joined, island, leapnow and jumpwatch evidence and the game lesson, banner, Chatter, powers, input, setup and tuning paths.

Seeded human moves, real input listeners and Chatter with inert recipients and synthetic geometry, clock and device records. No live game, browser, screen fit or guest checks, rendering, sound, real storage, AI decisions, network play, studies, timing tests, dependencies, suites, gates, helper sessions, commits or publication.
