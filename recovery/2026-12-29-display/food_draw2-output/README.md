# #843 food effects, explicit selection

I recommend this variant over the two flags. A food kind can now be painted without acquiring glints by default. The effect starts as `null` for each piece, which short-circuits before a deadline read. Only a mushroom selects `spore`, a leaf, goldcap or spill selects `powerGlint`, and a golden apple selects `appleGlint`. Only the two named glints enter the shared glint calculation. The three powers also share their opacity reset. The existing apple and pellet steam paths remain separate because they can fire at equality and while still growing.

The common block emits only with motion enabled, a birth record, size at least one and time strictly after the deadline. Each emission draws the next deadline first, then the original mote arguments. Delays in milliseconds remain 250 plus a random fraction of 300 for spores, 160 plus a fraction of 220 for powers, and 180 plus a fraction of 260 for golden apples.

This is a local consolidation. The classic script shares globals. A new top-level helper would add a global. A private wrapper would change how the hoisted function is initialized, a nested helper would create per-call functions, and attaching a method would extend the existing interface. I kept position, paint and scheduling in `drawFood` with one local variable and no new objects. It still spans 113 lines at depth 4. The shape reader counts 71 branches, down from 74 at the base, versus 68 with the two flags. The explicit checks justify the extra branches over the first proposal. The file is 45,915 bytes.

## Reproduce and restore

Use a clean, trusted local clone at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. This patch applies directly to that base, independently of the first proposal. Its only edit takes `render/food.js` from blob `75d7f89acbf5ed4b29595ddb7d5370ef33e25539` to `209111f22d366004257998c60179e73a18db210a`. The two earlier proof scripts remain unchanged. Run with Node 24.22.3 and the output folders beside the clone.

```sh
set -eo pipefail
git apply --check ../food_draw2-output/proposal.patch
patch -s -o - render/food.js < ../food_draw2-output/proposal.patch | node ../food_reader-output/timeline.mjs
git apply ../food_draw2-output/proposal.patch
git diff --check
node --check render/food.js
git show 626653aed2edf3842c4e19ae5f5fdf1189582b7c:render/food.js | node ../food_draw-output/observe.mjs
```

The observer matched 12,620 ordered events in 20 frames including 250 random draws in normal motion and none with reduced motion. The reader's separate seven-frame timeline also matched, including exact deadline equality, landing, reduced motion, reversed order and fresh tick objects. Syntax and whitespace checks passed. The prepared shape checker with `SHAPE_BASE` set to the pinned revision found no new breach. It leaves 18 unresolved imports outside enforcement and notes older baseline coverage. The path-specific reading helper succeeded with Git access. No baseline was written.

After reproducing, reverse this variant on a copy containing only this change. These steps restored the base here before the first proposal was reapplied and checked byte for byte.

```sh
git apply --reverse --check ../food_draw2-output/proposal.patch &&
git apply --reverse ../food_draw2-output/proposal.patch &&
git diff --exit-code 626653aed2edf3842c4e19ae5f5fdf1189582b7c -- render/food.js
```

The recovery file `recovery/2026-12-27/sequence/12-other-heads.patch` references this script only in the `index.html` tag at lines 914 and 1047. There is no hunk for `render/food.js`. These observations cover synthetic requests and state only. No browser, simulation, established comparison, full suite or integration with #917 ran in this work. The reader's script was reused by the builder. This variant has no separate review verdict.
