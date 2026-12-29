# A clear ledge position can reject itself

**Confirmed in the geometry on clean main.** This is a separate behavior fix. The #843 draft and evidence are untouched. The patches edit the same predicate and must be reconciled if both are taken.

**Player impact.** A tiny arithmetic error can make the bird move tens of CSS pixels into a label or choose a farther opening. In the reported example the nominal beak tip before head movement lies inside the word rectangle. The overlap is more than loss of padding. A real screen, the actual glyphs and animated pixels were not examined.

## Reproduction

The isolated Node 24.22.3 check calls only the extracted perch geometry with invented measurements. Heights are CSS pixels below the board and columns are zero-based. Each label spans 24 to 40 px below the board.

- On a 390 px screen with the 360 px board at x = 15, 240 px below, growth 2.72, column 8 and label [100, 163], the best x is 522.3893333333333 board units. Reconstructing its left edge misses the label end by −5.68e−14 board units. The code falls back to 390.3744, putting the beak at (109.554, 33.7524) inside the label. The correction moves the pose 61.882 CSS px right. Ends 162 and 164 and all three mirrored cases at column 15 work on both versions.
- The first geometry omits controls and uses a narrower board than expected with that much space. At the documented 382 px board width and 4 px inset, the same failure occurs with end 164. With three controls in that example, main takes a more distant clear position.
- On the 382 px board with 180 px below, growth limited to about 2.108 by the upright formula, column 15 and label [225, 289], reconstructing the right edge misses by +5.68e−14. Left edge 224 also fails. Edges 223 and 226 work.
- With three label rectangles [18, 53], [225, 289] and [333, 365] and their button rims, both ends of the 172 px gap are rejected despite a padded bird width of 117.08 px. Its nominal beak lands at (277.80, 28.02) inside the middle label. The corrected pose is 60.01 px farther left. These are plausible dimensions with ordinary growth and clear of the frame foliage as the phone design describes. The exact combination of DOM measurements on a shipping screen is unconfirmed.

## Cause and correction

`render/bird-perch.js` builds candidates from the origin limits `l - b` and `r - a`. Its clearance check adds the offset back, which can round past the edge. Compare the origin directly to those same limits. No new tolerance is needed. Candidate order, tie rules, format and sizing stay unchanged. The shared predicate also checks foliage and rims, so near-contact choices there can change. A gap short by 1e−8 CSS px still fails and the original fallback remains available.

**What let it through.** A screen or board clearance assertion alone would miss this. The regression checks the nearest permitted full-size origin, both edge directions and nearby controls. Existing test coverage was not audited. The shared predicate is the single obstacle test for search and rim snapping in this function. The screen bounds already have a separate tolerance.

**Evidence.** Run `node check.mjs FILE` against each version of `render/bird-perch.js`. Seven of 19 cases failed on the pinned source, including five with fallback and two farther placements. All 19 passed with the detached patch. Syntax, whitespace and patch applicability passed. No game, rendering, browser, layout, suites or gates ran. No commit. All holds remain.

**Readings taken.** Same pinned AGENTS, imports, builder, security and task guidance as the perch cleanup. Sources were the named perch, bird, core, screen and tuning scripts and the Phones and Woodpecker design sections. No helper agents.
