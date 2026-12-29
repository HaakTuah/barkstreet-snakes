# Personal golden mushroom and wrap warning

Standalone controller proposal on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The checkout is unchanged. No publication, wiring or change to the rules. All holds remain.

## Readings taken

- At the local eat event, freeze the total from the current deadline minus game time, rounded to the nearest second as in the existing lesson. The number describes the pickup, including any wrap already left. It never promises another twelve seconds. The cap and partial extension follow the deadline. “About” accounts for rounding and the post-tick observation. This is a snapshot, not an exact timer. An alternative if only the crossing rule is wanted is “I wrap to the opposite edge.” That loses the total.
- Keep the warning at the first tick with positive remaining time at or below WRAP_WARN_MS. “My wrap’s ending.” puts the change first and names the affected snake. There is no countdown to go stale, advice to turn into a hazard or promise that there are no portals. A renewal or expiry cuts the line immediately on revalidation.
- The pickup requests 4200 ms and the warning 2550 ms through ownLineMs. The latter has at most 2000 ms before expiry and less if delayed. Keeping that cutoff can shorten the visible hold. An option for a full hold in an unobstructed regular tick sequence would be to begin the voice one reading hold plus one tick before expiry, independently of the edge glow. That changes the designed onset and could interrupt other lessons earlier. It is not in this proposal.
- The latest possible first pickup placement leaves room for its hold before the warning. A later obstruction still yields at the warning. For both lines the live avoidance getter reserves the near and opposite rim cells on the head’s row and column. No safe destination is predicted.

## Integration point

Collect once per completed tick in Lessons.announce after the local death guard, before early returns in Lessons.news. Pass a live running predicate covering active play and a continuing round. Keep the gold frame effect, spawn news, guide and shared announcements. Retire only the two personal toasts and eager toldWrapEnd flag when integrated. Replace the two matching line entries with wrapLines and then reference that one table.

Offer the candidate to the shared priority selector. A goldcap is a food pickup and can coincide with an old hunger warning, a new last-life state or charged food. Resolve these from the same post-tick state. Give immediate harm and a live last-life emergency precedence over routine advice. Let a selected pickup or time-critical warning displace routine talk. Do not interrupt a higher priority active line. Pass the selector’s interruption decision as urgent. A missed pickup may retry as the same candidate while still() holds. Warn from live state each tick even if another line won the previous one.

Use voiceMemory with the merged personal table. For candidate c, obtain offer = memory.offer(state, c). Only a selected, eligible candidate calls c.teach(() => { state = offer.shown(state, player(), c.still()) }, urgent). The stable event token combines the seat and deadline. The chatter key also includes the rule. Clear pending choices on a round or seat reset. Chatter suspends layout on pause and rechecks on wake. Only Chatter’s first visible placement owns the log, accessible status and shown callback. Acceptance alone spends nothing. The separate memory proposal controls repeats and the two-round limit.

## Checks

Node 24.22.3 passed `node check.mjs` from the proposal folder with the sibling checkout and supplied line and memory proposals. Synthetic game times and an inert teach recorder cover local identity, spectator, rival, spawn, pause, death, autopilot, seat and round changes, no fit, rejection, stale callbacks after replacement, moving reservations, basic, extended and capped totals, both time boundaries, expiry, rapid renewal, distinct warning episodes and the two-round limit. Priority choice, layout, log output, actual speech and visual readability await integration. No live game, browser, rendering, audio, persistence, measurement, suites or gates ran.

Read the builder rules and imports, other-builders, tools, security, bug, game-design, testing, test-writing and shape guidance, teaching queue and spec, designs 30 and 40, personal lesson, player, announcement, wrap, tuning and chatter passages. Consulted the delivery report, line table, memory helper and report and the atThree options example. No independent bug fix or additional task proposed.
