# Hunger and the last life

Standalone replacement on `626653aed2edf3842c4e19ae5f5fdf1189582b7c` for `game/lessons.js`. Pair it with the separate speech patch. Do not stack it on the earlier hunger change.

## Readings taken

Design 30 lines 38–40 call for a warning each time hunger returns. Lines 174–182 keep both last-life lessons eligible every round. I applied the first rule to distinct warning intervals and the second to eligibility in a new round. Food comes first because the next move may be the last chance to eat.

The earlier proposal stored a visible starvation warning for the round, skipping a later warning. It also excluded the separate crash rule while warned. A round containing just one warning would miss both faults unless it tested shrinking into that warning and freeing the voice afterwards.

The controller now tracks the current local warning in memory. It observes a break even when higher-priority news takes that tick. One alarm starts an interval. The urgent line “At 3, I need food now.” requests 3,900 ms, including on a shrink during an ordinary warning. Only visible placement spends it. A new warning gets a new record, so a callback for an old warning cannot consume it.

The nonurgent line “At 3, a crash knocks me out.” requests 4,200 ms. It waits while the urgent offer is unseen, then the existing display declines it while busy. A refusal leaves it eligible. Its first sighting or the existing first-crash explanation covers the rule for that round. If growth or death arrives first, the separate line can go unheard. No second voice interrupts the food warning. Other news and the existing first-crash and wrap priorities remain in place.

A completed meal uses a nonnegative meal stamp one below the reported tick. Pending growth also holds off both offers. An uninterrupted warning in snow is still one interval. A nonfeeding pickup alone does not end it. The ordinary hunger banner checks its original meal, local player, length, warning interval and current warning.

The original speech API reads the supplied `avoid` property at placement. A getter now returns current orthogonally adjacent cells from `game.food` for both lines, including pickups with other effects. This protects a meal one turn away before a turn is queued. It makes no prediction and reads no additional remote state.

## Proof and limits

Run `node ../teach_three-output/check.mjs` from the patched checkout. Node 24.22.3 ran the controller with synthetic records, the tuning, the local selector and the hunger query alone. Output calls were inert. The test verifies meal ordering against the step source. The base lacked both voice offers. The earlier hunger proposal failed the repeat and separate last-life cases. An empty avoid list missed the adjacent apple. The replacement passed the checks including a warning gap taken by wrap news, a post-meal recurrence, delayed placement, ordinary shrink, urgency, local ownership, round reset, completed meals, pending growth and moving food clearance. Patch applicability, reverse application and whitespace checks passed.

The test frees the voice explicitly. It cannot establish actual placement, reaction time, pause recovery or banner movement in a frame. Pause recovery and same-frame banner clearance are separate display concerns. A snapshot omitting both a meal stamp and pending growth cannot prove that a meal just happened. No storage, real output, game loop, browser, suites or gates were used. All holds remain.

Read AGENTS and its imports, other-builders, SECURITY, the bug, game-design, screen, test, test-writing and code-shape guidance, teaching entry 4, the queue spec and design 30. Consulted lessons, player selection and announcements, round and banner handling, chatter, hunger, step order, tuning, the supplied hunger and speech proposals, wording, action evidence and independent challenge. No project files beyond the lesson controller were changed.
