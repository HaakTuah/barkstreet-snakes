# The first crossing and the next landing

Teaching entry 4, step 3. All holds remain.

- fix.patch takes 7c8bf33c346a71285d57e4d21094138adff102d1 to e3efdff9145a881df6e3c7e0e7e99ed6f23886b5.
- whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to that same result. Both reverse and forward index applications verified the exact trees. Syntax and scoped whitespace passed. Earlier outputs are intact.

## Readings taken

The earlier timing patch no longer applied directly. The later jump code moved the decision into Lessons.crossing and now uses its result to decide whether to explain a missed jump. I changed only its four-tick test and the corresponding sentence in design 40. The exit check and explanation order stand.

Start a new line three moves out, when the full approach is visible. On open log that leaves one crawl before two presses on successive moves. At two the first press must come before the next move to keep the presses separate. If blocked, save the line for another crossing. A placed line can continue at two and one only while the current jump works. Three moves describe the distance to the crossing. A delay can change the landing and make the jump unsafe earlier.

## Combined moves

On the starting tree the new check failed with a missing cue at tick 41 after takeoff at tick 40. With the change, all four phases passed on keyboard and touch. On the last column, holes run four cells above and below (23,9). A press expires on the move a second player takes off, or two moves earlier.

From (18,9), two fresh presses clear the crossing and land at (22,9). A turn down works. After one crawl, the same presses land at (23,9), followed by boxed death. The key disappears before that jump. With only (23,10) open it stays, and the turn works. A first offer at (19,9) needs that opening too. A blocked placement or intervening news spends nothing and never introduces a late key. A prior bare bark explanation keeps its receipt and leaves no stale key.

Read the supplied wayout2 report, patch and check, nearby wayout, takeoff and jumpjoin2 checks and integrated jump code and design 40 alongside the earlier project instructions, security, bug, design, test, shape and teaching readings. The adapter comes from earlylook. Fixed human moves through actual listeners, engine and Chatter used synthetic boxes and time, inert recipients and in-memory receipts. No live play, browser, rendering, audio, real storage, AI decisions, network play, studies, timing tests, dependencies, suites, gates, helper sessions, commits or publication. Reading time, device fit and guest delivery remain unverified.

Node 24.22.3 passed check.mjs and the unchanged jumpwatch --fixed, jumpjoin2, wayout, wayout2, takeoff, island, leapnow, jumpjoin and earlylook fixtures. Jumpwatch's default mode records the old cadence. Its --fixed mode checks the repaired landings and both press outcomes. Earlylook checks the actual first appearance on each phase, including the opportunity that default mode expects to miss.
