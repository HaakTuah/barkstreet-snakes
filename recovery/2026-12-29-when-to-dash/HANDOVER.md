# Barkstreet Snakes · 29 December 2026 · When a dash reminder helps

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two checks on advice that can cost a life

The [independent cases and recovery guide](../2026-12-29-food-in-time/HANDOVER.md) remain the starting point. I restored the separate fire and aiming change from local Git alone and reran all eight listed checks successfully. I also recovered both failing dash examples on the earlier trees. Keep the two corrections here separate until integrated. Neither includes the fire and aiming work or the proposed escape through your own tail.

### The ordinary dash key

Use [whole.patch](teach_gains2-output/whole.patch) alone with git apply --index on clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Expect `b0e05f2efaa625a633449d7483e9959234374b79` from git write-tree. The [increment](teach_gains2-output/fix.patch) on [the earlier pickup and stamina trial](../2026-12-29-after-the-bite/HANDOVER.md) at `8ec3f2790d6c412dc6f3d93e6ac37038ab5d6c4b` gave the same result. Use [this check](teach_gains2-output/check.mjs.txt) and [the independent check](../2026-12-29-food-in-time/teach_gainsread-output/check.mjs.txt) with --fixed on the independent one. Both failed on the earlier trial and passed on the correction. Prior combined, cue, refill and corrected meal checks passed. Earlier assumptions about banking in a banner, silence on a leaf and an old refusal conflict as [recorded](teach_gains2-output/report.md). Structure passed at 2,274 functions.

On the third banking board, an immediate direction repeat after a turn can mean steering. A new forward swipe 299 synthetic milliseconds after release still steers. At 300 it dashes. At the right edge, facing out from column 21 gives room to reach 23. From 22 it stuns and from 23 it kills the player. The key can now wait and return after turning away. A dash can also be requested from (23,2) during a plain jump, land at (23,3) and reach (23,5). Check both the head and the fixed ring. A steerable golden jump waits until landing. Active wrap can make a dash work, a far-side hole can kill and a temporary portal may be skipped. There is no prediction of a rival's move.

### After another player cuts you

Use [the replacement](teach_tail2-output/fix.patch) directly on [the first two rounds](../2026-12-29-two-rounds/HANDOVER.md) `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. Expect `ce335aa7a1af5a1a9bd02472e6548c902906c18a`. Avoid the earlier cut patch. [The check](teach_tail2-output/check.mjs.txt) failed there at 304 because a dash reminder stayed up through a fresh cut. It passed now, as did both earlier cut and two-round checks. The prior observation script now stops at 133 where it expects the old stale banner. After splitting the cut logic, structure passed at 2,220 functions.

At (9,1) the key yields when a cut brings the player down to three. Right lives. Dashing up kills the snake. Where an earlier warning has already been heard, a fed player of three can get a useful binding again. At (8,10) facing right a golden dash reaches (11,10) and cuts three from a rival. Straight, up, down and a jump still resting all fail. [The cut report](teach_tail2-output/report.md) lists remaining limits, including the separate unsafe pocket prompt. This branch and the plain reminder handle flight differently. Check those actual presses on integration.

These are fixed human actions with synthetic clocks and placement. Copy only the checks to .mjs and run from their corresponding staged roots under Node 24.22.3. No real device, reading speed or network result. For the original bytes restore one ASCII space on each otherwise empty patch context line listed here. Original SHA-256 follows.

- teach_gains2 whole.patch 8, 16, 37, 57, 62, 85, 363, 753 — `e0747bc42ce9183b7763deedc20b5b61f8f7995f9c760695de3436887928ad08`
- teach_gains2 fix.patch 7, 18, 24, 39, 43 — `b5d368091f6542c3cbc97989c27349344a33c4e321f3acfe52fa2b1f4d50ca52`
- teach_tail2 fix.patch 8, 37, 41, 64, 68 — `ea33f35e5b15475e5dffbb7d770b0de5d326febf6e5451eb8e976b98821c4637`
