# Barkstreet Snakes · 29 December 2026 · Two ways to change the landing

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two alternative trials with failing structure checks

The [dash reminder and cut corrections](../2026-12-29-when-to-dash/HANDOVER.md) were restored from local Git alone. Six checks passed on the corrected reminder and three on the new cut path. An additional earlier two-round challenge on the pickup tree stops at 96 where it still expects no speech after a golden apple. That branch now explains the refill.

Both new trials below start separately from the [two-round parent](../2026-12-29-two-rounds/HANDOVER.md) `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab` on pinned main. Check git write-tree after git apply --index. The fixed moves in each new check failed on the parent and passed on its trial. Both prior two-round checks passed on each trial. These used Node 24.22.3 and inert devices, clock and placement. No display, online or player evidence. Keep the branches separate until the respective integration corrects the issues below.

### Drop the tail or jump

[Pocket trial](teach_pocket-output/fix.patch) to `0cda1666cd4c505111dfe3fa93ecec9c5e0fd1e7`. Read [the report](teach_pocket-output/report.md) and [the move check](teach_pocket-output/check.mjs.txt). At (8,10) facing right a plain dash into your own body over a hole kills the player. A golden dash through the same body on bark blows up at a hole on the third cell. Jumping lands alive at column 10 in both cases. The trial stays quiet. With a clear lane, plain and golden dashes safely drop three and two, reaching 10 and 11 respectively. The earlier first-warning fixture lacks the in-memory Records object now needed by both rounds.

Structure failed on inPocket at 16 and pocket at 17 branch points. There are two additional global names, inPocket and contested. The older tailToDrop baseline note is separate. Leave the baseline alone. The opportunity can last just one move. Reconcile reading time, eligibility and the independent key, especially when the same bad position arises more than six seconds into play.

### Turn before landing

[Flight trial](teach_aloft-output/fix.patch) to `ca32bb49eee68a3974a55cf9b5d574024c77a1ec` including two design 40 lesson descriptions. Read [the report](teach_aloft-output/report.md) and [the move check](teach_aloft-output/check.mjs.txt). Start at (8,11) heading right with holes in columns 9, 10 and 14. Hold a golden jump. The ring points at the third hole. Straight dies on move six. Turn up after move two and the ring shifts to (10,7), where the player lands alive. A plain jump, a tap or an early release reaches (11,11) before turning. After commitment the player can let go and still steer. First crash and urgent hunger retain priority. The later surviving bump has a short reaction. Recheck with a real competing landing. Structure failed on air at 18 branch points.

For the original bytes restore one ASCII space on each otherwise empty patch context line listed here. SHA-256 before the omission follows.

- teach_pocket fix.patch 8, 62, 71 — `e5c2c13768b0f6609d661afe6e599a3b2f117ee525e3e17412fb383b7986847d`
- teach_aloft fix.patch 24, 49, 100 — `c3450a3b714eeb7566414057b83a6c4513698a639dfd6262d653fd5cac703c43`
