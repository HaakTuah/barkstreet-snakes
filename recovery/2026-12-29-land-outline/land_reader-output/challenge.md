# Independent challenge to the land tracing change

**Verdict** — No blocking or nonblocking defect found in the proposed change to `render/land.js` at lines 54–59 and 73–81. The single flag has a useful, precise meaning. The patch preserves the ordered trace and the derived side kinds for every stable occupancy mask on the configured grid. This is a focused technical review, with all existing holds unchanged.

## Why destructive clearing works

Let E be the exposed sides at the end of construction and V the sides the walk has emitted so far. In the base, the two arrays encode E and V. The patch represents E minus V in one array. Both versions start with V empty. The outer scan selects exactly the same least remaining side. The apparent risk is the inner test, since the base only tests whether a nonnegative successor is unseen. Every nonnegative successor in the two outgoing slots came from a side inserted into E in this very call. The table resets to −1, and a walk never edits it. On those candidates being unseen and being in E minus V agree. Both versions reject a negative sentinel before indexing. Each emission removes exactly one remaining side. By induction the next choice, loop breaks, starts, coordinates, side IDs, loop count and final offset match step by step. No later kind computation reads either flag. At lines 399–403 the same side and same other and lost inputs give the same kind, including lost taking precedence over contested.

For correctness independently of the base, pad the grid with empty cells. At a vertex the four surrounding occupancy bits in circular order have zero, two or four transitions. Each run of solid quadrants has one incoming and one outgoing boundary segment. Two runs occur only across a diagonal. Then both arrivals leave along their own cell because the second slot is selected exactly when it matches, otherwise the first matches. Thus the fixed successor relation permutes exposed sides. Each cycle closes, even when a walk visits the same vertex more than once. No cleared flag is needed to choose the next edge. There are at most four sides per cell and at least four edges per cycle, so the loop offsets including the sentinel fit. Grid coordinates through 24 fit the existing signed bytes.

The reset at line 59 still clears both construction buffers. The output prefix and its terminal offset are rewritten even after a much longer call, with zero loops and offset zero on empty input. The only intentionally changed final state is private scratch. In the files examined, `tOpen` and `tSeen` have no readers outside this function. The two hole calls use the trace outputs. The row runs in `render/shadows.js` use separate `pitPend` storage with distinct carry states. This argument does not extend to collapsing those states.

## Independent evidence

Node 24.22.3, base blob `e78c774`, candidate `b49c2ae`. From the review clone with the supplied patch applied and the index unchanged, run

```sh
git cat-file blob :render/land.js | node ../land_reader-output/check.mjs
```

Only the extracted numeric trace and the kind loop preceding path construction ran. The checker compared exact active arrays and verified the input stayed unchanged. Independently it counted occupancy transitions, verified unit directed edges with solid cells on the right, reconstructed side identity and kind from geometry, checked the turn at every destination including loop closure, tested uniqueness, minimum starting side and ascending loop order, and checked total signed area.

All 5,152 calls per version agreed. There were 305,816 directed sides per version, comprising 24,060 of kind 0, 22,783 of kind 1 and 258,973 of kind 2. The local patterns cover every 3 by 3 bit mask at each board corner and in the interior, also complemented over the full grid. The remaining calls include two checkerboards, diagonals, crossing gaps, concentric rings, edge-connected teeth, a winding strip, nonunit occupancy, and repeated full and empty inputs. Those cases ran once with different stale scratch values forced into each version and once with natural reuse.

## Cost and scope

The patch removes one persistent 2,304-byte typed array payload and one 2,304-byte fill per call. The remaining flag still gets one write per emitted edge. The two full scans, fixed outgoing table and asymptotic cost stay the same. No elapsed speed claim. The new comment makes the mutable meaning explicit, and keeping the reset makes consecutive calls easy to reason about.

Read the project instructions and imports, other-builder and reviewer guidance, both review guidelines, security and privacy rules, bug and cleaning guidance, tests and test-writing guidance, the supplied patch and relevant references in land, holes, flags, shadows, core, world, setup and tuning. The supplied patch applied cleanly and its diff passed the whitespace check. No renderer, game, project suites or release checks ran. The proof concerns numeric traces and the active kind prefix only.
