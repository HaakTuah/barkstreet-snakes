# When the bridge is the way out

Teaching entry 4, step 3. All holds remain.

- fix.patch takes the bridge and incoming shot tree b69560a71cd5c91a14edc5f430c71a3b9c00d1e5 to d80b4bc3312314c9d8eccf6e411dcd0578e72a8e. The only changes are the supplied lesson code in game/lessons.js and a sentence about the flier cue in design 40.
- whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to the same tree. Verified both index round trips. Verified the separate route from 442d61e33990760b7317f273ae47a6c9575acc60 through 7c8bf33c346a71285d57e4d21094138adff102d1 to e3efdff9145a881df6e3c7e0e7e99ed6f23886b5. Both increments applied in order on the bridge tree without conflicts.

## Readings taken

The pocket jump, flier crossing and two presses on bare bark each need a crawl off the landing. The flier lesson starts three moves out. A missed first placement cannot start it at the last moment. A visible line can continue only while the current jump works. The missed press explanation, urgent warnings, bridge placement and incoming shot guard are unchanged.

## One choice

On the bridge tree the new check spent the island lesson on a dead end. At (9,11) a single press can clear the hole at (15,11). It lands on bark at (16,11), with four holes ahead, above and below, and the neck behind. Down then costs the round. Turning up at the fork puts the player on the moving tail at (9,10) instead. The next move reaches (9,9) as that tail leaves.

With the combined patch the player hears the bridge lesson and sees no key, even when its first placement was blocked. Opening just (16,12) gives the player the jump lesson and its control instead. The same press and turn now succeed. A blocked bridge gets no receipt in this case. Shared news remains visible. The fixture uses fixed human moves, actual keyboard and touch listeners and Chatter, a synthetic clock and boxes, inert recipients and in-memory receipts.

## Verification and limits

Read the supplied wayout2 and earlylook2 reports, patches and checks, jumpwatch findings and fixed cases, relevant move and landing paths, design 40 and the previous project, security, shape, tests, game design and teaching readings. Adapted the earlier routes fixture. No helpers, real game, device, rendering, audio, real storage, AI decisions, network play, studies, timing measurements, dependencies, suites, gates, commits or publication. One open cell can become occupied later. Device fit, reaction time and guest delivery remain unverified.

Node 24.22.3 passed check.mjs and 20 unchanged checks. These were routes, jumpwatch --fixed, wayout, wayout2, earlylook, earlylook2, jumpjoin2, jumpjoin, island, leapnow, takeoff, crossing, crossing2, incoming, crosscheck --fixed, choiceread2 --fixed --expiry --expiry-fixed, crossplay3, crossplay2, crossplay and expire. Syntax and scoped whitespace passed.
