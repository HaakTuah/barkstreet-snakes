# Second hint placement candidate

Stance: adversarial.

**No blocking finding in the tested geometry.** The stable side, row and preference logic in proposed `game/hud.js` 349–365 removes both reported moves and the first proposal’s extra 80 px drop. I would accept this placement policy within the correction. No additional decision is needed for these cases. This is a focused review of a scratch patch on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. All holds remain.

## Movement and fallback

* On the 384 px board with a 110 × 20 hint and y = 328, head x = 250, 248, 135, 134 now gives hint x = 119, 117, 4, 155. The row stays at 278. The one horizontal jump occurs only when left stops fitting. The 249.2 inclusive boundary and both sides of 134.8 also passed. With the moving rival bubble at head y = 56 the box stays at y = 6 when the right side drops.
* On losing a side the picker prefers the same row on the remaining side. For instance, when below left is selected and the head passes from 135 to 134, below right is preferable to a diagonal jump. When a side opens and an existing spot is blocked, the first clear candidate takes over. With head x = 134 to 135 and a blocker moving from (170, 6) to (170, 86), main goes from below right to above left. The candidate goes from below right to above right. Both changes remove movement that had no geometric reason.
* A changed preference follows the new arrow side, including where the fallback was already there. The first proposal’s synthetic simultaneous heading, fit and blocker transition now stays below left at y = 86. The near-edge case stays at 72 to 71. Steering during running or countdown already hides first. Ready and paused steering check visibility before changing state. Actual simultaneous flips in a round remain unproved. The HUD’s calculated preference still lacks the arrow’s own directional history in `render/you.js`. Reversing an edge crossing could still separate them, outside the ordinary straight paths.
* The probe exercised 384 fixed sequences using right only, both, left only, each available starting slot, both new preferences and every new blocker subset. It checked the selected transform after the change, on repetition and after release. None oscillated on identical inputs. Alternating x = 248 and 250 also kept a clear left fallback. Different blockers can still force moves. The four clearance directions allow exactly 4 px and exclude 3 px.
* All blocked returns the first fitting box. With none fitting the raw fallback remains, including (4, −8) for the deliberately overwide hint. Neither result becomes a remembered clear location. Repeated show retained state without remeasurement. Hide then show, death, zero board, and losing all fit then recovering gave fresh placements. The same bubble’s updated transform mattered without further size reads.

## Nonblocking cost · proposed game/hud.js 354–361

The ordered scan checks up to four candidates even when the last one remains clear. After a lower-left placement with both sides available and a remaining distant bubble, the probe counted four clearance calls on the next frame. Main can validate that retained rank in one. Each candidate was checked at most once in the ordinary geometry. At a synthetic height of 376 on a 384 board both rows clamp to 4. All blocked there gives four calls for two distinct coordinates. The existing row construction also duplicates these positions. No ordinary single-line case found to justify deduplication.

The cost is bounded by four candidates times bubble count. There is a fitting-side array and at most four candidate objects, with one last successful position retained across frames. No retained element in that object, no new markup, and no extra layout read. The hint and a reused bubble each needed one width and height read across the moving-bubble sequence. I would keep the straightforward scan. No claim about frame time.

Job: unforeseen

## Evidence

Node 24.22.3 ran `patch --silent --output=- game/hud.js < ../hint_anchor2-output/fix.patch | node ../anchor_reader2-output/check.mjs` with pipe failure propagation in the fresh clone. The checker feeds only isolated HUD functions inert synthetic inputs, including tiny controlled blockers for the decision table. Both main and the proposal gave the recorded transforms. Patch applicability and unchanged HUD verified. No renderer, real game, screen, suite, full gate or timing. The first review and script remain separate.

Readings carry over from the identical pinned tree, including AGENTS and imports, other-builder and reviewer guidance, review guides, floor privacy and SECURITY, bug, test and shape guidance, design 30 on YOU and the named HUD, frame, controls, toast, arrow and tuning passages. Rechecked the second patch, placement lines and prior probe. Input dimensions and opening reachability assumptions follow the supplied reachability report.
