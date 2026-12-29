# Warning pose and cached approach

At 626653aed2edf3842c4e19ae5f5fdf1189582b7c I found no defect in the isolated plan. I recommend keeping the cleanup as an optional local proposal. The clone's source is restored to the pinned version.

## What a player can follow

The previous patch, then the watched cell, then the arrival perch determine where the bird starts. The target determines where it looks. While perched, the focus passed to the head and eye stays at the centre of a cell in the threatened patch. Even a direct flight from the opposite side keeps that focus. The cell can stay fixed while the best grip for leaving nearby rings and heads visible changes. The planner gives that grip one more look each eligible tick, starting at the end of the hop and stopping before the crouch. A new grip must also leave time for its own flight and crouch. This explains how the warning leads from ledge to threatened cell. Actual visibility and attention were not measured.

## Proposed change

The nested cache hit and the full rebuild both contained the calculation that shortens the flight. The patch gives each path its own function and shares the distance and scale calculations. The replacement uses the original hop length in the budget and preserves the completed hop. The key comparisons and assignments stay together. The plan and its times array are reused. Helpers live in a closure made at load, with no extra frame allocations. The existing side predicate remains local to misses.

The cost is 36 extra lines and a change from a hoisted function to a named function assigned through var during script evaluation. This keeps the page property and introduces no other page name. The script order in index.html puts bird-perch before bird and world after it. No earlier statement in bird reads aimPlan at startup. The public birdPlan accessor reads the same plan fields later. I found no early consumer in the authorized sources. A global helper would require wider collision checks. An inline rewrite would intertwine the two paths or duplicate their budgeting again.

## Evidence and limits

Node 24.22.3 ran check.mjs with the source checkout as its working directory. It extracts only the plan, timing constants and pure flight and hop formulas. Every outside input is synthetic. Both versions passed 26 calls. The --trace outputs of all snapshots and stub calls were identical. It checks the callable name, arity and exposed property, object reuse, repeated calls, every cache key, last patch over gaze, zero gaze, arrival, the one-unit hop threshold, side changes, layout replacement, reduced motion, and a shortened flight. Under the synthetic setup the hop ended exactly at 1320 remaining, and the alternative grip was rejected at 960 remaining but accepted just above. These are independent arithmetic boundary probes. An initial harness assertion assumed the preferred grip was already adopted. I corrected it to check that a late replacement leaves the existing grip in place. Diff whitespace and reverse and forward patch application checks passed. No repository tests, gates, renderer, browser, sound, game or live session ran. All holds stand.

## Readings taken

AGENTS.md, core-manifest.md, SECURITY.md, core/floor/security.md, core/tools/other-builders.md, core/roles/builder.md, the shared how-to-work, inbox and work-flow instructions, and the relevant core task guidance in tools, bugs, cleaning, code-shape, tests and test-writing. DESIGN.md led to the woodpecker design in chapter 38. Source readings covered render/bird.js, the perch and cell contracts in render/bird-perch.js, scope and allocations in render/core.js, tuning.js, and script order and plan exposure in index.html and render/world.js.
