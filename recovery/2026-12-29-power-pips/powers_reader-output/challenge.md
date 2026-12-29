# Independent challenge of #843 pip placement

**No blocking regression found in the detached hunk.** Keep the strict comparison and early return. Moving the flag to the start of the search is safe here. The only intervening helper, `pipArc`, writes the shared array and shift fields without reading the flag or calling back into placement. The old code set the flag at the end of that same search. The new flow separates a successful turn from the final restore and shift, making the lifetime of the shared coordinates easier to follow.

## Evidence

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The adjacent `check.mjs` verifies the exact patch digest and original hunk, then splices the hunk in memory. Node 24.22.3 ran two isolated copies of the selected source from `render/marks.js` lines 7–55 and 158–184, with an animation map, drawing recorder and a wrapper logging actual arc calls. The design’s sharp-point factor 1.3 stands in for STAR_TIP, whose definition is outside the permitted lines. This exercises the Star branch without establishing its production radius.

All **2,713** paired calls agreed exactly, including attempted angles and scores, final shifts, radius, moved flag, entire buffer, reuse versus allocation, draw arguments and star offsets. The harness’s initial straight-line expectation grouped floating-point additions differently. Correcting its parentheses removed that one rounding mismatch. Before/after comparisons stayed exact.

- **1,161 placements.** A straight fit stays put. At (16, 384) with one leap, head radius 17.28 and back angle 1.8, the first swing to 1.75 fits and ends the search. A wrapped head at x = −64 skips the search even with overflow. Zero charges clear movement and shifts, leaving old coordinates unused. Six fit the original buffer. A synthetic seventh causes growth, after which one reuses it without overwriting the tail.
- **No fit.** With three of each at (16, 16), back angle 0, all 125 candidates miss. Both restore the +0.60 candidate, then add roughly (0.762, 11.666) to each centre while retaining its spoke. At back angle π/4 the ±0.20 candidates tie exactly at 12.359936067102723. The first (+0.20) wins. Changing less-than to less-than-or-equal would switch the result. This diagonal is a direct mathematical input. A cardinal case establishes that fallback itself needs no diagonal.
- **16 draw calls.** All count pairs from zero to three per kind produce one call per charge, leaps first, preserving radius and the wider angular gap between kinds. The zero call is a direct boundary check. The body normally skips it.
- **1,536 star calls.** Four cardinal directions, four corners, one edge and one interior cell, both head variants and both wrap settings across all count pairs. Star centre plus vertical reach remained within the board. For no pips, the prior buffer state does not decide the offset.

Scores are nonnegative for finite ordinary inputs. Zero is already optimal, so returning before updating the local minimum preserves the first fit and its buffer. If all miss, strictly improving scores alone replace the earliest minimum. The last trial need not be the best, so restoring the chosen arc before reading its shifts matters.

## Bounds of the claim

The count pairs follow from `tuning.js` lines 64–72 and design 40, “Holding more than one”. From zero, one pickup gives two, spending one leaves one, and a second pickup at two caps at three. Both kinds can coexist and spend separately. This constructs the count pairs under the stated rules without asserting that every pose, charge history or animation phase was played. Placement checks also used swell 0, 0.38 and 0.5. For six at rest the arc spans 2.354 radians. At the top-left cell centre with radius 32 and margin 10.21, the inward angular interval is only π/2 + 2 asin((16 − 10.21)/32), about 1.935 radians. A pure turn cannot fit this arc.

**Existing mathematical limit, nonblocking.** At `render/marks.js` lines 53–54 the score sums absolute net shifts on each axis. Opposing edge violations can offset each other when a span exceeds the available board. A synthetic head radius of 1,024 leaves centres outside after fallback in both versions. This does not establish a reachable gameplay defect. No change proposed for that input.

Design 03, “Star” and “Telling powers apart”, concerns shapes, spacing, outlines and visibility. Arithmetic agreement and the tested centre margins do not prove perceived contrast, freedom from occlusion, phone legibility or clearance throughout animation. No renderer, game, browser, project tests or gates ran. This is a local challenge only. All holds remain.

Read AGENTS and its imports, other-builders, reviewer and both review guides, security, bugs, cleaning, code shape, tests and test writing, relevant tool and strength guidance, the design index and named sections, the bounded marks source, relevant constants and call sites in render/core.js, render/bodies.js and tuning.js, and the detached patch.
