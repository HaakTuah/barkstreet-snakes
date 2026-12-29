# A fresh jump after the wait

Teaching entry 4, step 3. All holds remain. This increment changes game/lessons.js and the waiting lesson of design 40.

- fix.patch takes 5be80f90316c2c63c26e6180dfc09cd42103f7fc to 442d61e33990760b7317f273ae47a6c9575acc60.
- whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to that same tree. Verified both forward index applications and reverse applicability. The original takeoff increment applied on 0c48eb41a41944ed94827305e7e8c93455f22b1e gave 47e9f3ac7fb0001d78544e15d991fc26fff413a9. Previous outputs remain intact.

## Readings taken

The first combination put the explanation after the crossing offer. It missed a crossing when “Too soon” had appeared a move earlier. Chatter still held those words when one new press could now carry the player out of the pocket. A useful crossing now takes precedence on the expiry move and may interrupt a missed jump explanation. The control and pickup guards stay shared. An explanation waits behind current warnings and suppresses the routine dash reminder.

Another check caught the bare bark control continuing after a turn that was already complete by the next placement. The explanation now checks the original direction as well as queued input. The shared jump checks cover readiness and priorities. The expiry, current route and first placement are checked separately, splitting the takeoff function that exceeded the branch limit. I kept the joined candidate’s plain jump restriction. A held golden jump can fly on beyond the landing.

## Evidence

- Press from (7,9) inside a pocket with a hole at (20,9). After five moves the press is still armed. At (13,9) it has expired and a new press would still be early. At (14,9) the island cue replaces that explanation. One press reaches (21,9), then Down reaches (21,10). With the first placement blocked the explanation stays unspent and the island cue still counts. Shared news stays up.
- With the hole at (19,9), a new press works on the expiry move itself. Blocked placement counts neither lesson. On the first opening the island cue alone counts. Pressing lands at (20,9).
- From (4,9) on open log, turn Down and press again at (9,9) while the jump still waits. It goes at once and lands at (9,13). With an extra clear move the original press expires at (10,9). The bare bark cue shares the screen with news. A turn reaches (10,10) and removes that cue even without an intermediate placement. One new press waits. A second takes the player to (10,14).

Node 24.22.3 passed check.mjs and unchanged jumpjoin, takeoff, leapnow, island, crossplay3, crossplay2, crossplay, choices2, expire and choiceread2 --fixed --expiry --expiry-fixed. Syntax and scoped whitespace passed. The check adapts the takeoff fixture with fixed human moves on keyboard and touch, real input handlers, engine and Chatter, inert recipients, synthetic boxes and clock, and in-memory receipts.

Read the supplied takeoff changes, report and fixtures, current jump, banner, Chatter and control paths and tuning with the earlier project, security, test, shape and teaching readings. The separately reported boxed landing at the last column remains outside this increment. Readability, fit and guest delivery are unverified. No engine, query, global or storage change. No live game, browser, rendering, audio, AI decisions, real storage, network play, studies, timing measurements, dependencies, suites, gates, helpers, commits or publication.
