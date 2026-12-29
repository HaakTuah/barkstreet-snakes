# Human tail-drop hint

The proposed patch removes the second crawl queue and its free-cell counter. It changes only lines 96–113 within `tailToDrop` at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The existing baseline lists 30 lines, depth 2 and 26 branches. The patch keeps the line count and nesting, removes one loop condition and simplifies the occupancy rule. No claim that it clears the branch limit. Baseline untouched.

## Readings taken

- Map iteration visits appended keys in insertion order. Only unseen cells enter, in the same four-side order. Checking size after each full group of neighbours preserves the original cutoff. The head occupies one entry, so size greater than length means at least length other cells. This saves one array and one append per discovery. Key iteration and computing a release step per segment have costs. No speed measurement.
- Occupied cells stay blocked until the crawl distance reaches length minus the last matching body index. Missing indices mean an indefinitely occupied cell. The straight scan still uses the first matching index, a two-cell limit and a minimum index of three. Holes and fire block the crawl and the approach to a cut. Beyond the cut only board limits, holes and live bodies bar it. Fire there remains allowed, in line with the plain flash design.
- Read the project instructions, manifest, floor and security additions, other-builder and builder guidance, shared work, inbox and workflow rules, bug, cleaning, test, test-writing and code-shape guides. Checked the design index and the cut and tail-drop passages in design 40, tuning constants, the assigned function, shape config and its two tailToDrop entries. A targeted branch-count lookup in the shape reader gave no result.

## Where the hint can mislead

On a synthetic 9 by 9 board with zero-based coordinates, face east with this body from head to tail.

```
(3,3) (2,3) (2,4) (3,4) (4,4) (5,4) (5,3) (5,2) (6,2) (7,2) (8,2)
```

Holes occupy (2,1), (2,2), (3,0), (4,0), (5,1). Leave all other cells empty. Assume one tail step per move and no growth. Both versions return true. The crawl reaches (4,3) in one step, too soon to cross (5,3) on step two. It never revisits (4,3). But north, north, east, south, south, east, east reaches (5,3) on step six after it vacates on step five, then (6,3) in open space. A player could sacrifice length unnecessarily. Removing only (8,2) makes the hint false because (5,2) now vacates on step three, exactly when the crawl can reach it. This is a limitation of the first-arrival approximation. The patch preserves it. No evidence here about how often the lesson appears or a played result.

## Evidence

From the pinned checkout with the output directory alongside it, pass just the function to the isolated check.

```sh
sed -n '91,120p;120q' game/banners.js | node ../pocket_tip-output/check.mjs
```

Node 24.22.3 verified the hunk against the excerpt and passed ten fixed expectations per version. They cover release equality and one step early, fire before and beyond the cut, hole and body beyond, the detour and its shorter neighbour, and ten versus eleven free cells for length eleven. Only the function and synthetic inputs ran. No game, browser, project suite, simulation or shape gate ran. The patch is a local proposal only. All holds remain.
