# Ledge contacts on both sides of a gap

**Use this separate patch in place of the first boundary proposal.** It targets the pinned main version of `render/bird-perch.js`. It overlaps the cleanup in the same function. Neither the earlier drafts nor the integration were changed.

**Cause.** The original position check can round a touching edge into a word. My first correction made each candidate agree with the boundary that generated it. That missed a second source of error. Independent conversion of the two sides of a gap can put the lower bound one representable step above the upper bound. The check then rejects an exact CSS fit.

**Correction.** Keep main's edge arithmetic and allow a few rounding steps at the scale of the fixed board. The allowance at each obstacle edge is `4 * Number.EPSILON * SIZE`, about 6.82 × 10⁻¹³ board units or 3.39 × 10⁻¹³ CSS px for a 382 px board. This accounts for conversion of the two ends, positioning and reconstructing an edge. It stays fixed in board units regardless of obstacle count and does not move the candidates. An actual intrusion within that very small allowance can count as contact. The existing 1.5 px padding remains. Screen bounds, tie threshold, facing and order are unchanged. The same test protects words and foliage, including button snaps.

## What the bird does

The table gives the horizontal origin in CSS px. All cases use a 390 px wide screen with a 382 px board.

| Constructed case | Main | First correction | Revised |
| --- | ---: | ---: | ---: |
| Exact gap, no alternative | 253.629 | 259.707 | 253.629 |
| Exact gap, far alternative | 253.629 | 26.645 | 253.629 |
| Nearer gap missed by both | 257.055 | 257.055 | 317.430 |
| Caption ending at 90.046875 | 245.501 | 192.745 | 192.745 |
| Switch starting at 293 | 202.672 | 264.721 | 264.721 |

The first two rows fit exactly between 239.921875 and 281.984375. The first correction alone let the padded box enter the label by 6.078125 px in the first row. The revised box touches both edges. In the third row it now occupies [303.625, 346], also an exact fit. This establishes the geometry only. Actual label positions, font ink and device visibility are unverified.

## Evidence

- Node 24.22.3 reproduced the independent challenge on main. The new check failed on main at the caption. It compares the baseline, the first predicate substituted in memory, and the revised source. Run `node check.mjs BASE_FILE REVISED_FILE` with the two versions of the perch script.
- All 28 cases passed. Each of the three exact-gap cases includes changes of ±1/64, ±10⁻⁸ and ±10⁻¹² CSS px. Narrowing even by 10⁻¹² forces the farther position or the word-free fallback. Widening permits the near gap with the existing tie order. The remaining checks cover both directions, grips, no-room fallback and a tie.
- The earlier 19 boundary cases, eight rim contacts and 26 placement controls also passed. Syntax, whitespace and patch applicability checked. No engine, renderer, browser, layouts, gates or suites ran. No commits. All holds remain.

**Readings taken.** Same pinned instructions, imports, privacy, builder, bug, cleaning, test and shape guidance and named phone and woodpecker design and code as before. Also the independent challenge and named isolated checks. The first correction's evidence lacked a gap bounded by two simultaneous contacts. The new check exercises this with and without a clear alternative. No helper agents.
