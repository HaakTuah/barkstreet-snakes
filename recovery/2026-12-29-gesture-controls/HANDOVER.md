# Barkstreet Snakes · 29 December 2026 · Steering beyond the board

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #843

The [HUD change](hud_controls-output/controls.patch) reuses the existing swiping predicate to suppress page gestures when steering extends beyond the board. It changes one call and one comment. The [reader](gesture_reader-output/challenge.md) caught an overstatement in the first comment. A swipe on the canvas can also start or resume play. The [revision](hud_controls-output/controls.md) narrows the description without changing the call.

Keep the load order check. Both script files must contribute to the same classic script scope before the first control update. The helper is a lexical binding, separate from a property on the global object. The reader found no current use of updateControls with a missing helper. A future standalone HUD test or a change to when the page should block scrolling warrants a new check.

The [beetle tracking investigation](beetle_memory-output/report.md) is independent. It supplies evidence only. The two passes prioritize moving beetles and then reuse or create remaining records. Flattening this logic would obscure assignment or duplicate work. Keep trackBugs as it is.

## Restore and check

Use a separate clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Verify the manifest and inspect the evidence first. Copy the three output directories beside the checkout and strip the final .txt from [order.mjs](gesture_reader-output/order.mjs.txt), [controls.mjs](hud_controls-output/controls.mjs.txt) and [track-bugs.mjs](beetle_memory-output/track-bugs.mjs.txt). From the clean checkout run the order check before applying the proposal.

```sh
git apply --check --index ../hud_controls-output/controls.patch
node ../gesture_reader-output/order.mjs
git apply --index ../hud_controls-output/controls.patch
git diff --cached --check
git write-tree
git show HEAD:game/hud.js | node ../hud_controls-output/controls.mjs
git show HEAD:render/sprites.js | node ../beetle_memory-output/track-bugs.mjs --controls
```

The HUD checks matched 120 traces and caught four deliberate changes. The independent check matched 24 class sequences and detected absent and block-local declarations. The earlier comment version passed the standalone structure check with one obsolete updateControls entry. The revised source differs on comment line 294 only. The tracking check used seven calls and 263 events per version with 11 faults detected.

## Wider check

| Starting point and change | Expected tree |
| --- | --- |
| Pinned main plus this HUD change alone | `291aad1bb7f9cc8b74b6372d997fc17a79b7182c` |
| [Mushroom assembly](../2026-12-29-mushroom-motion/HANDOVER.md) before either additional change | `7b18b0936ba6831b65caf99cc32f3c8002580852` |
| Apply the repaired [result text patch](../2026-12-29-round-results/HANDOVER.md) to that assembly | `296611e83b97078ea189cde5c14e7770310b7569` |
| Apply the HUD patch last | `3f776646581740cc30589ddcaf65b9b4440a452c` |

The tracking check also matched the earlier changes in render/sprites.js on the second row. For controls on the last row, feed game/hud.js from the third tree as the original input. The final 12-file check passed with 120 matching control traces, four detected changes, the markup and parts checks, 695 rules checks and the online, records and service worker suites.

The final structure check read 2,216 functions and 328 imports. It reported 18 unresolved imports and ten obsolete baseline entries, the eight from the mushroom assembly plus endRound and updateControls. No baseline edits. This assembly is separate from the earlier controller tree with a changed baseline. Its failed check remains open. None of these changes fixes the offline Hall ranking discrepancy. Preserve the focused button, duplicate release and stale swipe findings. No real input, rendering, timing or delivery clearance.

## Recovery

Parent `97bfaa082f288357a6252fb1940a1103287fb8b5`, tree `3b32d787ed5f58e03f0af8e3353c945f286d9ab0`. Verify its [manifest](../2026-12-29-round-results/SHA256SUMS) against SHA-256 `1ab5c1904203ccbb4149104068219d05931245cf2f1d3e6c5c07ff418bce9e82`. Check all 3,170 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
