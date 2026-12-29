# Barkstreet Snakes · 29 December 2026 · A held crossing after losing focus

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keep a held jump attached to one move

This is a solo alternative to the [earlier held-jump attempts](../2026-12-29-held-jump/HANDOVER.md). The earlier banner proposals and these input changes must stay separate. With an immediate directional portal, a stationary finger can fail to request the jump over a hurdle on the other side. Merely arming early can turn a later genuine tap into a forced leap over empty ground.

The [first solo proposal](touch_local-output/report.md) checks the route at the hold timer, then again as the move begins. A pending jump that never started is withdrawn at the end of that step. Its 48 writer checks passed, but `atExit` had 20 branch points on the unchanged structure check. The [first challenge](touch_reader3-output/challenge.md) found a forced release followed by an unwanted new held jump on waking. With a golden charge entering (0,8) and two holes ahead, the projected landing can shift from (5,8) to (2,8) when an old lift arrives.

The [revision](touch_local2-output/report.md) separates the route and obstacle tests. Focus loss invalidates a delayed crossing. If that touch still has an active attempt, it also suppresses a late tap. A deliberate pause instead preserves an established attempt while the finger remains down. A fresh swipe can queue an actual turn. There is still no pre-move pending ring for this path. It does not solve an approach from farther away, a hurdle beyond the exit, every moving body, or online prediction.

## The boundary is a live attempt, not a time guarantee

The [follow-up challenge](touch_reader4-output/challenge.md) distinguishes a marked interruption at 80 synthetic ms from an unmarked one at 79. In the first case an old end left a new golden flight held. In the second the same late end could shorten the flight. A fresh tap before an old timer runs can force a leap even with no late lift. One early finger alongside a marked one, or a previously withdrawn attempt, can also leave a tap eligible. The ordinary paths exhibit related behavior on main. Keep those cases open and separate from the fixed wake-up case. Do not promise blanket cancellation. No actual delivery order, device incidence, gesture feel or rendered frame was measured.

## Restore and verify

Use Node 24.22.3 and fresh source roots at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, one per proposal. Keep the evidence outside. Remove only the final `.txt` suffix from each `check.cjs.txt` in disposable copies. The [first patch](touch_local-output/fix.patch) is unchanged. For the [second patch](touch_local2-output/fix.patch), restore one ASCII space before LF on the otherwise empty lines **84 and 93** in that copy. Require SHA-256 `af4fb3a048101c848c43d6521fe3beeed75e9365437319f62a25aefdded6a4e3` before applying.

| Independently staged input | Git tree | Revised writer checks passed | Findings logged as FAIL by reader 4 |
| --- | --- | --- | --- |
| Main | `540abe9b561eacc56774fbebe7224e378109a5d1` | 56 of 73 | 14 |
| First solo | `d7236da65a127dd89177e8aa591371a337c74de6` | 65 of 73 | 29 |
| Revised solo | `13dc0dfdf4466224aa2956f85af33dccc08ea57c` | 73 of 73 | 0 |

Check the patch alone with `git apply --index --check`, stage with `git apply --index`, check the diff, both JavaScript files, `git write-tree` and reverse applicability. Only `game/core.js` and `game/input.js` change. The revision passed the installed non-writing structure check with 2,192 functions and 328 imports read. No baseline edit.

From each source root use `node --permission --allow-fs-read=. --allow-fs-read=../STOP ../DIRECTORY/check.cjs` for the relevant writer or reader directory. Stop if a stop control is present or unknown. The two earlier probes also pass on the revision. Reader 4 counts failed expectations, including multiple expectations for one scenario. Its printed residual cases are diagnostics, even when it exits successfully. These are isolated input and engine excerpts with stubs. No full suite, game loop, study or delivery.

Keep this separate from the [first-turn example](../2026-12-29-first-turn/HANDOVER.md), other control changes and the [earlier catalogue](../2026-12-29-player-guide/HANDOVER.md).
