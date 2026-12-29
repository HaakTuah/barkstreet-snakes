# Barkstreet Snakes · 29 December 2026 · How to restore the player lessons

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Can the player still turn?

**Entry 4 is independent. Its personal speech work is unfinished.** Start from [the first useful turn](../2026-12-29-first-bite/HANDOVER.md) on clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Heading east at (9,10), turn north to the apple at (9,9) on the exact starvation step. The snake eats and survives. Going straight kills it. With little time to act, keep both the head and the turn visible.

| To check | Use | Decision |
| --- | --- | --- |
| Two short lines at length three | [Single code patch and optional separate design text](../2026-12-29-steer-first/HANDOVER.md) | A proposal only. Never apply the component patches too. |
| When the food line goes missing | [Independent failing case](../2026-12-29-first-dash/teach_one-output/challenge.md) | **Hold.** Drain the waiting banner at three while the bubble has no place. A meal and growth to four can still leave the player hungry and unwarned. Draining after growth succeeds. |
| What stays clear | [Apple and turn](../2026-12-29-apple-turn/HANDOVER.md), [earlier hint](../2026-12-29-first-hint/HANDOVER.md) and [replacement](../2026-12-29-steer-first/HANDOVER.md) | Use the replacement. No real screen, sound, assistive speech, user, comprehension or tone verdict. |
| A warning after a meal | [Snow and ordinary banner](../2026-12-29-last-meal/HANDOVER.md) | Keep both the former queue cases and the new failure. Only a genuinely displayed reminder counts. |
| Whether a rule repeats | [Status versus instruction](../2026-12-29-status-words/HANDOVER.md) | A changing count or danger is useful beyond two encounters. The alternative and its tradeoff remain visible. No device key in the first patch. |
| Which move to avoid | [Dash and rim checks](../2026-12-29-first-dash/HANDOVER.md) | Offer danger before totals. The warning can outlast the time available. Keep the controls and visual cues. Standalone controllers only. |
| Movement and credit | [Crossing guide](../2026-12-29-game-guide/HANDOVER.md), [airborne bump](../2026-12-29-air-bump/HANDOVER.md), [crawl](../2026-12-29-early-crawl/HANDOVER.md) and [detour](../2026-12-29-tail-detour/HANDOVER.md) | Keep the four-move seat difference, failed proposed fixes and remaining rule questions. Do not generalise from a single landing. |

## Reproduce in isolation
1. Inspect the [recovery inventory](../2026-12-29-lesson-checkpoint/HANDOVER.md) and verify its checksums before any later authorised use.
2. In a separate disposable checkout of pinned main, use `git apply --check --index` then `git apply --index` on [first.patch](../2026-12-29-steer-first/teach_packet-output/first.patch) exactly as saved. Require `git write-tree` to return `435406eab36ffcc01528d795a6efa09d6babd736`. The unchanged structure check and five offline suites passed on that tree. Those passes do not answer the new failure.
3. After inspecting the [failing check](../2026-12-29-first-dash/teach_one-output/check.mjs.txt), copy it as `check.mjs` in scratch and run it from the patched checkout using Node 24.22.3. The second assertion fails with zero against one. Line slices depend on this tree. Recheck both outcomes after a correction. Keep a queued or already shown banner from being repeated. Keep the alarm once.

The first parked delivery remains #914 before #878, then #885 and #913, then #918 after #913. Keep #917 separate. This sequence is distinct from the held main queue and the independent teaching lane. Design 30 marks the bird built. The voice precedes the coach, pictures and guide reset. No permission to revive a stopped comparison, alter a branch under review or release these changes.
