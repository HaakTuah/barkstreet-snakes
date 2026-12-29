# Hold a queued turn when a plain jump cannot support it

Use `fix.patch` alone on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It changes only the bridge prediction in `render/lead.js`. It replaces the narrower proposal. No game rule changes.

## What the rider sees in the calculation

Both seat orders gave these results on move three. The east turn is queued after two northbound moves, with the rider at (9,3). Advance means an eastward raw offset of a quarter or half a cell at those lead fractions. Hold means zero. At centre both give zero.

| Pit rows in column 10 | Jumper | Main | Patch | Rider outcome on both |
| --- | --- | --- | --- | --- |
| 3 | Already down | Advance | Advance | Crosses |
| 3, 2, 1 | Continuing above a pit | Advance | Hold | Hits hole |
| 3, 2 | Landing from a pit | Advance | Hold | Hits body |
| 3 | Landing from bark, bent tail | Advance | Advance | Crosses |
| 3, 1 | Continuing above bark, bent tail | Advance | Hold | Hits hole |

The last two boards differ by a single pit. Adding it forces another airborne move after the jumper reaches (10,2). A guard based only on terrain under that head misses this crash.

## Cause and limits

The hint counts a retained body as support. In `engine/step.js`, flight can clear before ground occupancy. The old head is still in place at `engine/pits.js`'s bridge check. A head above a hole rules the jumper out even on landing. Above bark, a landing can support the rider. A continuing flight cannot. Lifted path cells are absent from the ground marks, while older body cells can remain walls. Either way, the bridge rule excludes the whole snake while its flight exists. Testing only the lifted path misses the latter case.

An ordinary jump with a known cell left to fly over ignores queued and future turns. A bump can still clear flight and put the body back on the ground before the bridge check. See `engine/crashes.js`'s airBumps. The extra guard leaves the guess alone if a third live snake is flying or has its head one step from that cell. Even a new jump could reach it. Counting wrapped adjacency regardless of actual edge access errs toward keeping the preview. The rider is presumed to be making the predicted crossing. A new rider input can change that premise.

Only a sole occupant triggers rejection. A second support remains possible. Above bark the guard leaves gold alone, including released gold. A held golden turn can discard the remaining route, and a held flight can continue with none left. The preview does not consult future controls. Unknown gold or missing next coordinates, overlaps, possible bumps and gold over bark may still produce false advances. The current-head pit exclusion applies to every flight. This proposal makes no claim about unobserved inputs, terrain changes or other simultaneous powers.

**Sibling call.** The fallback in hopsTo also asks lastsFor. A lone flier already fails that check. With more than one occupant the change leaves bridgeFor alone. The fallback result therefore stands with distinct live snake IDs.

## What let it through

A retained body alone does not establish bridge eligibility. A landing-only check would miss the extra airborne step on the bent-tail board. The paired boards now assert both the isolated offset after meetings and the actual movement. Existing suite coverage was outside this check.

## Verification

With Node 24.22.3, run `node ../lead_plain-output/check.mjs base`, then `git apply ../lead_plain-output/fix.patch`, then `node ../lead_plain-output/check.mjs candidate` from the pinned checkout. The candidate expectation failed first on unmodified main. Both modes passed on their intended trees. Forward and reverse patch checks and whitespace checks passed. Applied only in this scratch clone.

The supplied fixed human replay covers ten runs per tree. Thirteen additional synthetic arithmetic controls per tree cover grounded segments, queued turns, other heads near and far including wrap, another flight, second supports in either order, golden states and missing information. A fixture initially mixed object prototypes across contexts. Using a local direction in the synthetic case fixed the comparison. These controls assert the guess and input immutability only. No actual rendering, final pose, suite or gate was checked. All holds remain.

Read the project and imported builder, security and privacy rules, bug, cleaning, test and shape guidance, design sections 03, 40 and 42 on bridges, jumps and prediction, supplied evidence and replay, lead, powers, step, pits, landing, bump and tuning passages and the declared replay loaders. Preview arithmetic and shape paths serve different readers. Any file split belongs in separate work.
