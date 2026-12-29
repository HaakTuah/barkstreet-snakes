# Flag ownership and shape calculations

Proposed a local change to `render/flags.js` only, based on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. No commit or publication. No functional defect found.

- `prePlan` now notices each realm cut while clearing its spare cells, removing a second scan. `besideCut` tests only four bounded neighbours of cells actually lost. Every realm covering a target is already among the direct cuts, so an uncut candidate cannot cover that target too. The fixed direct-cut count keeps neighbours from becoming new sources. Direct cuts still precede neighbours in field order.
- `bendOn` names the body index and checks the previous occupant before the first live replacement. It keeps easing from the current pose. `setFlagPush` calculates the five target values together and backdates a newly planted flag only after the change of occupant sets its start to the current frame.
- `bodyFillsOn` gives the band pass its own function. Either endpoint can qualify a band. A corner or a segment still needs its own segment centre on visible land. All rectangular fills precede all circles and stars, in the original order.

This costs 24 net lines, including expanded ownership and pose expressions, and one helper call per band pass. The other helpers run during planning and occupant changes. No new collections, closures or per-frame objects. Existing masks, spare buffers and pose arrays stay in use. The surrounding colour passes and easing calculations are untouched. No performance claim. A separate split could let someone working only on strike preparation skip cloth and body geometry. Moving shared state across files and changing script loading is outside this proposal.

## Reproduction

From the pinned clone with the candidate applied only to the working tree and the index at base, use Node 24.22.3.

```sh
git show :render/flags.js | node ../flags_plan-output/check.mjs
git diff --check -- render/flags.js
git apply --reverse --check ../flags_plan-output/fix.patch
```

Passed 4 strike plans, 18 pose observations and 3 shape traces, with independent assertions and strict equality between base and candidate. Cases include overlapping owners, row edges, untouched holes, repeated targets, spare reuse, competing live and dead snakes, duplicate body cells, wraps across edges, head versus tail, exact wrap and spring boundaries, hidden and newly planted flags, reduced motion, diagonal and single-cell pushes, a non-visible mask value, corner-only contact, star heads, turns and straight glow omission.

Two initial assumptions in the scratch check failed on base. A live incumbent on the tile retains the flag even when absent from the candidate list. The check now separates that case from moving off the tile. Easing a diagonal into a westward pose can round the final tilt slightly. The target is asserted exactly, and all interpolated values are compared exactly to base.

Only isolated functions ran, with synthetic inputs and inert call recorders. The fake band, bend and proximity predicates exercise the calling decisions. They do not verify actual graphics, pixels, frame cost or integration. Patch checks passed. Project suites and gates remain unrun under the brief. All holds remain.

## Readings taken

Read the builder brief, AGENTS and its six imports, other-builders, SECURITY, and the core guidance on tools, bugs, cleaning, code shape, tests and test writing. Used the relevant flag calculations, the batching and cell-size references in render/core.js and the grid size in tuning.js. No additional design decision or bug proposed.
