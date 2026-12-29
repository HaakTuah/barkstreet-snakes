# Trace exposed sides once

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. This candidate changes only `render/land.js`.
The outline that follows the changing land needs one set of exposed sides still awaiting a trace.
Clear each side as the loop visits it. This removes a second array of 2,304 bytes at GRID 24, its reset and the need to reason about two flags together. No new binding or per-call allocation.

## Why the same order follows

Initially every exposed side is open. Every nonnegative entry in the outgoing table came from such a side. An open bit now means exactly that the original side was exposed and unseen. This gives the same first side in scan order and the same stopping condition along each loop. Clearing it matches marking the side seen. The successor choice, including which way a diagonal corner turns, stays intact. The growth planner and drawing steps are untouched.

## Evidence

Node v24.22.3 ran only the numeric trace and its scratch declarations. All 516 masks passed, covering every 3 by 3 pattern at the origin, plus a full board, a checkerboard, the opposite two edges and a final empty board with reused buffers. Each yielded the same loop offsets, ordered sides and grid coordinates. Separately the check requires each exposed side exactly once, closure in unit steps, marked cells on the right, same-cell turns at exposed corners and unchanged inputs. Whitespace and reverse application checks passed.

From the patched working tree with the unmodified base in the index, run in Bash

```bash
node ../land_plan-output/check.mjs <(git show :render/land.js | sed -n '52,84p') <(sed -n '52,85p' render/land.js)
```

## Readings taken

Read AGENTS and its six imports, other-builders, SECURITY, the bugs, cleaning, code-shape, tests and test-writing guides, and the opening of the tools guide. Used the design index and territory border and animation passages of design 44, nearby tracing and growth declarations, tuning GRID and the two target shape entries.

Chose tracing because one state replaces two without touching growth timing. No bug found. No helpers delegated. The marked file could separate numeric outline geometry for a reader maintaining corner traversal, but a separate script and its shared scratch state would widen this task.

All holds remain. No measures edited. The trace loses one branch by inspection. Confirm any baseline retirement in the authorized integration step. Scratch names occur only in the declaration and tracer within this file. Cross-script uses remain unchecked under the named-file restriction. The isolated evidence covers numeric geometry only. Project tests, simulation, renderer, browser and gates were outside this assignment.
