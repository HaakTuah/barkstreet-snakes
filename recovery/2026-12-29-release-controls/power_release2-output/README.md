# Releasing a held solo jump after a refused press

The reader's objection reproduces. Hold left on the board, supply a player with an existing flight, press Space, then pause and resume. Lift one control during the quiet beat. The first proposal wrongly recorded the refused Space request. It dropped a genuine mouse release and accepted the refused key's release.

**Smallest correction** — `minimal.patch` adds a single condition to the first proposal. Record the solo jump source only for a living player without a flight. That mirrors the current refusal in engine/powers.js, lines 9–13. The call returns no acceptance signal. The controller still forwards the request as before. A change in what the engine accepts would require revisiting this test.

Each column counts release calls in separate cases during the wake beat.

| Controller | Real left up after refused Space | Left up first in chord after refusal | Refused Space up | Space used only to wake | Older of two accepted controls up |
| --- | ---: | ---: | ---: | ---: | ---: |
| Unchanged | 0 | 0 | 0 | 0 | 0 |
| First proposal | 0 | 0 | 1 | 0 | 0 |
| Shared hold only | 1 | 1 | 1 | 1 | 1 |
| Minimal correction | 1 | 1 | 0 | 0 | 0 |
| Guarded set | 1 | 1 | 0 | 0 | 1 |

**Open choice.** A shared check for jumpHeld also lets a card click or stale touch release another control's jump. The minimal correction keeps the first proposal's most recent accepted source on new paths. Design 40 allows a second waiting press. Neither Design 40 nor 42 assigns ownership when both presses qualify. Running and paused key and touch lifts already release a shared hold, even after a refused press. The minimal correction preserves that discrepancy. The alternative `guarded.patch` allows either accepted press of the same pending jump to release first. It requires a per-round set and another test for a still-waiting request. These are separate alternatives against the original source. Leave the broader ownership policy open.

**Limits.** Neither patch changes normal running pointerup, earlier key and touch release paths, mouse pointercancel, or swipe withdrawal. A withdrawn touch still sends release on lifting during wake unless superseded. The controller never spends a charge or changes commitment. Static reading of engine/powers.js lines 19–24 and 194–202 places launch cost and committed-flight rules in the engine. The check uses a frozen marker, a fixed charge sentinel and dispatch counters. No actual flight, game, browser, engine or peer ran. The new paths exclude online play. No clearance.

## Reproduce

From a clean checkout with Node 24.22.3, use the directory containing this note as D. Both patch streams stay in memory.

```sh
for variant in minimal guarded; do
  patch -s -o - game/input.js < "$D/$variant.patch" |
    node "$D/check.mjs" "$variant" | node --input-type=module
done
```

The script extracts controller handlers and pause/resume with inert dependencies. Each run checks 47 hold cases and six controls on the original, the shared comparison and the supplied variant. Output names selected cases that dispatched a release. Assertions characterize differences, including known failures. To compare the preserved first proposal, pass its patch on the first line of the pipeline and use `first` as the variant. Patch application and JavaScript syntax checks passed.
