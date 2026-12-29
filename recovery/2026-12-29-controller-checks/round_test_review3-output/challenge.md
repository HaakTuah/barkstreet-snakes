# #843 final controller test review

Stance: adversarial.

Score 10/10 for the isolated test scope. No unresolved findings in the revised addition. The earlier first-draw gap is resolved. No project-wide readiness or release verdict.

## Reproduction

From a clean checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with both third-round output folders beside it, run

```sh
git apply --check --whitespace=error ../round_checks3-output/controller.patch
node ../round_test_review3-output/check.mjs
```

Both succeeded. The independent script pins both inputs by digest and runs only the reviewed addition and isolated controller with synthetic bindings. Each variant gets a fresh VM.

## Results

The clean run passed all 55 assertions under Node 24.22.3. Lines 14–23 of `tools/chatter/07-round-sound.js` check the first draw, clear the captured calls, then check the redraw for silence. The observer verified 22 alternating pairs and 11 danger checks. Ignoring the first sample of each tick now causes 20 failures, ten missing first-draw cues and ten unexpected redraw cues on the same frames. The prior combined-draw check missed that fault entirely.

All 17 prior faults still caused failures. Each number counts assertions failing with just that fault in memory.

| Fault | Failures |
| --- | ---: |
| Drop interpolation | 2 |
| Ignore pause | 2 |
| Exclude the exact warning boundary | 1 |
| Restart a late drum at zero | 2 |
| Suppress a fresh board's drum | 1 |
| Include the look cutoff | 1 |
| Include the home cutoff | 1 |
| Ignore holes | 1 |
| Ignore own body | 1 |
| Count dead heads | 4 |
| Drum once per board | 1 |
| Look once per board | 1 |
| Reactivate the last gaze after a strike | 2 |
| Drop the first strike's zero fallback | 1 |
| Fix rate at two | 2 |
| Ignore other bodies | 1 |
| Ignore AI heads | 1 |

The report's counts and stated scope match these observations. For precision, frame 80 is drawing time 80, integer tick 81, with the defensive stale target. The prior discovery and scoping conclusions stand. The header inventory remains an integration note. Seat resolution, real audio, rendering, actual frame timing and any future move are outside this proof. No earlier suite part, author script, game loop, engine, browser, simulation, gate or CI ran. CI pins Node 26.14.0. The checkout and earlier review files remain unchanged.
