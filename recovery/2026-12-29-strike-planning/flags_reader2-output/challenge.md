# #843 · Second independent challenge of prePlan

Stance: adversarial.

No blocker found for the narrowed change under the planner's existing buffer and input contracts. This finding covers the single hunk at render/flags.js 68–102, patch blob 7dcfa4991a958a094ebc6b8c06406a1425589fb0 on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. All holds remain. No gate result is implied.

## What makes the temporary mask safe

For stable cell IDs and masks, after the first loop a mark means a targeted cell was visible in at least one realm. Reset precedes every plan. Each realm's post is copied anew and cleared at every target. Repeated targets and overlapping claims only repeat a write of one or zero. No cut is lost to the first hit. A realm containing any marked cell is already selected, so omitting the same-cell test for the remaining realms is sound.

The second loop never adds marks. A rectangle sharing a side with a cut cell qualifies, while a diagonal, a row seam, an unowned target and a neighbour's other side do not. The four bounds exclude row crossing and off-board cells. The first group follows realm order, then the second group follows realm order independently of target order. Identity decides membership even when colours tie. A second hit cannot enqueue the same neighbour again.

At return, all temporary marks are already a subset of the target. Adding existing holes and all targets gives the required final union, including repeated cells and holes with no land. No extra clearing is necessary. The synchronous caller at lines 49–55 consumes that mask in a later step. The validity check at 118–130 also expects the final union. Neither sees interim marks. This relies on ordinary repeatable targets, already required by prebuild at 31–38, and on stable in-memory data during the call.

## Attempted counterexample

The malformed fixture with a realm's own live shown array as its spare post destroys live land in both versions. The original then misses that cut, while the candidate selects it before clearing the aliased cell. This is a genuine difference outside the normal contract. The planner allocates pre.holes separately (16–20), creates a distinct spare post per realm (75), and swapIn (132–140) does not exchange either mask. Shared read-only shown storage passed. A current writer overlapping another input or the scratch buffer would violate the same ownership requirement. The review did not inspect unrelated code for arbitrary reassignment.

## Visibility, cost and residual risk

Preserving the rebuild list, post masks and step count protects the land and contested edges that frame a flag after a strike. The revision changes no poses, layers, paint order, input handling, storage, markup or global names. Existing conditional observations on flag visibility remain in the first review. No actual display assessment was made.

The planner reuses existing masks and adds no collection, per-hit record or closure. It trades extra reads and writes in the target loop and an extra scan of uncut realms when no land is cut for removing the repeated scan per cut realm. There is no measured performance claim. A possible local improvement, only if separately justified, is skipping the neighbour pass on an empty cut list. The earlier separation by land preparation, pose and field colour remains a possible file split for readers of those individual topics.

## Evidence

Node 24.22.3 ran check.mjs on the original and revised prePlan in isolation. The script verifies the base, patch and resulting file identity in memory. Four groups passed on each version, 17 hand plans per version. No failures or skips among the contract cases. The deliberately invalid alias probe is recorded separately. The original corner, seam, overlap, diagonal and chain challenges were retained. Additional cases cover non-land targets, old holes, reordered and omitted realms, equal colours, shared backing storage, spare reuse, stale data, empty inputs and a typed target. A read-only patch check passed. Product files were untouched.

Readings carry over from the same pinned revision in the first challenge, including AGENTS and imports, other-builders, privacy and SECURITY, reviewer guides, bugs, cleaning, relevant testing and shape guidance and design topic 44. Rechecked the planner, scratch allocation, callers, validity check and layer swap in render/flags.js, with targeted name checks in render/core.js and tuning.js. No suites, structure gate, renderer, game, browser or timing work ran.
