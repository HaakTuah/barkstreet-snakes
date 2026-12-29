# Barkstreet Snakes · 29 December 2026 · Display work for #843

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Two independent changes

Use a clean main checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with tree `540abe9b561eacc56774fbebe7224e378109a5d1`. The proposals are separate. Both applied together yield tree `2fb7696553698b213595134ccede8aa2941902b2`. No installed tests, game rules, global names, thresholds or baseline entries change.

**Player status.** The [HUD proposal](hud2-output/hud.patch) leaves the season, score, best, leader, tag iteration and rival note in `updateHud`. It separates tag updates, accessible text, flags, controls, chips and readiness. Both markup writes retain the original expressions with direct calls to the existing chip function. Independent review confirmed this on the revised source. The function went from 78 lines with 75 branches to 19 lines with 14. Total branches across this logic remain 75. This splits responsibilities without reducing the number of decisions.

- The [whole-script comparison](hud2-output/hud-probe.cjs.txt) matched 19 frames and 1,002 operations each for keyboard and touch. It includes forced writes, cached values, hunger, growth, leadership, power changes and readiness. The [independent probe](hud_reader-output/observer.cjs.txt) matched 1,119 observed operations.
- All 44 shared names remain. The new `updateHud.tag` is an enumerable, writable, configurable function property. In a synthetic case a forwarding wrapper that replaces the global function works on main and throws a TypeError here. No installed wrapper was found. Loading only the declaration also loses the helper. In particular, the earlier uninstalled HUD example selects too little source. Keep it separate. No selector was changed. Recheck whole-script behavior after the #783 round-state move and #917 note changes.
- Extra function calls can affect timing. Performance and real display behavior are unmeasured.

**Food effects.** The [revised drawing option](food_draw2-output/README.md) starts each item with no effect. Only explicit selections allow spores and glints. It consolidates scheduling and the opacity reset while leaving steam on its own timing. The function stays 113 lines and four levels deep. Its branch count fell from 74 to 71. It still combines placement and painting.

- The [scripted comparison](food_draw-output/observe.mjs.txt) matched 12,620 operations over 20 frames, including 250 random calls. A [second timeline](food_reader-output/timeline.mjs.txt) matched seven frames. The [selection check](food_reader-output/addendum.md) confirmed that only three explicitly selected items tested deadlines and emitted particles.
- The probes verify calls and state. No browser, pixel comparison or game measurement ran.

## Restore

In Bash use a fresh directory, with `base` a clean main checkout, `folder` the absolute path of this verified evidence folder and `scripts` the path of the existing prepared core scripts. Inspect the texts first. Use LF and Node 24.22.3.

```sh
set -eo pipefail
cp -R "$folder"/{hud2-output,hud_reader-output,food_draw2-output,food_draw-output,food_reader-output} .
for source in *-output/*.txt; do cp "$source" "${source%.txt}"; done
cd base
git apply --check ../hud2-output/hud.patch ../food_draw2-output/proposal.patch
patch --silent -o - game/hud.js < ../hud2-output/hud.patch | node ../hud_reader-output/observer.cjs
patch --silent -o - render/food.js < ../food_draw2-output/proposal.patch | node ../food_reader-output/timeline.mjs
patch --silent -o - render/food.js < ../food_draw2-output/proposal.patch | node ../food_reader-output/selection.mjs
git show HEAD:game/hud.js > ../hud-before.txt
git apply --index ../hud2-output/hud.patch ../food_draw2-output/proposal.patch
git diff --cached --check
git write-tree
node ../hud2-output/hud-probe.cjs ../hud-before.txt game/hud.js
node ../hud2-output/hud-shape.mjs ../hud-before.txt game/hud.js "$scripts"
git show HEAD:render/food.js | node ../food_draw-output/observe.mjs
```

## Wider comparison

On another copy of main, combine the [four controller changes](../2026-12-29-interactions/HANDOVER.md) at tree `3c967041239b8d015d92fc87c44eddb59a4508e2` with the [revised main hunger option](../2026-12-29-hunger/hunger2-output/hunger.patch), then these two patches. Verify tree `ca39d5944a2e433a06f9bfca3cf5f542d23cd345`. No extracted round record in this comparison.

The 695 rules checks, online, records, service worker, markup, crossings and 54 lesson keys passed. The earlier focused controller checks, five warning routes, nine episode cases, the lean recurrence challenge and both builders' display comparisons passed. Shape against main passed with the unchanged baseline and reported the old `updateHud` entry as obsolete. The reader saw 2,197 functions and 328 imports, with 18 unresolved imports noted. Keep any baseline reduction for its own authorized change. No live integration or full browser suite.

## Recovery

Parent `4c3d7e29e3b1bb3d1493b304318afc818c9b99e5`, tree `d898e8d9d357012b37fb7b271cdfe33c04ffc2c1`. Verify its [manifest](../2026-12-29-hunger/SHA256SUMS) against SHA-256 `4b3be4e027521d5ed9c4497a0042a228f001abbb75600e41dfa6f15d6709b589`. Check all 2,923 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
