# Golden mushroom at the rim

Stance: adversarial.

**Keep the deadline checks. Hold any claim that speech alone teaches this in time.** A player who knows wrap can use the warning to look for a turn before the rim. The pickup calls the power “wrap” and the warning mentions edges. Neither says that going off one side brings the head in on the other. A first encounter depends on the board cue or prior explanation. Keep the gold cue, shared spawn lesson and guide. Preserve the view of the next move and both rims. No route advice follows from a clock alone.

**Blocking for a guarantee of readable advance warning.** Design 30, Your snake’s voice, gives the five-word warning a 3,450 ms hold. Design 40, The wrap, allows at most 2,000 ms before the warning goes stale. Even the shortest 2,400 ms hold exceeds that window. A late fit can have only the next move left. An emergency can occupy the entire window. Keep the live cutoff. A first placement records exposure only. Neither comprehension nor a chance to react has been established.
Job: asked

**Nonblocking wording concern.** The pickup phrase “at pickup” sounds like a report and leaves “wrap” unexplained. The historical approximation does avoid promising that much time remains when a line fits late. The warning names no countdown and promises neither an extra crossing nor a crash. A renewal withdraws it and offers a new total. Expiry alone cannot predict a crash because a portal can still admit a crossing.
Job: unforeseen

## Evidence

Run `node ../teach_edge-output/check.mjs` with Node 24.22.3 from a clean checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` beside the named proposals. Passed with the standard rules setup, fixed human inputs and an inert speech recorder. No round loop or rendering.

| Before meal in ms | Total at contact in ms | Remaining after step in ms | Proposed text in seconds |
| --- | --- | --- | --- |
| Inactive | 12,000 | 11,830 | 12 |
| 1,600 | 13,600 | 13,430 | 13 |
| 2,000 | 14,000 | 13,830 | 14 |
| 11,000 | 20,000 | 19,830 | 20 |

The 1,600 case distinguishes rounding after the move from rounding at contact. Both active warnings became invalid on renewal. The total includes previously held time and the cap. See `engine/food.js:164`, `engine/step.js:346,385–389` and `game/lessons.js:119`.

A step from (22,8) to (23,8) left 2,001, 2,000, 1, 0 or −1 ms on separate boards. Only 2,000 and 1 qualified. With no open portal, moving right at 1 reached (0,8) at length four even though the warning then expired. Moving right at 0 or −1 crashed and left three. Queuing up at 0 reached (23,7) at length four. Eligibility is strict at movement start, and speech sees the state after the step. See `engine/core.js:56–60`, `game/core.js:454–459` and `game/lessons.js:74–76`. The existing banner’s still check accepts a renewed positive deadline. Preserve the proposal’s deadline identity check when replacing that banner.

Read the project imports, builder and reviewer guidance, security and privacy rules, bug, test and code shape guides, game teaching guidance, teaching entry and spec, designs 30 and 40, scoped game and engine passages, tuning and rules setup. Reviewed the standalone line table, revised wrap source, report and check, revised memory and the action check’s setup. No changes to game files, timing or holds. No live delivery, reaction, layout or full suite evidence.
