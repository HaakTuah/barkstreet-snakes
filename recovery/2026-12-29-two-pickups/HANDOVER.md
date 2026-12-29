# Barkstreet Snakes · 29 December 2026 · Two meals and one decision

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A leaf and an apple in one dash

[This trial](teach_goldjoin-output/report.md) asks whether the player can see the next danger while learning what the golden apple just gave them. One plain dash picks up both powers. The first integration could replace the edge caution with the shield. The revised priority keeps it at the head and reserves a free banner for the refill. With edges returning, the warning about wrap comes first. A clear turn lets the count follow.

From a separate copy of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` use [whole.patch](teach_goldjoin-output/whole.patch) alone. The alternative [increment](teach_goldjoin-output/fix.patch) goes after the [corrected refill](../2026-12-29-turn-and-refill/teach_rations2-output/fix.patch) at `8428689faf7be7219d68360d195ca3d4e85b827f`. Do not stack them. I independently staged both paths with git apply --index, verified reverse checks and obtained `92d4531d1532f3234079d879ac061436720c1243` on each. Both ran the [same check](teach_goldjoin-output/check.mjs.txt) under Node 24.22.3 with fixed human commands and inert recipients. The check failed on the refill parent where the voice said only what happened to stamina.

- In both pickup orders, with E or a swipe, a second dash blew up despite the shield. A jump or a turn survived. The jump cleared a hole to column 14, or under wrap crossed column zero to land in column one. The same input on a different board can have a different result.
- The first two shown rounds got the refill then the conditional shield. On the third board the danger remained. Urgent hunger beat returning edges. A later golden apple did not reset a swipe cue's 6,000 ms age. A new food warning came through after a blocked urgent episode in lean snow.
- The corrected refill, fixed corner challenge, hint, food, steering and speech checks passed. The earlier isolated six-second harness stopped with missing Records. Its builder reports a pass with an in-memory stand-in. Preserve the prior firsttwo offer difference as well. The new structure check failed at game/lessons.js appleLines, 16 branch points against 15. Keep this version on hold. Actual visibility and human response remain open.

## Why the warning is still late

I reproduced the [independent blocker](teach_goldtrial-output/challenge.md). Two earlier boards displayed their refill and shield. On the third board dash right from (12,0) through both pickups. At (14,0) with holes ahead and below, a nearby rival blocked speech. The available banner mentioned banking or stayed empty. Another dash blew up. Down was fatal. Space or a tap landed safely at column 16. Near the edge, dash from column 20 to 22 with one turn of wrap left. Jumping before expiry reached zero after the edges came back.

Run the independent check as saved on this trial to record the problem. Run it with --baseline supplying main's game/lessons.js on standard input to compare the earlier lesson behavior in the same adapter. Leaf first on the open board previously gave both the count and the danger before that decision. A safe earlier use correctly updated a pending count to one. Keep the safety message independent of eligibility to teach the control.

## Restore exact copies

Put one ASCII space back on each otherwise empty context line indicated below, one-based. SHA-256 values before the omission follow.

- fix.patch 8, 35, 79, 133, 150, 371, 376, 412 — `6397077f6761b6238f2c2d62056f04d5efc7e6b4847e7f87bb6cadda7335575f`
- whole.patch 8, 16, 37, 57, 62, 85, 363, 515 — `e4da8866977fbca05eb0a71c4254c6a70239a03de42b1f82f6d7082fa416b6ca`
