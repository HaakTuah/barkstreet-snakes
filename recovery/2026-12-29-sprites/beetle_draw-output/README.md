# Direct beetle drawing · #843 · local proposal on hold

The patch changes only the drawBeetle section of render/sprites.js. The draw entry handles lookup, position, pop, turn and depth. Five block-private functions handle placement and drawing. They are created once at script load. No new shared names, arrays, closures or objects in the frame path. The cost includes extra private calls and two eight-argument signatures. No performance claim.

## Scope and risk

The sole direct caller found in tracked project code is drawFood in render/food.js. It calls trackFood then trackBugs before the food loop. Each beetle goes straight to drawBeetle(f, alpha, now) and continues before the onBoard check. index.html puts render/sprites.js before render/food.js. No caller, tracking, repeated-tick or cell-reuse change is proposed. Prior findings stand independently.

The proposal has the same 76 top-level names. A global var and named function expression retain a writable drawBeetle with name and arity after load in the isolated Node script. At script entry the old function is already initialized. In a fresh scope the new binding holds undefined until assignment. The private const helpers are ready only after the block runs. Errors during loading or a pre-existing binding could also give different results. The expression has a private self binding. There is no self reference or earlier reference in this script. FunctionDeclaration selectors and anchored searches for the original declaration would lose it. scripts/codemap.sh finds the labelled section and five helpers, without the former function signature. The project parser still recognizes drawBeetle. The proposal reads back st.dig immediately after writing it on a plain look record. This assumes ordinary data properties. These are review points.

## Direct evidence

Node 24.22.3 only. trace.mjs isolates the section between fixed neighbours and rejects differences outside it. It compares ordered helper calls, Canvas method arguments and property writes, deterministic random consumption and state writes with strict deep equality. Cases also assert independent expectations. Fresh stand-ins for each case include pop, scurry, digging, drawing and colour helpers. They do not exercise real helper internals, pixels, native rendering, a game, timing or integration.

The original passed first. The proposal matched all 134 cases, 9,665 events per version. See result.txt for SHA-256 digests and scope results. Cases cover missing state, invisible and overshooting pop, ordinary, stale, missing-source and scurried motion, alpha endpoints and interiors, wrapped or immediate turns, frame deltas, scared and reduced motion, gold, glint cutoff, depth and shadow cutoffs, and the 2.7 and 3.4 second cycle boundaries. Depth 1 is an injected defensive case. The real digOf caps lively motion at 0.95 and returns 0.5 for reduced digging. Eight deliberate changes in memory are detected, including reversing fill and stroke on open wings. A preliminary control tried this reversal with wings closed and correctly showed no change. The corrected control uses open wings.

## Structure and outstanding work

The installed shape check with pinned SHAPE_BASE exited 0. It read 2,193 functions and 328 imports with 3,079 listed breaches. It reported exactly one obsolete listing, drawBeetle at 107 lines, depth 2 and 52 branches. Keep this and the older baseline's unrecorded checks on test execution and raw input on hold. The check also left 18 unresolved imports and noted existing clock and process matches in 4 and 3 of 20 test files respectively. No baseline writes. No project suite, browser, simulation, hosted work, approval or clearance. Quick and integration checks remain with the coordinator.

| Function | Lines | Depth | Branches |
| --- | ---: | ---: | ---: |
| drawBeetle | 17 | 0 | 12 |
| paintAt | 23 | 1 | 14 |
| wingLift | 4 | 0 | 4 |
| glowAndShadow | 16 | 1 | 7 |
| legsAndWings | 37 | 2 | 6 |
| shell | 28 | 2 | 9 |

## Reproduction

Use a clean disposable checkout of 626653aed2edf3842c4e19ae5f5fdf1189582b7c with the evidence folder as a sibling. Set E to that folder and CORE to the matching installed core directory with its existing parser. Run from the checkout root under Node 24.22.3.

```sh
set -e
base=626653aed2edf3842c4e19ae5f5fdf1189582b7c
test "$(git rev-parse HEAD)" = "$base"
test -z "$(git status --porcelain)"
git show "$base:render/sprites.js" | node "$E/trace.mjs"
git apply --check "$E/proposal.patch"
git apply "$E/proposal.patch"
git diff --check
node --check render/sprites.js
git show "$base:render/sprites.js" | node "$E/trace.mjs"
git show "$base:render/sprites.js" | node --expose-internals "$E/scope.cjs"
bash scripts/codemap.sh render/sprites.js
SHAPE_BASE="$base" node "$CORE/scripts/shape.mjs" checks/shape.json
git apply --reverse "$E/proposal.patch"
git status --short
```

Read AGENTS.md and imports, project security, builder and Codex guidance, cleaning and code shape. The local reading script used the cleaning kind and render/sprites.js path. It required Git subprocess access. The scope probe uses Node's bundled parser as in tools/scope-test.js. The function measurements use javascriptFunctions from core/scripts/javascript-functions.mjs.
