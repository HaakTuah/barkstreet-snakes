# Barkstreet Snakes · 29 December 2026 · Hunger before movement

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Before the crawl

Two separate trials on the [same starting tree](../2026-12-29-the-first-round/teach_support-output/whole.patch), `aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49`. Neither changes the rules. The guest trial has **three blocking failures**. Do not infer that one trial includes the other.

### When the tail goes first

[Whole on main](teach_hungrytail-output/whole.patch) · [increment on the starting tree](teach_hungrytail-output/fix.patch) · [checks](teach_hungrytail-output/check.mjs.txt) · [account](teach_hungrytail-output/report.md). Main is `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Expect `4167871e10225168b149d55429a89a8a630f9434` by either path.

Only the banner helper changes from the starting tree. A stun holds up a move. It cannot hold up hunger. Count a loss due on the current clock even when the clock and deadline are equal. Pending growth pays first. On a still stunned snake one growth saves the bridge. Waking as the learner arrives takes two. A support already at minimum length can die. Keep a bridge already under the rider. This does not promise a route beyond known events.

The new check failed on its parent. The [independent hunger case](../2026-12-29-the-first-round/teach_supportread-output/challenge.md) and the [earlier planks case](../2026-12-29-the-bridge-fork/teach_planks-output/challenge.md) passed with --fixed. The guest board alone still reproduced the wrong lesson. Shape passed, 2,339 functions and 328 imports. Twenty-eight other focused checks passed, including both restored air checks and the first round.

### What the second player pressed

[Directional trial](teach_pending-output/fix.patch) · [actual button check](teach_pending-output/check.mjs.txt) · [account](teach_pending-output/report.md). Apply the increment on the same starting tree to get `e064c944814ee33655dc3745d00c4fc5b0a5fdf5`.

A local guest sees Right then Down before a copied move, even when the new board carries only the first heading. This trial records those presses on the learner after the usual send. It changes no message or move. On both controls the separate listener check failed on the starting tree. Here Right alone keeps the crossing opportunity and Right then Down leaves the lesson unused. Repeated, reversed and delayed turns were also checked. Shape passed, 2,341 functions and 328 imports. Twenty-nine other focused checks passed including the fresh round and the earlier planks fix. The hunger loss still reproduced on this separate tree.

[The earlier board-only case](../2026-12-29-the-first-round/teach_friend-output/check.mjs.txt) still fails --fixed here. It never gives the guest the second local press. No way to tell from the board alone which turn is already coming. Keep this failure. Do not use the demonstration to justify changing the shared state or delivery.

### What still fails with real button listeners

[Jump review](teach_pendingread-output/challenge.md) · [moves](teach_pendingread-output/check.mjs.txt) · [dash review](teach_sideways-output/challenge.md) · [moves](teach_sideways-output/check.mjs.txt)

1. On tick 41 press Down in midair. The three-move wait expires on landing at (10,9) on 44. The learner gets a crossing lesson and spends one of its teaching rounds. Down still turns the snake on 45. Only count opportunities when the turn could take effect.
2. Press once after the crossing is offered but before it appears. The guest still sees and counts a two-press instruction. Only one further press is needed. Also check a first press after placement. That line should retire while retaining its earned credit.
3. At three, queue Down then Right. At (10,9) the player takes a leaf and gets a control for the lane going down. E instead dashes right, spends a charge and stuns the player at (11,9), where coasting safely keeps both charges. The suggested downward swipe adds a turn and makes no dash. Keep the count and warning. Defer the control until it can be used. The closer body case kills even a coasting player. Replacing Right with Left saves that player.

Both reviews reproduced here. Both --fixed runs failed as expected. Fixed human moves, normal in-memory board copies, actual game handlers, Chatter and inert recipients only. No test of live delivery, physical fit or reading time.

### Restore

Use `git apply --index` and compare `git write-tree`. Restore scripts by dropping only the final .txt outside the checkout. Run from the stated tree with Node 24.22.3. The [starting tree](../2026-12-29-the-first-round/HANDOVER.md) restored from Git alone in both forms. Thirty-one and three checks respectively, including observations of failures.

Both increments and the whole patch apply directly. The hunger increment is byte exact. For original SHA-256 comparison only, restore one ASCII space to the following empty context rows.

- Hunger whole 8,16,37,57,62,85,363,411,422,424,463,514,536,557,559,575,602,639,706,1334 — `7894aa5d1350fbe31ab42ceacb2e604be0f5a2d9d18d1de6fb9b2dc061674a1f`
- Directional increment 29 — `c6e1e008a8f4f71049da44e1d4a6b7ffed2d23eb134ad54764140255bbe3aa22`
