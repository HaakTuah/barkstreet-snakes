# #843 revised controller test

Stance: adversarial.

Score 9/10. The two earlier blockers are resolved for this additive test. The revised report's 22 frame and 11 danger checks agree with the isolated run. This supports the specified controller cases. Integration and proof of any later move remain open.

## Recheck

From a clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, with both revised output folders beside it, run

```sh
git apply --check --whitespace=error ../round_checks2-output/controller.patch
node ../round_test_review2-output/check.mjs
```

Both succeeded. The independent script checks the reviewed bytes, runs only the new part and isolated controller with synthetic bindings, then changes one condition at a time in memory. Node 24.22.3 passed 33/33 clean. Each number below counts failed assertions after a single change.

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

All seven earlier misses now fail. Lines 36–50 of `tools/chatter/07-round-sound.js` keep the gaze through both strikes on one board and check later redraws. Lines 84–89 distinguish a nearby AI head from a distant AI whose tail blocks the guest. The stale target at line 71 is explicitly defensive. The drawing time is 80 and the fixture's integer tick is 81, a small distinction from the report.

## Residual finding

**Nonblocking, lines 17–20.** The frame helper still adds two draws before checking. A separate counterexample that ignores every first sample of a tick passes 33/33. This can delay a cue or omit one on a tick drawn just once. Check the cue list immediately after the first call, clear it, then require silence on the redraw. The later half-tick checks already catch the earlier retained-gaze defect. This remaining limitation concerns first-draw precision.

Job: unforeseen

## Boundaries

The prior review's discovery, naming, test-home and privacy assessments still hold. The new declarations are inside the same block. The reported header discrepancy remains an integration note. The render checks in `tools/render/07-woodpecker.js:187–209` address ordinary synchronization. This isolated check measures synthetic controller calls and danger scores. The suite helper counts all checks, whereas the report's standalone helper stops on first failure. No author command, earlier suite part, engine, browser, live audio, integration, project gate, simulation or CI run was used. CI pins Node 26.14.0. No source edits.
