# First steering hint at 626653aed2ed

A detached candidate for game/hud.js only. Keep the same side and row relative to the current YOU preference while clear. If unavailable or blocked, try the prior rank exactly as before, then the first clear spot. When all are blocked choose the first fitting spot and forget the anchor. The original raw fallback remains when no side fits. Reset on show. No changes to dismissal, marker, layout reads, frame order, speech, announcements or global names.

## Cause and siblings

A rank in a list of fitting sides can denote a different side or row after the list changes. A guest moving from x = 250 to 248 at y = 328 got a label origin of (119,278) then (269,278). The candidate gives (117,278) on the second frame. The solo case with a moving speech bubble at x = 248 to 250 now keeps y = 6 instead of dropping to 86. These are single transitions with supplied dimensions, not evidence of repeated flicker. The banner reads the rounded box, so it follows the corrected placement. The marker has separate direction and edge logic. No second instance found in those consumers.

## What let it through

A frame can be clear on both sides while the hint jumps. A check of clearance alone cannot detect this. The inert assertions keep state between transforms and check the exact next position. Existing suite coverage was outside scope.

## Verification

Node 24.22.3 ran check.mjs with the named HUD file on standard input, using the reset, geometry and transform only. Four placements failed on main. The candidate passed 29, including both crossings, the alternate row, an obstruction arriving at the crossing, a wide one-side swap, reset, direction flip, margins, clamping and both fallbacks. The all-blocked crossing used five bubble passes on main and four after. The diff whitespace and reverse applicability checks passed. No renderer, game, browser, suite, timing or gate ran.

## Cost and limits

Same candidate count and arrays, no extra loop or callback. Up to four candidate objects now carry rank, two flags and a cached clearance answer. The existing hintSpot binding retains one object across frames in place of a number. A fresh list makes clearance local to the current frame. This costs fields and comparisons. A blocked remap can require inspecting the old location before an already clear rank. No speed or allocation claim. A fixed four-slot list alone lost the alternate row on a wide switch from one available side to the other. A first-clear fallback alone lost the previous rank on simultaneous obstruction. The saved rank covers both cases. Relative row continues to follow explicit direction or edge preference changes. The original four-pixel test still precedes rounding.

## Readings

AGENTS and imports, other-builders, SECURITY and floor privacy, core bug, tool, test, test-writing and code-shape guidance. Design 30 opening, HUD, frame placement and steering, toast consumer, YOU marker and timing constants. The reachability report and counterexample informed the synthetic inputs. No release or integration action. All holds remain.
