# Independent review of #843 turn order

Challenged 2026-12-29 on 626653aed2edf3842c4e19ae5f5fdf1189582b7c.
Stance: adversarial.

**9/10 for the detached proposal.** No blocker or behavior change found. One comment blurs an important timing distinction. This review covers the three artifacts named in the brief. It gives no release or integration verdict.

Source count from the review checkout using `stat --format='%n' ../turn_order-output/fix.patch ../turn_order-output/report.md ../turn_order-output/check.mjs | wc -l`.
Both counts: 3 artifacts, 3 entries.

1. **fix.patch** — Nonblocking wording at proposed game/input.js:56. A snake stunned through the next tick can still be stationary when a reversal expires at exactly 60 ms. The test is tick equality or elapsed time below the threshold. The helper handles the reverse-first order only. Suggested comment — “A reverse pressed first counts in the same tick or within CHORD_MS.”

   Job: unforeseen
2. **report.md** — No discrepancy found in the behavioral claims. The proposed source has 12 decision operators outside the helpers and seven in each helper by the stated convention. This alone cannot establish a baseline change.
3. **check.mjs** — Supplemental coverage at lines 60–70 and 123–137. The identity assertion depends on the timestamp differing from the press time. The swipe probes use a matching stamp or a fresh turn. The independent check covers replacement at an identical clock reading and a queued reversal whose direction differs from the stamp. Neither omission indicates a gameplay defect.

   Job: asked

## Reasoning

The ordinary branch uses the last pending direction for repeated presses, with facing as fallback. For reversal legality it falls back to the neck instead. Reversal handling still precedes the capacity check, so correcting slot three can succeed when a fourth append would fail. A correction preserves held input. A successful append consumes it, including when the second direction no longer fits.

The stun helper returns before ordinary handling. Its direct reverse after one compatible choice bypasses the shared append, preserving the earlier stamp. Other eligible presses clear the same array before a possible append. The shared helper observes the original stun decision and short-circuits the capacity test in that case. Keeping these rules separate and writing the common stamp and consumption sequence once makes the ordinary path easier to follow.

The only patch hunk is inside turn. The player default, single clock read and moved calculation are unchanged. At game/input.js:64–68 the last queued direction can trigger a dash immediately if it differs from the stamp. At lines 84–100 and 123–132 the existing dispatch still chooses steering versus swipe and defers host input. At game/friends.js:212–222 validated peer input supplies an explicit snake. The patch makes no change to this boundary, peer validation, scheduling or the engine consumer in engine/step.js:80–85.

## Independent evidence

Ran `node ../turn_reader-output/check.mjs` under Node 24.22.3 from the review checkout, first on the base and then with the proposal applied. Each passed 17 hand-written presses including two inert flash requests. The check uses only turn, swipeTo and moved with a supplied clock and invented objects. It also covers opposite sides of the 60 ms and 300 ms boundaries, two seats, a wrapped neck, stun expiry and a synthetic full queue with held input. Git applied the patch cleanly and reversed it afterward. A final diff of game/input.js was empty.

Read the project instructions and imports, builder and reviewer guidance, security and input rules, bugs, cleaning, tests and test writing, design 42 steering sections, and focused references in game/input.js, game/core.js, game/screen.js, game/round.js, game/friends.js, tuning.js, engine/core.js and engine/step.js. The submitted fixture was reviewed as source. No live dispatch, game, suite or gate ran.
