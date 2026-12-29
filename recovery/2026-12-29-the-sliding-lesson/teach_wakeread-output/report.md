# Banked stamina, aiming and waking

Hold for a guest lesson discrepancy also present on the incoming tree. All existing holds remain. The candidate is the three supplied fixes together, with no further changes.

Main revision 626653aed2edf3842c4e19ae5f5fdf1189582b7c has tree 540abe9b561eacc56774fbebe7224e378109a5d1. From there the warmbank patch produced 81dd4e2a335a90b286ab18291118caab270c08a7. Aimturn produced bbc99011e57cf18437aebd67cdebb5c6797ea1ca, then clearstun produced 8e3e1294c34a87bd242f9503661c3ee478fc4dc0. Quietspend alone on warmbank gave 981643c479aa939a1a709928c37d74150e1a6660. Added after the other two it gave 9fca69512e97296b7845c73aa40d435a530e60f2. Use fix.patch on warmbank for game/lessons.js only, or whole.patch directly on main for the same candidate.

## New paired play

From the checkout run node ../teach_wakeread-output/check.mjs with Node 24.22.3. The check reuses aimreply and its pressjoin2 adapter. Both players are human, one with the keyboard or touch listeners and the other following a fixed route. It checks the engine, offline tick and apply, and Chatter placement, log, personal live recipient and memory-only receipts. Setup marks the crash rule as already told. The two golden apple rules have two prior credits.

- Move 1 takes a plain or golden apple at (2,0), banking 300 or 900. The other player takes a mushroom at (10,10). Tap twice or press Space twice for 2, then swipe or press Right for 3. The jump spends the bank. A refused dash on 6 replaced the bank line with silence on the parent if the refusal had been learned. On the union that reading stays live. A new refusal still gets its own line. The bubble can be temporarily hidden from 7.
- The shot on 10 interrupts either reading. Turn the other player left one move earlier to miss and the reading lasts until impact on 13. At (13,0) press Up then Right for 13. The shield can save three segments. Either way the stun clears the queue. The guest clears the same presses. With room first opening at 17 the reply lesson shows once, or stays silent after two prior credits.
- Down on waking fires at strength five from (13,1) and takes the other head at (13,3) from six to three. Right fires from (14,0) and misses. Enter Down then Right twice before 16 instead. Right remains committed on waking. Down on waking comes second and cannot change the shot. Neither screen spends a reply credit. On 21 a further crash at six leaves three and both explain the risk ahead of the wet mushroom. At eleven this crash leaves eight and exposes the guest omission below.

## Guest omission

Run with --wet-only on either warmbank or the union. Four pairs reproduce the difference without the second crash. Add --fixed to require both seats to teach. It fails for seat 1 on move 21 on both trees. The full check also accepts --fixed.

Keep the refusal fresh, give the reply two prior credits, let the other snake continue down after turning on 12 and choose Right on waking. The thrown mushroom lies at (19,0) on 21. Local speech, live text, log and one credit explain sliding over it. The guest has none. The learner crosses that same wet food on 23 without taking it. This is a missed personal rule under design 30, Your snake’s voice, and design 40, Mushrooms come back up.

The copied spat event names the learner and the landing tile. The food copy has slideUntil 26 and lacks spitBy. game/lessons.js wet requires spitBy even on a guest. keepClear also uses this test. The initial attempt to expect equal wet lines found this discrepancy after the second crash. An early unopposed route left no room below the head, so the sender now keeps moving down. A first refusal on 9 was already hidden, so the jump moved to 2 to make the refused press visible on 6. The extra injury at three was an unexpected outcome of the locked Down route and remains checked. No change to transmission or to this additional lesson is included.

## Other checks and limits

On warmbank, aimreply --fixed, lastaim --fixed, aimturn, clearstun, quietspend and seconddash --fixed failed. On the union they passed 36 wake and 32 landing pairs, 64 pairs with no late guest credits, 8 landing pairs, 14 crash and steering pairs, 20 openings and 96 opening paths respectively. Gofruit --fixed passed 66 paths, warmbank passed 48 pairs and redline passed 144 replays on both. Redline still observed gaps on 72–76, 80 and 82–84. The earlier general Go announcement concern remains unresolved.

The full new check passed in observation mode with four unopposed pairs and 24 combined pairs. Reversing fix.patch restored the parent and the move 6 failure. Reversing whole.patch restored main. Reapplication reproduced the candidate each way. Syntax, scoped whitespace, patch bytes and working copy agreement passed. Inspected changed function shape by hand.

Read AGENTS and imports, other builders, builder and review guides, security and input, tools, bugs, tests, code shape, game design, voice and copy, the teaching entry and handoff, design 30 on voice and relevant sections of 04, 38 and 40. Checked the supplied aiming, stun, spending, opening and warning evidence and gameplay, input, Chatter and lesson paths. I agree a silent refusal should leave a placed general lesson readable, while a fresh refusal, actual hurt and urgent advice retain priority.

No change beyond the union to rules, controls, words, timers, state, first crash or death. Pending guest turns remain estimates. Same-step presses and a synthetic 360 square with 182 by 40 text boxes at tick centers cannot establish network behavior, actual fit, reading speed or what a person heard. No live play, browser, renderer, audio output, real storage, AI decisions, network play, studies, timing measurements, dependencies, project suites, gates, commits, delegation or publication.
