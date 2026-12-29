# Barkstreet Snakes · 29 December 2026 · Choices before and after landing

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two unsafe controls to correct

The [contested dash trial](../2026-12-29-dash-contest/HANDOVER.md) restored with thirteen passing checks. A [further challenge](teach_choiceread-output/challenge.md) on `b70c70987b6547d424043ecd183b8074fc182be4` confirmed the rival boundary and exposed two different problems. [The script](teach_choiceread-output/check.mjs.txt) passed in observation mode and failed --fixed in seven cases.

- Jump now from (17,9) right. A dash requested in flight waits until after the leaf at the ring (21,9). The two-cell path looked clear. The third golden cell is off the board. A spill can change the power too. Without the leaf, or with the leaf one square sooner, the saving control reached 23. A persistent body after another fixed landing can also kill.
- At three, take the leaf at (10,9) heading right into a rival three cells thick. The reminder can kill the player. Turning lives. Keep the charge and danger message and withhold the unusable control, including a stale key and a fallback banner.

## Two separate additions

Use git apply --index at the stated parents, then git write-tree. These are alternative increments to different parents. Fixed moves used Node 24.22.3, .mjs copies, synthetic placement and in-memory receipts. No live play or evidence of reading time.

[Last turn in the air](teach_airjoin-output/fix.patch) on [launch and jump](../2026-12-29-launch-and-jump/HANDOVER.md) `b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8` gives `e21fd9c94229509cc6dfc46f08ff9081f57687fa`. [Report](teach_airjoin-output/report.md) and [check](teach_airjoin-output/check.mjs.txt). Hunger speaks first. A live ring contest can then speak. The runner reaches (14,11) on six. Up on seven reaches food at (13,10) on the hunger move. Straight crashes and Down starves. The new test failed on its parent and passed with the earlier landing check and thirteen other runs. Structure passed at 2,296 functions. The older flight check still expects a banking banner at 212. The separate wrap correction is missing. Simply stacking it fails near the reading callback at 67–68.

[Fire and failed dashes](teach_dashfire-output/fix.patch) on [refill before wrap](../2026-12-29-refill-before-wrap/HANDOVER.md) `394811fa3ca73119d6bd0d93a780eb673b41fa56` gives `476e084eea7254daca0e9d41cb97ea14302ca06a`. [Report](teach_dashfire-output/report.md) and [check](teach_dashfire-output/check.mjs.txt). A golden dash clears the flames it crosses. A burn already on the snake continues. A failed dash into a thick body stuns for six moves instead of four. At nine it leaves four, at eight it leaves three. A shield can preserve all seven on another board. The new test failed on its parent and passed with all fifteen prior checks. Structure passed at 2,294 functions.

For the original SHA-256 restore one ASCII space to each listed empty patch context line.

- teach_airjoin 41, 74, 136, 149 — `8fb982c12161345e9fa1b61de21e6d1446adbb1abef8e11896d70707006d9819`
- teach_dashfire 13, 33, 85 — `f120c66e6f7eb36e32262d4bec92bf05e5cf78bef4c9b8b4588ca5deaa670394`
