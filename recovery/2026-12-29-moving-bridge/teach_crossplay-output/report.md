# A cut on takeoff and the refill after landing

Teaching entry 4, step 3. All holds remain. The increment in fix.patch takes 7552debc4de525fe1b7aef1e6858bd26f49a9b9d to e69f7f9cb8f7e37721d94799a002b0185c4ccf0b. The cumulative whole.patch takes 626653aed2edf3842c4e19ae5f5fdf1189582b7c to the same tree. Verified both forward index applications, reverse applicability, syntax and whitespace. Only game/lessons.js and the related lesson passages of design 40 changed in this increment.

Verified choices2 on pinned main and wings on both2, from 394811fa3ca73119d6bd0d93a780eb673b41fa56 to a7fe3560cc10e5afbfce94d488eb38a32379a3b3. Combined the two lesson paths, retaining the hold for a personal loss and checking ownership of the exact Chatter offer before recording a placement. Dropped superseded banners, kept repeat cut news. The size of the log comes from TUNE.GRID throughout the lesson checks. The engine’s GRID aliases that value.

## Readings taken

- A fresh loss on takeoff can cut through the part of a body still on the ground. A first warning at three gets its chance to show even if the first placement is blocked. Then a contested landing can take the voice. In the first combination the ring line displaced the warning at three.
- A later cut can be worth explaining even while the first golden dash line is still up. The first combination kept explaining fires on the next successful cut. A real cut now interrupts that general explanation through the existing stamina interruption marker.
- A golden apple’s shield can last through an interruption. With shared news up, a displaced, unheard refill keeps priority over an older duration or count while that shield still holds. In the initial merge an 11-second wrap duration grabbed the voice on landing. A fresh power and returning edges keep their separate priority.

## Fixed moves

Run check.mjs from the patched checkout on Node 24.22.3. It uses the wings fixture with the two pure distance functions from landing, fixed human moves, real engine steps, swipe handling and Chatter placement, synthetic time and boxes, in-memory receipts and inert recipients.

- From (4,11), pick up the wrap at (5,11), dash to the golden apple at (8,11) and jump the two holes while both pickup explanations have yet to fit. A runner reaches (14,11). Down on the final turn takes food at (13,12). The displaced refill gets a new offer before the old wrap duration. Delivering the first callback after displacement and again during the replacement gave no receipt. Placing the new offer counted once. The duration returned with the remaining seconds. Late callbacks simulate a stale delivery, without a claim that the display makes one.
- From (7,11), crawl once. At takeoff the third player dashes down at (5,11), cutting away three. At three the first warning still wins after a failed placement. In the hunger case the last turn Up lands on food at (13,10), straight hits the runner and Down starves. With fire at (8,11) the burn kills before landing. The fire warning came first. Without either danger, the warning about crashing at three came first.
- A golden dash from (5,9) douses a fire. The next cuts another snake at (9,9) and reaches (11,9). The fresh cut shows whether or not the first line fit. Neither goes in the banner.
- From (17,9), jump twice and arm a dash for landing at (21,9). A plain landing or jump-only spill lets the dash reach (23,9). A leaf or spilled dash makes the third cell fatal, so the reminder stays away. Turning Down instead lives. The separate risk that a pickup can expire before landing, weakening the cut, remains for the assigned follow-up. No change here to pickup expiry or thickness.

## Checks and conflicts

The new check passed in both input modes. Sixteen earlier invocations passed unchanged. They were wings, airjoin, landing, dashfire, choices2, both, both2, bothread --fixed, heatjoin, shotjoin2, shottrial --fixed, gains2, rations2, goldjoin2 cue.mjs, bothread shot.mjs and bothread bank.mjs --fixed --reachable.

Two unchanged checks stopped in the initial integration. Originals left intact.

- Choices line 371 expects a generic golden dash banner alongside the cut. The cut has the voice and there is no such banner. Its line 418 expects repeat cut news to queue behind that banner. The news actually shows immediately. A separate stream of the fixture asserting no announcement and checking the shown news in bannerLog, with the two landing distance functions supplied to its local input harness, passed through the final turn and cut checks.
- Gainsread --fixed line 245 expects a reminder while another head can contest the dash at (13,9). This earlier conflict remains. Choices2 checks both the fatal contest and the working reminder with the other head moved further away.

Read AGENTS and imports, other builders, reviewer and review guidelines, floor privacy and input, SECURITY, bugs, game design, tests, test writing, shape, player text and voice guides, teaching entry and queue section, designs 30 and 40, choices and choices2, airjoin, wings and bothread reports or challenge, supplied patches and selected fixed checks. Traced lessons, banners, core, input, toast, Chatter, setup, tuning and engine movement, food and dash passages. No real game, browser, rendering, audio, AI choices, real storage, network play, studies, timing measurements, dependencies, suites, gates, commits, publication or helper sessions. Actual fit, player comprehension and guest delivery remain unverified.
