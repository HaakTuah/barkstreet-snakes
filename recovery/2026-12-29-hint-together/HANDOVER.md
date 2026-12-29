# Barkstreet Snakes · 29 December 2026 · The end of the steering hint

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keeping the hint steady and dismissing it are separate

The [independent integration report](anchor_join-output/report.md) checks two placement transitions and eighteen directional presses. The original label can switch sides when a new slot opens. It can also survive a direction that starts or resumes play. A placement correction cannot retire a hint, and a dismissal correction cannot prevent a jump during straight motion.

The [probe](anchor_join-output/check.mjs.txt) treats a direction heard by the controls as finding them. It checks going straight and attempting the reverse as well as turning. This is a behavior choice. The hint and YOU have different lifetimes. The check does not change or claim to verify actual screen time.

## Verified combinations

Use clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with the [revised placement](../2026-12-29-stable-side/HANDOVER.md) and [first direction](../2026-12-29-first-direction/HANDOVER.md) in separate copies. Verify their original hashes first. In the wider path replace the earlier placement cleanup exactly as recorded before applying the direction correction.

| Source tree | Placement misses | Stale hints |
| --- | ---: | ---: |
| Main | 2 | 12 |
| Placement `fd3d01d1a7bd418174d747f264252f3c315b79c4` | 0 | 12 |
| Dismissal `a2ff76417a3417271731d503df22b52b626be1f7` | 2 | 0 |
| Both `a06a2e154bbbf4289c5fb115dd546296828cfa07` | 0 | 0 |
| Wider placement `0507e9b9c1237188ffd07ce9a617004ffe19900f` | 0 | 12 |
| Wider both `4b34d1ebb1efd846ba1e9155b264a3bc80569af7` | 0 | 0 |

Restore check.mjs.txt as check.mjs in a sibling anchor_join-output folder. The stored copy omits one empty final line. Append a single newline to recover the tested SHA-256 `075c971b3cf3c4bd80898cb04982159cff9f6dee585fc4a7788582e558ec41e6`. Use Node 24.22.3. From each source root run `node --permission --allow-fs-read=game/core.js --allow-fs-read=game/input.js --allow-fs-read=game/hud.js --allow-fs-read=game/round.js ../anchor_join-output/check.mjs`. On a mismatch the script prints the failed cases and exits 1. The four negative controls failed on precisely the rows shown. Both combined trees passed and passed the [83 placement assertions](../2026-12-29-stable-side/hint_anchor2-output/check.mjs.txt) separately. The source guards check the selected named fragments, so later edits require a new reading. These are synthetic checks of the two proposed changes, independent of the preservation assembly. No new product patch or baseline change.
