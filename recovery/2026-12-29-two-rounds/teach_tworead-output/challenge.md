# Ordinary hunger from a player's seat

Stance: adversarial.
Score: 10/10 for the focused single-tab increment. No blocking or nonblocking findings in that scope. All holds remain. This review covers staged tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab over c0c67dd0caf98ee85138617352e8abe1fc9fd6ed.

## What could have gone wrong

- At a hunger fraction of exactly 1 the snake stayed quiet. Just below 1 it offered “I need a snack soon.” With no free placement, switching to watch or taking a golden apple discarded the line without a log entry or counter write. Calling the stale callback directly had no effect. The pickup retained its shield lesson.
- Blocking and then pausing before first placement left the line available. After 400 ms of synthetic visible time and another nap it returned with 3,050 ms left, one entry under the player's name, one live announcement at first placement and one write. Keeping the lesson while clearing other chatter preserved it. The queued turn remained intact.
- A new board discarded the old offer and its per-round state. Two different seats on board two each got their own line while spending only one device count between them. The old seat's line cleared on the switch. The store recorded counts 1 and 2, preserving the unrelated count.
- Board three gave one alarm request and no ordinary speech. The first engine step started just before starvation and left length four. The next step shrank to three. Even after a denied placement the urgent food warning reached the log once when room returned. In a separate board a golden pickup on the actual shrink tick retained the shield lesson with no false plea for food, extra alarm or counter write.
- The actual records adapter retained a failed write in tab memory. Reloading the lesson cache within that tab respected the second count. No cross-tab agreement or persistence after closing a tab with storage denied is inferred. The writer already notes the cache implications for later reset work.

## Evidence and limits

Run check.mjs with Node 24.22.3 from the patched checkout. It passed. The first fixture expected the shrink a step early. The engine tests starvation before incrementing time, so the check now asserts both adjoining steps. The check uses the normal seeded rules setup with fixed human players, real player selection, lesson dispatch, Chatter selection, placement, interruption, display and record load/save. Geometry, clock, announcement, log, banner, sound requests and storage are synthetic. I treated “placed” as a successful Chatter display call, the point where the text enters the log. Actual readability, bar visibility, audio, browser input and live seat changes remain unverified. No interface, real renderer, player AI decisions, network play, live storage, studies, full rounds, suites or gates ran.

The earlier saving-turn challenge concerned a queued hunger banner skipped during growth. This increment removes that banner and its specific skipped callback. The writer's check covers snow, post-meal growth and the second episode within a round. This check adds a single continuous page across boards, actual Chatter pause and placement, same-step rescue and the adapter fallback. I read both checks as evidence for separate parts of that path.

Read AGENTS and imports, other-builder and reviewer guidance, the floor including privacy and input, SECURITY, bug, game design, testing, test-writing and shape guidance, entry 4, the queue specification and design 30. Compared the supplied increment, report, check and previous challenge against lesson, toast, round, chatter, hunger, player selector and records passages. No other idea or bug to pass on.
