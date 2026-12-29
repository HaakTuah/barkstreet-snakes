# Steering hint, second candidate

Detached from 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Only game/hud.js changes. The first candidate stays separate.

## Result

The guest path crosses both limits without an extra vertical jump. At y = 328, the label goes from (119,278) at x = 250 to (117,278) at x = 248, then (4,278) at x = 135 to (155,278) at x = 134. Its row stays at 278 on repeat and through x = 133. With moving speech at y = 56 the hint stays at y = 6 after the crossing. These are inert transforms on supplied inputs, with no screen or actual play verified.

## Cause and correction

A saved rank can refer to another side or row. Keeping it as a backup in the first candidate still made a forced side change move the hint down 80 pixels. The existing hintSpot binding now remembers the last clear side, row and HUD preference. When only one side fits, keep the row there if clear. A preference flip follows the new preferred row, including when that was already the fallback. This uses the HUD's preference. The marker has its own history.

When the retained position is obstructed, take the first clear candidate in ordinary order. Two simultaneous obstruction cases therefore intentionally change from a stale upper left rank to clear upper right. A fallback row can also become preferred on a flip, keeping y = 86 instead of switching to 6. Those synthetic flip cases do not establish player reachability. The previous rank has no remaining role. All blocked uses the first fitting box and clears memory. No fit preserves the raw coordinate, including negative y. A fresh show resets. Placement still uses unrounded four-pixel gaps and rounds only for display.

## Cost and scope

No new shared name, per-frame function, marker edit, dismissal change, announcement, timer, measurement, or frame-order change. Shared methods do the existing bubble comparisons and a single ordered traversal. Up to four boxes, each checked at most once. A retained later box can require more comparisons than the old direct index. Each visited box carries three more fields, and the last clear object is held until replacement or next show. No performance claim. The banner still consumes the rounded position. No analogous saved rank found in the named consumers.

## What let it through

The earlier checks ended before the second boundary. The new check continues across both limits, repeats placement after the required move, and covers the alternate row, reverse direction, a moving blocker, simultaneous invalidation, edge and direction flips, gaps, both fallbacks, reset and measurement counts.

## Verification and readings

With Node 24.22.3 run node ../hint_anchor2-output/check.mjs < game/hud.js from the second detached checkout. All 83 assertions passed. Main missed 14 and the first candidate missed 11 under the revised expectations, including repeated frames. A piped patch replay of the first candidate was invalid, so that comparison used its untouched detached HUD directly. The second patch passed whitespace and reverse applicability checks. No gate, suite, live renderer or timing check. Source inspection shows placeSteerHint at 17 lines without nested functions. Shape acceptance is unverified.

Read AGENTS, imports, other-builders, floor privacy and SECURITY, task guidance for bugs, tools, tests, test-writing and code shape, design 30 and the named HUD, frame, input, toast, marker and tuning passages. Used the supplied reachability and reviewer cases, first candidate checks, structural proposal and independent challenge. The second check adapts the challenge's inert fixture. All holds remain.
