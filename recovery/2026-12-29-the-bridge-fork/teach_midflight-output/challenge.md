# Can a jump cost the last meal?

Teaching entry 4, step 3. All holds remain.

Stance: adversarial.
Severity: no finding in scope.
Score: 10/10 for this challenge.

I tried to make islandHop, leapNow and leapNothing spend their teaching turns on a jump that the engine accepts immediately but the player cannot afford to finish. Each key was useful at three when fed and ready. None appeared in the dangerous cases. No fix or separate --fixed expectation is needed.

## Reproduction

On main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with the earlylook2 cumulative patch, the index tree was e3efdff9145a881df6e3c7e0e7e99ed6f23886b5. From that checkout run `node ../teach_midflight-output/check.mjs` with Node 24.22.3. Syntax and the fixed check passed.

Face right at (15,7) with an apple directly below. Use three holes ahead for the island, a human flier three moves from (18,7) for the crossing, or let one request expire after six crawls on open ground. Press once for the island, twice for either open jump. Repeat by turning down instead. In the pocket, jump out after eating. Both keyboard and touch used the actual input handlers.

- At three with 5,800 ms of stamina, each cue, binding, log entry, announcement and receipt appeared. Each jump landed on (19,7), then turned down. With 5,799 ms no jump started that move and no cue was spent. For the island that one millisecond was fatal.
- Set starvation one millisecond away with the spoken warning already heard. All three jumps started when deliberately requested without a prompt. Each snake starved on the second airborne move. Down ate the apple and survived that deadline.
- Crawl through fire with the ordinary lesson learned twice. Start at four or five, lose one on the approach and face another bite on the second airborne move. At three a jump killed the snake in flight. At four it lost a segment in flight, landed and died of fire on the next bite on the straight run. Down took the apple before the bite. At three it survived that bite, and at four it also survived the next one after turning left. An earlier straight continuation after eating also died at the later bite, so the longer control specifies the turn. No jump cue or receipt in either burn case.

## Reading and limits

In game/lessons.js, jumpReady (799–803) checks the warning, controlWaits (224–226) and current affordability. The fire check uses the next scheduled bite even when the ordinary fire lesson is exhausted. Both crossing and expired-press lines recheck readiness before display (825–850). The engine pays stamina on takeoff, skips meals in flight and resolves hunger and fire separately. A successful jump at three spends stamina without shortening the snake.

Read AGENTS and its imports, other builders, reviewer and both review guidelines, input and security, bugs, tests, code shape, game design, teaching entry and handoff, designs 09, 30 and the jump sections of 40. Checked the lesson and banner decisions, movement, fire, food, stamina, tuning, Chatter and rules setup. Used the earlylook2 adapter with independent boards and assertions, plus the named takeoff and heatjoin reports and nearby fixture excerpts. No game edits or delegated helpers.

Fixed human moves, real engine and Chatter, inert recipients, synthetic positions and clock, in-memory records. These checks establish immediate control outcomes on the named boards. They do not establish reaction time, device fit, guest delivery, long-term survival or the best route. No live play, browser, renderer, audio, AI decisions, network play, real storage, studies, timing tests, suites, gates, commits or publication.
