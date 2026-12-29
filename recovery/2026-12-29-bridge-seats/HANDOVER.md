# Barkstreet Snakes · 29 December 2026 · A crossing depends on the seat

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Same approach, different survival

**Confirmed on a hand-built board at main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`.** Swap the two human seats while keeping the board, inputs and roles fixed. An approaching rider survives in seat 0 and dies in seat 1. No ID manipulation is needed. Neither board generation nor frequency in normal play is established. This is a rule finding, with no fix or design decision in this folder.

### Four moves from solid bark

Use the [plain jump replay](bridge_reach-output/report.md). On a 24 by 24 board put an existing pit at (10, 1) and (10, 2). Face a length-three jumper north at (10, 3) with its body straight behind it. Face a length-four rider east at (6, 2) with its body straight behind it. Both start entirely on bark. Press jump once on the first move. Continue straight. There are no further inputs or state edits.

| Move | Jumper | Rider |
| --- | --- | --- |
| 1 | Airborne at (10, 2) | (7, 2) |
| 2 | Airborne at (10, 1) | (8, 2) |
| 3 | Lands on bark at (10, 0), tip at (10, 2) | (9, 2) |
| 4 | Hits the edge and dies | Seat 0 bounces at (9, 2), alive at length three. Seat 1 enters (10, 2) and falls. |

The [shorter one-step example](bridge_cases-output/report.md) runs east along the right edge. The [rotated check](bridge_order-output/challenge.md) uses normal ID alignment and shows an additional attribution difference. With a length-four bridge both riders can live at length three. One hits the rim and the other is credited with hitting the bridge. Comparing survival alone misses that effect.

### Why the deadline is hard to see

The [ordinary case](bridge_read-output/report.md) starts a rider below (10, 10). A rival's body crosses that pit with its tip at x = 9. It moves east onto 10 as the rider steps north. The rider can reach bark next move before losing support. If already at 10 and about to leave, the tip usually provides no admission. A retained tail during growth or stun can change the answer. A stranded head that loses its support can fall. A player can look for the tip and the next safe square. Nothing in those facts explains a seat-dependent death.

The [collision reading](bridge_tick-output/challenge.md) identifies the cause. A moving tip is omitted from initial occupancy. A crash marks it again during collision resolution. An already recorded crash is not reconsidered. At minimum length the loss calculation admits a rider to the restored tip. The support dies before falling is resolved. Changing the order changes whether the rider is admitted. A neck is initially marked in either order. Both neck riders fall in the short fatal case.

### Reproduce

Restore each .mjs.txt file as check.mjs under its sibling output folder. Use Node 24.22.3 and a pinned, clean source copy named bridge_reach. That name matters because the final probe imports two standard local helpers relative to its file. From that source root run `node ../NAME-output/check.mjs` using the name in each row. The engine probes use small seeded rules fixtures with human players.

| Probe | Expected result on this main |
| --- | --- |
| [bridge_read](bridge_read-output/check.mjs.txt) | Pure boundary arithmetic passes. |
| [bridge_tick](bridge_tick-output/check.mjs.txt) | Thirteen isolated admission checks pass. |
| [bridge_cases](bridge_cases-output/check.mjs.txt) | Ordinary crossing, retained and unsupported cases pass. Final tip equality fails. Disregard its separate out-of-order ID diagnostic as a play example. |
| [bridge_order](bridge_order-output/check.mjs.txt) | Rotated controls pass. The final tip survival assertion fails. |
| [bridge_reach](bridge_reach-output/check.mjs.txt) | The legal jump and approach assertions pass. Survival equality fails after the fourth move. |

All five results were reproduced. This is a test of what happens at the tip. Keep the separate questions of continued support, ground entry, landing and who is blamed visible when judging alternatives. No screen or release claim.
