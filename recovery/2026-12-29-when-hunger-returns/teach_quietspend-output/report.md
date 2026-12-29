# Teaching entry 4, step 3 · A repeated refusal during the bank lesson

All holds remain. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus the warmbank whole patch gave tree 81dd4e2a335a90b286ab18291118caab270c08a7. Apply fix.patch there to get 981643c479aa939a1a709928c37d74150e1a6660. Only game/lessons.js changes.

## Why the line vanished

A refused power ended a placed explanation before the game decided whether it had anything to say. The earlier fix preserved every refusal. I agree with the seconddash objection. A refusal that teaches nothing leaves the general lesson true, even when the player spent the bank. Under design 30 lines 174–186 the player should get the remainder of the original reading.

Every refusal still interrupts ordinary stamina offers and an unseen bank offer. A refusal interrupts an already placed bank reading only when the game has an eligible refusal line. The interruption happens before offering that line, so even a fresh blocked refusal gets its chance. Hits, cuts, pickups, warning priority, the positive balance needed before first placement and shared stamina keep their existing rules. No change to controls, aim, Go, general announcements, durations, wording, first crash, death, game rules, saved fields or transmitted fields.

## Reproduction and results

Run node ../teach_quietspend-output/check.mjs from the candidate beside the unchanged seconddash fixture, with Node 24.22.3. The incoming tree failed on move 9. All 20 openings passed after the change. Patch reversal reproduced that failure, reapplication restored the stated tree and pass. JavaScript syntax, scoped whitespace, patch bytes and working copy agreement passed. Function shape checked by hand.

* Four human seats. Use seed 552 for seat 0 or 1578 for seat 1, keyboard and touch. Eat on move 1. Double press Space or tap twice on 5. Press or swipe ahead on 6 during flight. The request is refused on 9 for resting. Turn down on 31 to miss the next apple. The fixture has the full turns for all seats.
* On the first two starts leave no room through 4. The jump spends the 300 before placement and the bank gets no credit. The refusal earns one credit each start. Then let the bank fit from 3. It first shows at about 460 game milliseconds. The same refusal at about 1,179 left a blank before the fix. Now the reading lasts through 35 and expires on 36, 3,900 game milliseconds from placement.
* On the second reading press down again on 35. The dash still costs too much entering 34 and is available entering 35. The plain dash goes and the fresh shared-stamina explanation replaces the reading. A third start gets no bank line. The fixture checks events, actual ability, bank, line, log, personal live text and device receipts. In development a rival reached the edge on 35, so that player turns up there. The first draft also omitted the earned shared-stamina credit from the next start’s expected record. The final check requires it.
* Seconddash reproduced the original problem before the fix and failed with --fixed. Its 96 openings passed with --fixed afterward. Unchanged finishbank (32), gofruit --fixed (66), firemeal (12 pairs plus shield alternatives), shieldfood --fixed (42 pairs), warmbank (48 pairs), redline (144) and firstdash passed before and after. Shieldfood still reports 12 silent screens in its separate shielded stun case. The inherited Go delivery concern in seconddash is outside this fix.

## Readings and limits

Read AGENTS and imports, other builders, builder and review guides, security and input, bugs, tests, code shape, game design, teaching entry and handoff, designs 09 and 30 and relevant rules of 04, 38 and 40. Traced lessons and Chatter placement through the engine and sibling fixtures. No further issue confirmed within this scope.

These are scripted openings carrying memory-only receipts across starts, using real keyboard and touch listeners, engine moves, offline tick and apply, Chatter and inert recipients. The synthetic layout and game clock check decisions only. No live play, browser, renderer, real storage, sound output, AI decisions, network play, studies, timing measurements, dependencies, suites, gates, commits, delegation or publication.
