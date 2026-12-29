# Hunger voice integration challenge

Hold the two supplied patches as tested on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The completed meal can produce a new plea for food. A later obstruction can also shorten the actual reading time.

Run `node ../teach_join-output/check.mjs` from the combined checkout using Node 24.22.3. The first four lines summarize assertions. The final three print observations so a changed result on a correction is visible. Treat the observations as part of the review even when the process succeeds.

## Findings

**Blocking. The completed meal can issue a new voice and alarm.** In snow with one growth pending, set the snake's last meal to tick 430, the game to tick 431, the length to three, the meal time to 50000 and the announcement time to 50180. The real hunger function still returns below one. The combined patch recorded one line and one alarm instead of zero of each. In engine/step.js at 345–349 eating runs first and at 387 the tick advances. By game/core.js at 459 the equal-tick comparison in game/lessons.js at 49 misses the meal. The alarm at 37 happens before that comparison. Check the completed move before offering or sounding the warning. This agrees with the independent move challenge.

Job: asked

**Reading time is short after an interruption.** I count this as blocking if a valid line should remain readable for its specified duration, as I read design 30, step 2. At (11,11) facing right, a 124 by 36 box fits on a 360 square. At 20 ms, adding three heads at (11,9), (11,13) and (8,11) hides it. At 920 ms it fits again. After 3901 ms it is gone, with only about 3001 ms visible. The first probe prints false. In chatter/talk.js at 372, 383 and 392 a hidden box keeps its original deadline. Pause the remaining hold across an obstruction while still honoring invalidation and urgent replacement. Avoid replaying the log or status on return. The initial wait before placement already works.

Job: asked

**Nonblocking overlap to track.** A low-length banner offered at 3000 ms remains eligible at 3100 ms, together with the hunger voice. The second probe prints true. Patched game/lessons.js at 109 checks length and life on the older banner. No new low-length banner is offered during the warning. This only proves concurrent eligibility in a partial migration. It does not establish that both were visible to a player.

Job: unforeseen

## What passed

- No warning at the strict threshold. With chatter off and no fit for 6000 simulated milliseconds the request stayed unspent. On release it appeared near the head, clear of the straight and queued paths. The log used the local name. One polite status update accompanied an aria-hidden bubble. No rival speech or bubble callback occurred. Toggling chatter preserved the lesson. It stayed through 3899 ms of unobstructed time and cleared by 3901 ms. Further requests did not repeat it.
- Death, automatic steering, growth, restored hunger time, changed food count or meal tick, spectator seat, changed round identity and explicit clearing each retired pending and displayed cues. No hidden request spent the round flag. Reset cleared the status and log, and the next round could teach again.
- Shrinking during an existing warning retired the ordinary banner, kept one alarm and allowed last-apple news. A first crash and a wrap warning each took priority on their own tick. An urgent request could displace a lower-priority request. An overlapping rival yielded, and a banner forced relocation without a second status update.

## Scope and evidence

The isolated checkout received only the supplied teach_say and teach_hunger patches. The named-file whitespace check passed. The Node helper uses the actual tuning, hunger math, player lookup, lesson rows, news and announcement dispatch, chatter export, teaching, reset, replay and layout. It uses invented snakes, fixed box measurements, an inert DOM, synthetic head centers and a controllable clock. Banner and alarm callbacks record requests. This checks status text and attributes only. No rendering, live screen-reader behavior, audio, timing measurement, storage, round, suite or gate was exercised.

Read the project instructions and imports, other-builder and review guidance, security and privacy rules, relevant bug, design, testing and shape guidance, teaching entry and design 30. Checked the named lesson, controller, round, banner, engine hunger, tick, tuning, chatter, style and markup sections plus the independent action challenge. No additional implementation changes.
