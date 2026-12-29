# Rival gaze selection

I recommend the local patch to `render/gaze.js` for code readability. It preserves the cue. A glance toward a snake can suggest interest, but the same direction can result from a remembered victim, lure or model, a nearby head filling in for a missing target, or a different cell in that direction. The eyes ease toward the target and a queued press takes priority. A glance alone cannot identify an intended attack or predict a move.

## What changes

- `focusOf` keeps the food and wandering cases separate. One lazy fallback covers the remaining roles. Colonist still checks a live victim before its site. The five explicit head-only cases now use the same default as other looks without a special target.
- `nearest` chooses the existing list once, filters candidates in list order and ranks eligible cells in one place. Squared distance must be positive and strictly smaller. Ties retain the first cell. No new shared names, arrays, records, closures or callbacks enter the drawing path. The tradeoff is a food-versus-snake branch inside the loop. No speed claim.
- The design section “What each snake looks at” describes a general nearest-head fallback. In the pinned selector, player, Gobbler and Drab return null with no eligible food even when a live head is available. The patch keeps this exception and removes the misleading certainty in the comments. No gameplay bug established. No design change proposed.

## Evidence and limits

On Node 24.22.3, running `node ../gaze_target-output/check.mjs` from the clone passed on both the pinned file and the applied patch. The isolated gaze functions returned the expected object in 36 hand-built cases, including null, dead and live targets, Colonist priority, lengths seven and eight, same-cell exclusion, first ties, diagonal distances and the golden kinds. Fixed inputs also checked Wildcard reuse and refresh, queued priority, unchanged near value while queued, easing, no target and no game. Counters agreed with the expected 22 snake-list reads, 13 food-list reads and three deterministic random calls. These are fixture counts only. No renderer, game, visual assessment, timing, suites or gates ran. The patch is local and uncommitted. All holds remain.

Read AGENTS and its manifest, floor, builder and shared imports, the other-builders guide, SECURITY, bugs, cleaning, code-shape, tests and test-writing guidance, the test-strength opening, the design index and the gaze section in topic 03. Reviewed `render/gaze.js`, the shared-scope and cost notes of `render/core.js` and glance easing in `tuning.js`. No repository helper ran.
