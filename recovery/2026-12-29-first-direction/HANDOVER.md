# Barkstreet Snakes · 29 December 2026 · The first direction and its hint

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A direction that both starts and steers

The first directional key can start the round, queue a valid turn and still leave the steering instruction beside YOU. The [writer](first_steer-output/report.md) and [independent reader](first_reader-output/challenge.md) trace it to the state check before starting or resuming the round. The marker is allowed to linger. Design topic 30 gives the instruction a different lifetime.

Use an invented living player heading right. These four sequences each queue up. Main leaves the instruction active with the steering flag unset. The [detached correction](first_steer-output/fix.patch) clears it while preserving the marker calls, deadlines and direction routing.

| From ready | Where the turn arrives |
| --- | --- |
| ArrowUp | First Go |
| Enter, P, W | Paused before Go |
| Enter, Enter, P, ArrowUp | Returning from a running round with the hint still active |
| Enter, Enter, R, ArrowUp | Keeping the current round after a restart question |

The patch treats a directional press reaching the existing heard callback as finding the controls. That extends the countdown convention to a straight-ahead direction and a held reverse, even without an immediate turn. All six of those start and wake cases change. Retire the instruction only after a successful turn if the intended rule is stricter, but check consistency with countdown first. A quiet wake does not create a hint once it has expired. On a pre-Go wake the instruction can be requested and removed within the same handler. No proof a real touch reaches the board under an overlay.

## Restore and verify

Use main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and Node 24.22.3. Restore the inert check files to .mjs in sibling directories with their original names. Preserve the patch beside the first writer's check. It touches only game/input.js. Its separate main-based tree is `a2ff76417a3417271731d503df22b52b626be1f7`. The installed structure check passed there, noting the old steerTo listing as obsolete, with 2,189 functions and 328 imports. No baseline change.

- Run `node --permission --allow-fs-read=. ../first_steer-output/check.mjs` on each of the two trees. The [original check](first_steer-output/check.mjs.txt) exited 1 with precisely the four stale hints on main and 0 on the isolated correction.
- From clean main run `node ../first_reader-output/check.mjs`. The [independent branch comparison](first_reader-output/check.mjs.txt) checks the hunk digest, direction, held reverse, deadline and message paths. It passed.
- From the [steering hint assembly](../2026-12-29-steering-hint/HANDOVER.md) at `f4fc77abcc3127b95fbda7ae61da8e4d7552a4fa`, run `node ../first_steer2-output/check.mjs` then add `--patched`. The [adapted checker](first_steer2-output/check.mjs.txt) pins all four files, finds ordered boundaries and applies the same hunk in memory. The [assembled comparison](first_steer2-output/report.md) had the same four failures, then none.

These checks use an inert key listener, a fixed clock and call recorders. They do not cover live browser state, network delivery, speech, device hit testing or what is visible between frames. Keep this behavior change separate from placement cleanup and the question of switching sides.
