# #843 · Danger score in the round controller

**Keep the tests first.** The optional patch changes only `dangerOf` in `game/round.js`. Its caller in `game/core.js` updates the score once per tick. Both mood and chatter use the result. The case for touching this function is its proximity to the controller work and a gap in coverage. The issue's historical top ten omits this file.

I found no direct assertion on `dangerOf` or `dangerNow` under `tools/`. The chatter checks in `tools/chatter/06-babble.js` pass their own endpoint values. Design 21 describes a heartbeat past a quarter. The guard in `audio/music.js` includes exactly 0.25, a result produced four cells away. The probe keeps that boundary and brackets 0.6 with 0.5 and 0.75. It makes no assertion about audio output.

**Value and cost.** The short scans stay together. Separate names for proximity and the danger from limited room replace successive writes to a single score. The final maximum shows how they combine. Excluding self and dead rivals applies only to proximity. Any live body can occupy a cell. The patch uses the same two callbacks and adds no globals or temporary collections. It can call built-in minimum and maximum once more each. No speed claim. The cap at 1 preserves overlap and adjacency. The explicit distance cutoff preserves zero beyond four. A clear path contributes zero, which cannot increase a nonnegative score.

The recorded shape entry is 18 branches. By hand the candidate has 15 in the outer function and 2 in its existing occupancy callback, now a block. This is an estimate. No gate or baseline operation ran.

## Reproduction

Use a disposable clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with the supplied output folder beside it. Node 24.22.3 was used. The initial test ran before editing the function. After pinning the candidate hash I repeated both runs, applying the saved diff.

```sh
set -eo pipefail
git show HEAD:game/round.js | node ../danger_levels-output/check.mjs --before
git apply --check ../danger_levels-output/danger.patch
git apply ../danger_levels-output/danger.patch
git show HEAD:game/round.js | node ../danger_levels-output/check.mjs
git diff --check
```

Each run passed 29 cases with zero failures and zero skips. The patch application and whitespace checks passed. The SHA-256 of the ordered baseline records was `09ec5357abdfcd338b481e5190f21b73bea9462c8e3d5cdc7882ca4453ce8705`. Each candidate record was compared directly to its baseline before reporting this digest.

The check extracts only the inspected, hash-pinned function from each input. Frozen synthetic fixtures and mocks cover absent and dead players, a missing board, distances zero through five, nearest selection, dead snakes, body segments, holes, all edges, four directions, the third cell, a blocker beyond it and competing scores. Expected scores and probe keys are explicit. Proxies compare access order and counts for supplied selectors, dimensions, arrays, cells and hole lookups. This excludes built-in math operations. No game initialization, engine, browser, audio, suite or simulation ran. Broader behavior and integration remain unverified.

**Durable route.** In a later authorized change, use a focused Node controller test under `tools/` with the VM approach of `tools/news-starts-test.js` and its own tiny fixtures. Retain numeric and probe expectations, discard the two-source diff, source hashes and property trace, and register the test with the project's test runner. Prove it on unchanged code before considering the patch. Leave baseline reconciliation and project checks to that stage.

Read for this work were #843, AGENTS and its imports, other-builder guidance, security and privacy rules, cleaning, code shape, test writing, relevant game and sound design sections, and controller, test and shape references. No helper agents or dependencies were used.
