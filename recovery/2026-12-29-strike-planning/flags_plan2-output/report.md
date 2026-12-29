# Strike planning

Revised only `prePlan` in `render/flags.js` against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The local patch changes 18 lines each way. No new declarations at file scope, wrapper, interface change, per-frame storage, gate change, commit or publication.

The planner already clears a hole mask and prepares spare land for each realm. While clearing target cells in those spares, it now marks exactly the targets where at least one realm loses land. Each uncut realm can then check those cells once for a shared edge. This removes a separate pass to discover cuts and a nested scan over the cut realms. An uncut realm cannot own a target itself. The direct cuts remain first and both groups retain field order.

The tradeoff is that the mask first records losses and only after neighbour selection includes old holes and unclaimed targets. That ordering matters because a hole without lost land cannot trigger a border rebuild. No other code reads this mask during these synchronous loops. In the no-cut case each realm still scans the targets during neighbour selection, replacing the former scan to find cuts.

Kept `bendOn` and `bodyFillsOn` unchanged. The clearer takeover rewrite grew a listed function. Separating the band pass would require a new helper. Wrapping declarations could alter hoisting. The strike change stands alone without those costs. A future file split could isolate strike preparation from cloth drawing but would need a separate look at shared state and script loading. No observed functional defect.

## Reproduction

From the pinned clone with the candidate unstaged and the index at base, run with Node 24.22.3.

```sh
git show :render/flags.js | node ../flags_plan2-output/check.mjs
git diff --check -- render/flags.js
git apply --reverse --check ../flags_plan2-output/fix.patch
```

All 10 strike plans passed independent expectations and exact comparison to base. They include overlapping owners, duplicate targets, old holes and empty targets, diagonals, both row seams, bottom corners, direct cuts before neighbours, reused buffers, cleared stale marks and final hole contents. The unchanged functions also passed the 18 pose and 3 shape observations retained from the earlier scratch check. Patch checks passed. Isolated calculations and inert recorders provide no evidence on pixels, frame cost or integration. No project suites or structural gate were run. All holds remain.

## Readings taken

Same pinned builder brief, AGENTS and its six imports, other-builders, SECURITY, tools, bugs, cleaning, tests, test writing and code shape guidance as the first pass. Used the relevant flag calculations, batching and grid references from the three permitted product files.
