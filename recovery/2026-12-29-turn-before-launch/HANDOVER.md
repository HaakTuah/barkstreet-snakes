# Barkstreet Snakes · 29 December 2026 · A turn before launch

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A steering window and a stamina decision

Two separate proposals replace the [earlier attempts](../2026-12-29-missed-turns/HANDOVER.md). Both use [first.patch](../2026-12-29-saving-turn/teach_bite-output/first.patch) on `626653aed2edf3842c4e19ae5f5fdf1189582b7c` to reach `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed` and [two rounds](../2026-12-29-two-rounds/teach_firsttwo-output/fix.patch) to reach `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. Stage with git apply --index and compare git write-tree. The stored checks run as .mjs copies from each indicated checkout under Node 24.22.3. Do not combine these patches directly.

### A turn that still counts

Add [the aiming replacement](teach_spit2-output/fix.patch) to two rounds to reach `76a69755c454d56fc7154eee611d563902b1452f`. [Report](teach_spit2-output/report.md).

- At (13,1), Down can replace Up on the last turn and hit the opponent at (13,4), taking seven to three. With Up then Right queued, the first turn is fixed. The aiming lesson no longer counts. A jump during the hit preserves a chance to reply after landing with five turns left. A Down turn at 16 gives a return at 18, taking eight to three. Up misses.
- An explanation can start while a turn matters and keep its reading time after launch. The wet lesson yields to higher-priority speech and can use a later round. A mouthful can still give little time to act. Urgent hunger at three got the first placement even with simultaneous wrap news. The reserved cells now cross the rim only with wrap.
- I ran the [new check](teach_spit2-output/check.mjs.txt) on the previous attempt, where it failed at the locked turn, and here, where it passed. Both earlier ordinary hunger checks passed. The structure gate passed at 2,220 functions.

### Stamina on an ordinary bite

From two rounds add [the corrected refill](../2026-12-29-turn-and-refill/teach_rations2-output/fix.patch) to reach `8428689faf7be7219d68360d195ca3d4e85b827f`, then [the stamina replacement](teach_rests2-output/fix.patch) to reach `a42426df4c846b70c6fe1bff4bc7e5190269673e`. Includes the refusal logic. [Report](teach_rests2-output/report.md).

- At three, dash across an ordinary apple and the snake can still be too tired to jump. The voice explains that jump and dash share stamina. Jump dies and turning up survives. Adjacent ordinary meals retain the same bank explanation without a second charge. Crossing six seconds while banking at (23,0) no longer prompts a fatal dash. The jump to (23,2) survives. A blocked speaker may still deliver no bank message on this first move.
- The [new check](teach_rests2-output/check.mjs.txt) failed on the previous attempt and passed here. The prior stamina and refill checks passed, as did the separate food challenge using --fixed. The [control copy](teach_rests2-output/control.mjs.txt) changes only the omitted inRingReach predicate in the independent harness. I confirmed that difference and ran it with --fixed, then with --fixed --reachable. Both passed. A real landing-ring geometry verdict remains open. The structure gate passed at 2,227 functions.
- A golden leaf still depends on the free banner for the immediate warning here. This tree does not include the [separate control change](../2026-12-29-six-seconds/HANDOVER.md). All results use synthetic moves and inert recipients. No live storage, actual inputs, human reading, assisted speech, approval or release verdict.

## Exact bytes

For byte comparison, restore one ASCII space on each otherwise empty patch context line below. SHA-256 before the omission follows.

- teach_spit2 8, 27, 61, 131, 161 — `46d34cfee198b73438f06fdbf059e47bb725e52a5f1fce8e5276713cd7b1a057`
- teach_rests2 20, 25, 48, 66, 90, 106, 111, 207, 212 — `9467bc060d98710b17002e05d0661455cd98f6eb56f61d7fb9d7c17c04bedd79`
