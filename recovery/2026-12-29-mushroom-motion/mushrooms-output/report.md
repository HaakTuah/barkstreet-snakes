# Mushroom movement and opacity · #843

Local candidate against main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Only the body of `drawMushroomAt` in `render/food.js` changes. The two optional motions share one guard. The wilt still tilts the mushroom in reduced motion. The cap, wisps and wet marks share the same wilt opacity. No new globals, functions, callbacks, collections or per-frame objects. Existing signatures, direct declarations, sprite lookups, transforms passed to the blitter and draw order stay intact.

| Function | Lines | Control depth | Branches |
| --- | --- | --- | --- |
| drawMushroomAt | 41 → 46 | 3 → 3 | 16 → 15 |
| drawMotes | 43 | 4 | 18 |

Counts use the pinned shape entries, a local token count for these simple bodies and inspection of nesting. The first function now appears within 60/4/15. One function entry should drop on a future authorized baseline refresh. No official shape run or baseline edit. File size grew 43 bytes to 45,967, below the 51,200 split mark.

**Why leave the pool alone?** Updating life, drawing glints immediately and batching other shapes by kind and fade are separable jobs. Extracting a direct helper adds a script global. Nesting a helper risks creating a function each frame. Inferring sprite kinds from missing palette entries would couple rendering to table gaps. None seemed worth the risk. A separate pool file could help readers of particle effects if its shared state can be isolated later.

## Evidence and limits

The isolated Node v24.22.3 replay first passed on unchanged code with 112 mushroom calls, 20 pool calls and nine deliberate faults detected. The final comparison includes a changing-getter case and two further controls. All 114 mushroom calls and 20 pool calls matched. All 11 in-memory faults were detected. Whitespace and reverse patch checks passed.

The replay verifies the pinned file digest and byte equality outside the changed declaration. It runs only the two named declarations with fake collaborators. It compares ordered reads, sine inputs, cache requests and hits, drawing calls and arguments, context writes, return values, typed arrays and live counts. Inputs cover reduced motion, both tilt directions, absent and boundary times, wetness above saturation, pop below, at and above one, repeated calls, idle, expiring, mixed and full pools, glints and repeated batches. Unexpected random calls fail. Controls perturb thresholds, a tick read, tilt, wetness, sprite selection, alpha writes and reset, life, buckets, live count and batch order.

This checks calls to the blitter, not its internals or pixels. Cache and context objects are stand-ins. No performance claim. The local-only scope excludes game execution, rendering, browsers, studies, suites, dependency or hosted checks, baseline changes, commits and publication. All integration and review holds remain.

Readings included `AGENTS.md` and its imports, security and privacy, builder guidance, cleaning, code shape, test writing, screen and game rules, public #843, design 04, 05 and 45 and the target source and marks. Node built-ins suffice for this local comparison. No helpers or dependencies were added to the project.

## Repeat or recover

From the isolated clone, with the output directory beside it and after checking stop signals and the pinned revision, rerun the comparison against the current working file.

```sh
git show 626653aed2edf3842c4e19ae5f5fdf1189582b7c:render/food.js | node ../mushrooms-output/replay.mjs
git diff --check
```

To reconstruct the candidate on the clean pinned file use `git apply --check ../mushrooms-output/mushrooms.patch && git apply ../mushrooms-output/mushrooms.patch`. To undo just this patch on the isolated candidate use `git apply --reverse --check ../mushrooms-output/mushrooms.patch && git apply --reverse ../mushrooms-output/mushrooms.patch`. Stop on conflicting local changes.
