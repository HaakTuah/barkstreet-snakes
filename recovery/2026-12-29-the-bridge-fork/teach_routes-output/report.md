# A jump or a moving bridge

Teaching entry 4, step 3. All holds remain.

- fix.patch takes the four jump lessons at 442d61e33990760b7317f273ae47a6c9575acc60 to b69560a71cd5c91a14edc5f430c71a3b9c00d1e5. This increment touches game/lessons.js, bridgeNear in game/banners.js and the Bridges lesson in design 40.
- whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to that same tree. Both round trips verified with the normal index. Also checked the separate moving bridge and incoming shot increments from 0c48eb41a41944ed94827305e7e8c93455f22b1e through c33ba8360de5a7ebf71c9ba921a495d7aba08529 to 3a81966c94044660a93efe9c5643458df595fbb1.

## Readings taken

The first combination delayed a jump cue by two moves when the bridge line was already visible. A blocked bridge allowed the cue immediately. The first repair let the cue through but it covered (9,10), the last segment to turn onto. A jump that works now can replace a bridge description or a missed jump explanation. The existing helper returns the nearby bridge cells so the pocket cue can keep both routes in sight. The bridge description still reserves all nearby holes. Warnings retain priority. Placement counts a reading. A visible bridge may be interrupted after just one move.

## Fixed human moves

At (8,11) the snake describes the bridge. At (9,11) a hole at (15,11) comes into reach. Shared news stays up and the jump key appears. A single press waits five moves, crosses the hole and lands at (16,11). Straight on without jumping the player dies boxed. Turning up at (9,11) reaches the last supporting segment at (9,10), then (9,9) as the tail advances to column 10. The turn retires the jump cue. A blocked first placement counts neither line. With a leaf at the fork, the dash warning stays unread through the crossing and speaks at (9,8) without a key.

Facing a bridge directly at (9,11), with four holes going up from (9,10), there is no jump cue. A single press from (9,12) or two presses from (9,11) give the landing refusal. With or without the attempt, the player crawls onto (9,10), turns right onto (10,10) then up to (10,9) just as the support leaves. Both inputs use their real event listeners.

## Verification and limits

Node 24.22.3 passed check.mjs and unchanged jumpjoin2, jumpjoin, island, leapnow, takeoff, crossing, crossing2, incoming, crosscheck --fixed, choiceread2 --fixed --expiry --expiry-fixed, crossplay3, crossplay2, crossplay and expire. Crossplay locates a fixture boundary by the opening words of a comment. Restored those words after the first run could not extract it. Syntax and scoped whitespace passed.

Read the project imports, other builders, input and project security, bugs, game design, tests and code shape, the teaching entry and handoff, designs 09 and 30 and the moves in 40. Consulted the assigned patches, reports, challenges and fixtures, relevant lesson, banner, Chatter, input, tuning, setup and movement paths. Adapted the jumpjoin2 fixture with real Chatter, inert recipients, synthetic clock and geometry and in-memory receipts. No helpers, live game, browser, rendering, actual storage, audio, game network, AI decisions, studies, measurements, dependencies, suites, gates, commits or publication.

The edge landing dead end and earliest flier cue remain separate. Device readability, reaction time and guest delivery remain unverified.
