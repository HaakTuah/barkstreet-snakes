# Steering hint placement review

Stance: adversarial.

**Hold this proposal.** It fixes both reported crossings, then causes a new vertical jump on the same straight leftward path. This is a focused synthetic review of the first patch on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No screen or gameplay verification.

## Blocking · The old rank can still select the wrong row

In the proposed `game/hud.js` lines 361–363, a lost side falls back to the old index. With a 384 px board, 110 × 20 hint, head y = 328 and no bubbles, follow the third human straight left. These are rounded box origins.

| Head x | Main | Proposal |
| --- | --- | --- |
| 250 | 119, 278 | 119, 278 |
| 248 | 269, 278 | 117, 278 |
| 135 | 156, 278 | 4, 278 |
| 134 | 155, 278 | **155, 358** |
| 133 | 154, 278 | 154, 358 |

Both sides fit at 135. The retained upper left is now rank 1. At 134, only the right side fits, so rank 1 means lower right. Upper right is clear at (155, 278). This extra 80 px movement persists. The neighboring 134.81 and 134.79 inputs straddle the same 134.8 boundary. From 296 this is just over ten cells, inside the reported opening window under the supplied assumptions. No reversal, steering, resizing or AI needed. The horizontal jump is postponed until necessary. The vertical one is avoidable.

Job: asked

## Additional risk · Simultaneous flip and fit change

Proposed `game/hud.js` lines 355–356 retain a row relative to the current preference. That preserves an ordinary YOU flip for a preferred hint. But a fallback row may itself have become preferred. At (248, 56), horizontal heading, 96 × 25 blockers at (210, 6) and (284, 86) force (117, 86) below left. At (250, 56), heading down, first blocker moved to (234, 6), both left positions clear, main gives (119, 86) beside the newly lower YOU. The proposal jumps to (119, 6). In a separate edge case, head (250, 42) to (248, 41) with a blocker at (120, 4) then absent gives y = 72 to 71 on main and 72 to 4 in the patch.

These are synthetic boundary inputs. Straight starting motion does not change both axes that way. Running and countdown steering hide the hint first. The ready and paused paths in `game/input.js` 84–101 check the hide condition before start or resume, so no blanket claim that direction can never change while visible is warranted. Actual player reachability of the flip cases remains unproved. The arrow also has its own history in `render/you.js` while the HUD recomputes preference.

Job: unforeseen

## Other results and recommendation

* The supplied vertical example now stays at y = 6 as x goes 248 to 250. When a blocker instead covers that remaining upper spot, the lower one wins. With right only then both sides and a new blocker below right, old rank 1 selects upper left despite a clear upper right, on both versions.
* All blocked uses the first candidate. No fit at width 377 keeps the old raw fallback (4, −8) at (190, 42). At width 200 the clamped left fallback is (4, 4). Neither offscreen handling nor the raw clearance versus rounded display boundary was changed.
* Repeated placement on unchanged inputs is stable. Redundant show does not measure again. Hide and show, death or zero board followed by fresh show reset placement. Hint width and height are each read once per show. A reused bubble receives one width and height read total. Moving its transform is noticed. No extra layout read, new markup, or changed trust boundary. `game/core.js` 334–341 still places hints only on visible dirty redraws after chatter and before the toast checks the rounded hint box.
* Keeping a side is justified. Carrying the rank too is counterproductive. Try a stable side and row identity, then the first clear candidate in current preference order if invalidated. Keep ordinary YOU flips intentional and decide explicitly how a fallback follows a flip. The proposal stores three extra fields on up to four transient candidate objects, memoizes clearance and retains one candidate even after hide until next show. Bounded, with no retained DOM reference, but a single ordered clearance pass could avoid both the stale rank and memoization. No performance claim.
* Add a regression that follows one uninterrupted path through **both** horizontal thresholds and checks the row after a repeated placement. Keep separate bubble and simultaneous invalidation cases. Boundary-only tests at the first opening would miss the new problem.

## Verification

In the isolated base checkout, run `patch --silent --output=- game/hud.js < ../hint_anchor-output/fix.patch | node ../anchor_reader-output/check.mjs` with pipe failure propagation. Node 24.22.3 verified both sets of observed transforms, including the defects. This is a characterization script. Its success reproduces the problem. Only the hint functions run, using inert synthetic objects. Patch applicability and an unchanged HUD in the checkout were checked. No suite, timing, renderer, game, browser or external write.

Read the project instructions and imports, other-builder and reviewer guidance, both review guides, floor privacy and SECURITY, bug, test, code shape and relevant tool guidance, design 30 on YOU, the named HUD, frame, input, toast, arrow and tuning passages, the supplied reachability report and the first patch. The lead separately reported a shape failure. No gate run here. All holds remain.
