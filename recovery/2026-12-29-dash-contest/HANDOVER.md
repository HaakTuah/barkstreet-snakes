# Barkstreet Snakes · 29 December 2026 · A contested dash

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## What a nearby rival changes

A dash from (11,9) to (13,9) lives if a rival at (13,11) crawls. Turning that rival up and dashing reaches the same square, killing the three-long player. A golden rival three cells below can do it too. At four below, the reminder appears and both dashes work. The [trial](teach_choices-output/report.md) delays the first key in contested positions. It can miss a playable dash. At three, with the jump resting and no other exit, a different board still taught the useful golden dash.

A cut down to three can interrupt an old golden count. In a pocket the general rule, the key and the cut result have different lifetimes. A turn on clear ground can preserve the full tail and let a visible explanation finish. The two known lethal pockets get neither suggestion, including after six seconds.

## Keep the alternative trees separate

The [refill correction](../2026-12-29-refill-before-wrap/HANDOVER.md) restored from local Git with all fifteen checks passing. This trial starts from its **parent**. Attempts to apply either increment on top of the other fail in game/lessons.js at 68. They both change how a visible explanation keeps its place. Retain the personal loss and refill protections together at integration.

Apply [whole.patch](teach_choices-output/whole.patch) alone on clean `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, or the [increment](teach_choices-output/fix.patch) on `b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8`. Both gave git write-tree `b70c70987b6547d424043ecd183b8074fc182be4`. The [new check](teach_choices-output/check.mjs.txt) failed on the parent and passed on the trial. Twelve other focused runs and structure at 2,306 functions passed. Three did not.

- The old escape check expects a stamina banner at 125 while the cut takes speech.
- The prior dash check expects the contested reminder at 245. A separate reviewer is checking the boundary.
- The [missed refill test](../2026-12-29-landing-choice/teach_bothread-output/check.mjs.txt) with --fixed fails at 188. The delayed wrap introduction still takes the only voice on this tree.

These are fixed moves and synthetic delivery with Node 24.22.3. No human or device verdict. Restore one ASCII space to these otherwise empty patch context rows for original SHA-256 comparison.

- whole.patch 8, 16, 37, 57, 62, 85, 363, 402, 458, 977 — `6465863db236b2b3226033beaa4779710038ad713f3298fd075ab04cf917c7df`
- fix.patch 8, 64, 89, 124, 134, 148, 152, 212, 217, 295, 310 — `072811f5fa69be8eeec6432a1d09e641ad20f93bf7b5b3726cd57f3bde72972b`
