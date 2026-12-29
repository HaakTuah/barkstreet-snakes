# Hunger and the last life

Standalone replacement for `game/lessons.js` on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply with the separate speech patch. It replaces the earlier controller proposals.

## Readings taken

Design 30 lines 38–40 call for a warning whenever hunger returns. Lines 174–182 keep the last-life rules eligible each round. The controller observes the local warning interval before priority news, clears it on the local death return, and issues one alarm on the first eligible tick. An interval can survive a meal in lean snow. It ends when the engine warning clears, the local player changes or the snake dies.

The earlier proposal required the same meal for every line. That was too strict for the ordinary banner. While the same warning, local player, round, life and ordinary size still hold, a queued or visible banner stays valid across food and growth. If an unseen urgent offer expires on a meal at three, growth to four in that same interval allows one ordinary offer. The ordinary offer uses the existing queue exactly once. Its capacity, age limit and delivery checks still apply. A banner refused or expired there earns no new slot. No new line or alarm starts on the completed meal or during pending growth. An already queued ordinary line can reach the front then if the ordinary warning remains accurate.

The urgent “At 3, I need food now.” requests 3,900 ms. Its offer stays valid only for the same meal and current danger. A completed meal has a nonnegative stamp one below the reported tick. A pending growth also suppresses it. The nonurgent “At 3, a crash knocks me out.” requests 4,200 ms. Food wins when both are due, including on shrink during a warning. Only visible placement spends a voice offer. The existing first-crash banner still covers the crash rule. The getter for adjacent pickups is read on each placement, before any steering choice. No route or new storage is involved.

The reported interruption after a partly read urgent line loses its place belongs to the display. The current API signals first placement only. The controller continues to offer the nonurgent lesson after that signal. The display must decline it while urgent reading time remains, including across a blocked frame. A controller timer would not know visible time. The death check uses synthetic reuse solely to test invalidation of stale callbacks.

## Evidence and limits

Run `node ../teach_three2-output/check.mjs` from the patched checkout using Node 24.22.3. The four new records failed against the first proposal. The replacement passed the queued and visible five-to-six cases in lean snow, the unseen three-to-four case and the death callback case. It also passed the shown three-to-four control, warning recurrence, shrink, meal, identity, priority, pending placement and adjacent pickup cases. Whitespace, patch applicability against the pinned index and reverse applicability passed.

The isolated checks use production tuning, the hunger query, local selector and controller with synthetic records and inert callbacks. The queue cases check eligibility at specified states, without running timers, a display or delivery. The controller separates last-life speech, ordinary banners and the alarm decision to reduce branching. No structure gate was run here. No browser, game run, real output, player response, storage, suites or other gates were exercised. All holds remain.

Read AGENTS and imports, other-builders, security and privacy rules, bug, design, test, test-writing and shape guidance, teaching entry 4, queue spec and design 30. Consulted the named controller, player, banner, round, chatter, hunger, meal and tuning references, the earlier hunger and speech proposals, wording, action evidence, prior challenge and the ordinary queue challenge and specified records. The sole project change is the lesson controller.
