# Barkstreet Snakes · 29 December 2026 · A warning before the turn

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two missed chances before a fatal move

**Keep these increments off the corrected food patch.** I tested each on the [earlier first.patch](../2026-12-29-steer-first/teach_packet-output/first.patch) at `435406eab36ffcc01528d795a6efa09d6babd736` from clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Each changes the same game/lessons.js. Do not stack them. The [saving meal fix](../2026-12-29-food-again/HANDOVER.md) belongs to a later tree.

### A warning outlived by its reservation

I reproduced the [independent route](teach_rimplay-output/challenge.md) on `1cf3115fd984ac08fe735a9ae18660e258792edb`. The check asserts a failure exists, so exit zero here preserves a blocker. A length-three snake already heard the food line. Stage a free slot with 1,980 ms of wrap left. The same hunger episode blocks every edge warning even though speech has finished. An unspent ordinary reminder can speak instead. A fed control gets one edge warning.

From (22,8) go right, then down 15 times. The head reaches (23,23) just after expiry without a portal. Continuing straight kills it. A queued left turn reaches (22,23) alive. Give an unplaced or still visible urgent food line first chance. Recheck what can use the free voice after it. The 3,450 ms reading hold exceeds the entire warning window. Preserve the cutoff and visual edge cue.

### Two powers need separate controls

I repeated [the dash challenge](teach_dashplay-output/challenge.md) on `c8799c696e61ba81e0e9d4f61fc50f0aeea19f3f`. Exit one, six unmet expectations. A leaf and a jump-only spill keep two unused dashes but lose their keyboard or touch cue. The opposite pickup order also loses jump controls. A new grab invalidates the earlier power even when its count did not change.

At (18,9) facing right with wrap ending, take a blank step, the leaf at (20,9) and the spill at (21,9). The warning banner is live. The earlier dash control has gone stale. No spoken hole caution reaches the free slot. Dashing through (23,9) kills the player even during wrap. Preserve separate control lifetimes and keep the lethal hole caution eligible. A late callback must never count a warning after death.

## Evidence

Both original synthetic checks and both unchanged structure checks passed on Node 24.22.3. The gate read 2,221 and 2,218 functions respectively, 328 imports each. These results do not outweigh the fixed human moves above. Controls, input, actual placement, speech, reaction time, tone and screen fit remain unverified. Earlier drafts of the independent checks were still being written when first sampled. Only the completed scripts here produced the recorded final comparisons.

For the original patch bytes restore a single space at each listed empty context row before checking SHA-256.

| File | Lines | Original SHA-256 |
| --- | --- | --- |
| teach_rim-output/fix.patch | 16, 38, 43 | `049471f3101ec8ef152a9eeaf8a1b3c89608897fc303f71427e1f98d88ae052e` |
| teach_charge-output/fix.patch | 8, 25 | `fa1468c6eb66dbcba692518bb39c951513e813d11790f8a4b87b2679c48271cd` |
