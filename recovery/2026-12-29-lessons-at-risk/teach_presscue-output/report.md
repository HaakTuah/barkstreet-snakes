# Golden pickup controls

Incremental patch against abbf9c4d25524a81d0bad8e74a734ad2281067db. Only game/lessons.js, chatter/talk.js and style/panels.css change. The input, engine, first crash, coach, guide and storage stay as they were.

## Readings taken

The control is a separate descriptive label on a single-power count, such as “Jump control · Tap”. Its placement does not claim that a move is possible or safe. The dash count keeps its own caution. Standalone warnings, mixed counts, flight, stun, armed powers, imminent wrap expiry and the existing nearby-hole and rim distance exclusions get no label. The distance check conservatively excludes all directions within a dash length. It does not predict movement, assess other snakes, check landings or evaluate a whole flight. A swipe mark follows the last queued turn or the current direction. Repeated turns can be suppressed. Mouse presses refer to the board.

A mounted label gets the first layout opportunity before the next game tick. Only a visible label spends its control. A declined offer, no room, no layout or a plain count leaves the original explicit banner due at the next available announcement slot. Once queued, that banner owns the control even before display. An unchanged count keeps its existing receipt. A changed count can need fresh help. An earlier warning can still take priority. The fallback banner retains count and caution for when speech cannot fit, so some facts can overlap plain speech. A queued banner can expire unheard. Use, hazards and shrinking room can remove a visible control early without a second explanation. The log retains what appeared. The live status keeps the warning. No new persistent state.

Read AGENTS.md and imports, other-builders, SECURITY.md and input guidance, bugs, game design and screen guidance, applicable screens, tools, test and shape guidance, teaching entry 4 and its queue spec, designs 30 and 40, the prior keycap and mealwrap2 reports and checks, relevant lesson, input, player, Chatter and style code, and the fixed-board helpers. No helper sessions.

## Proof and limits

Node 24.22.3, from the candidate checkout. The initial keycap check failed for a missing control on the staged base. The integration check first failed with plain pickup speech. It also caught an armed swipe leaving a stale control until the step. The engine's existing armed state now suppresses the label immediately. One fixture incorrectly marked a leaf as a golden beetle and was corrected.

- The new check.mjs passed all four labels, log and live wording, full and partial obstruction, refusal, missing layout, nearby rim and holes, expiry, queued swipe direction, withdrawal retaining the caution, both pickup orders ending in a fatal first swipe or key and no next-round repeat.
- A queued fallback retained its validity after another pickup at the cap and enough room returned. The bubble never took that control. A delivered dash label did not spend a later mixed caution. The returning edges interrupted it and the caution regained its full hold before the mixed count.
- Unchanged keycap and mealwrap2 checks passed, including visible hold boundaries and opposite-rim holes. Whitespace and incremental application against the exact staged tree passed.

Fixed human actions, real lesson and Chatter methods, inert recipients and synthetic dimensions only. Banner checks observe requests and their validity. Actual queue delivery, human response, icon appearance, fit on devices and screen reader behaviour remain unverified. No live play, rendering, playback, online checks, measurements, suites, gates or publication. All holds remain.
