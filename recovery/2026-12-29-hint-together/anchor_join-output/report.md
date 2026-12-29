# Steering hint integration

On 626653aed2edf3842c4e19ae5f5fdf1189582b7c both supplied patches applied together without conflict. Only that combination passed the two placement checks and all 18 first-direction cases. These are two independent behavior changes. Neither is evidence of unchanged behavior for a cleanup.

| Candidate | Placement failures | Stale hints | Exit |
| --- | ---: | ---: | ---: |
| Main | 2 | 12 | 1 |
| hint_anchor2 only | 0 | 12 | 1 |
| first_steer only | 2 | 0 | 1 |
| Both | 0 | 0 | 0 |
| Wider anchor2 assembly, placement only | 0 | 12 | 1 |

## What changed

- With a 240 px board and a 60 by 20 hint, a moving speech bubble first forced the hint left. When the right side stopped fitting, main moved the still-clear left hint from the upper row to the lower row at y 135. The placement patch kept y 85. In a separate opening at exactly four pixels of margin, main jumped from the left side to x 176. The patch followed the head to x 90. Main retained an array index even when the available spots changed. The new state remembers the side and row and resets on a fresh show.
- A direction from ready, a nap before Go, a nap after Go or Keep playing was heard but missed the prior state check. Each left a stale hint for a turn up, a press straight ahead and a reversal. The dismissal patch retires the hint where the direction is heard. Countdown and running already dismissed it. The synthetic queue, held reversal, press, dash request, YOU marker and its deadline matched in all four versions. Keep playing retained the longer deadline.
- The combined run checked actual hint initialization, a gap of four pixels and just below, moving the same bubble, hiding and reopening while unsteered, and trying to show and reposition again after steering. No stale hint returned. Waking without steering kept the hint.

## Reproduction and limits

From the candidate root run `node ../anchor_join-output/check.mjs` on Node 24.22.3. The probe takes no arguments and reads the working files. It requires unique named declarations and reviewed fragment digests before running isolated code. In-memory checks of the guard rejected a duplicate steerTo, a missing bubbleBoxes and an edited showSteerHint. The expected outcomes are independent of the selected source. A failure exits nonzero.

The probe calls steerTo directly. It uses real local turn, countdown, nap, HUD and bubble logic with inert substitutes for display, elements, sound and clock. It checks the frame placement guard only. It does not show real screen layout, key event delivery, online behavior or full game behavior. The interpretation of first direction includes same-heading and reverse presses, consistent with countdown behavior. The placement expectation follows the HUD comment about holding a clear spot. Design 30 requires clearance but does not specify every tie. The supplied patches were reversed in the isolated checkout after testing. The named product files had no remaining diff. No suite or gate ran.

## Readings

AGENTS and its imports, other builders, reviewer and review guidelines, floor input rules, SECURITY, bugs, cleaning, tests and test writing. Design 30, The first seconds. Relevant steering sections of game/core.js, game/hud.js, game/input.js, game/round.js and game/toasts.js. The first_steer and hint_anchor2 patches and their probes, plus the first_steer2 probe. The wider assembly was read only.
