# Barkstreet Snakes · 29 December 2026 · Tests for a second bridge over one pit

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keep both failures visible

Use the [revised test](bridge_guard3-output/test.patch) with the [first six checks](../2026-12-29-bridge-guard/HANDOVER.md) when investigating. The original six compare outcomes across seats. The additional eight check what support remains and what happens to a rider when two bodies overlap. Matching deaths can otherwise look like agreement. Bounce on loss of this span and crossing on survival are the proposed expectations. They leave other rules and attribution undecided.

The rider starts in seat 2. A failed flash strips five segments. At length eight, seat 0, the northbound snake loses the crossing and on main the rider bounces. Change the order of the supporting snakes and the rider falls. Increase the northbound body to nine in seat 0 and a segment stays but the rider still bounces. Changing the other flash to a walk allows a correct crossing. The [second engine proposal](../2026-12-29-bridge-impact/HANDOVER.md) misses both eight-segment double-flash cases by letting the rider die.

One correction to the previous checkpoint’s short commit note for the shield example. The number ten is the rider’s **segment index**, starting at zero. The shield decision concerns clearance by the sixth move, including this move. Use the [board and arithmetic](../2026-12-29-bridge-cycle/bridge_cycle-output/challenge.md).

## Verification

Both isolated test drafts gave the same two failures in eight on each tree, for the reasons above. The [superseded draft](bridge_guard2-output/test.patch) combined with the first six failed the structure check at 17 branches against 15. The revision puts expectations in the rows. I applied it first on a clean main checkout (tree `3fc974ac370d46b239ef7d0463ee4d2801907d1a`), then applied the first six. Combined tree `2de75f2cb036050116084f30951e3cfd1db175c6` passed syntax, whitespace, independent reverse checks and the unchanged structure check at 2,190 functions, 328 imports and 3,079 listed items with the existing notes. No baseline edits.

Node 24.22.3, local `scripts/test.sh rules` on that same combined tree exited 1. I counted 701 passes and three failures in 704. Only the new seat survival, eight in seat 1 bounce and nine in seat 0 cross assertions failed. This is a reproducible failing test proposal. Keep it out of delivery and do not weaken the checks.

In a disposable sibling copy remove only the .txt suffix on each script. On line 6 of each of the two test.patch files here restore one ASCII space to the empty line for the original context marker. Check original SHA-256 before replay.

- Revised, `37ab3d955354d503c60cc969fbeef27a76228b98725c6d1c49e9b4fd43e28193`.
- Superseded, `7c580e6d4a9acb31f3caab3aebaa649f864d65350e126ce641bb82924fb5c5b7`.

Follow the earlier notes for the first six and the second engine proposal. Keep the two drafts here separate. Neither changes engine code.
