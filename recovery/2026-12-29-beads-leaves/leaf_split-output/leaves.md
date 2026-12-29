# Falling leaf launches · #843

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The patch affects only `drawLeaves` in `render/core.js`. One gust decision now groups the delay, starting edge and velocity of each launch. Someone checking wind behaviour can follow a single path. The four shared properties and the entire movement and removal loop stay together. Five conditional expressions become one branch. A manual count gives 12 branch points, down from 16. The code gains 11 lines and four block-local numeric variables. No new object, function or array is needed per frame.

The original top-level function declaration, arguments, name and external references are unchanged. The reset in `render/setup.js` and the position before food in `render/world.js` still apply. No factory or separate assignment obscures the declaration for the markup, scope, shape or unused checks. No baseline, gate or test edits. The source-only patch leaves the baseline reconciliation to integration.

## Local verification

Use a fresh checkout at the base with Node 24.22.3 and the three files in a sibling directory named `leaf_split-output`.

```bash
set -eo pipefail
base=626653aed2edf3842c4e19ae5f5fdf1189582b7c
test "$(git rev-parse HEAD)" = "$base"
git diff --quiet HEAD -- render/core.js
node --check ../leaf_split-output/leaves.mjs
node --check render/core.js
git show "$base:render/core.js" | node ../leaf_split-output/leaves.mjs before
git apply --check --whitespace=error ../leaf_split-output/leaves.patch
git apply --whitespace=error ../leaf_split-output/leaves.patch
git diff --check
node --check render/core.js
git show "$base:render/core.js" | node ../leaf_split-output/leaves.mjs after
git show "$base:render/core.js" | node ../leaf_split-output/leaves.mjs controls
git apply --reverse ../leaf_split-output/leaves.patch
git diff --quiet HEAD -- render/core.js
```

Syntax, whitespace, application and reversal passed. Eight deterministic cases matched across 20 calls. The recorder compares random lookups and values alongside the timer and list length, wind and storm reads, resulting state, and the ordered numeric and colour arguments to inert stand-ins. It covers first timing, gust arrival, storm weighting, exact boundaries, quality and reduced-motion skips, resumption, capacity, movement and multiple removals. Ten deliberate changes in memory produced differences, including changing the grouping of floating-point addition. The scratch checkout returned to its original state.

These are isolated source checks. No pixels, performance measurements, browser, engine, project suites or structure gates were run here. The production array is an ordinary array. Its push method is looked up after calculating position and velocity now. Replacing that method during random sampling or installing a getter on it would be observable outside the production assumptions. The actual insertion, order of random calls and schedule updates stay the same.

Read the project instructions and their imports, other-builder and cleaning guidance, relevant code-shape guidance, #843, design notes on art and performance, the leaf source, caller and reset, and relevant shape, markup, unused, scope and render checks. No product fault was identified.
