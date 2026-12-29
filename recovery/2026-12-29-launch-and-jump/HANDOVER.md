# Barkstreet Snakes · 29 December 2026 · Launch and jump before the next burn

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## One combined proposal to restore

Use [whole.patch](teach_both-output/whole.patch) **alone** from this local Git branch on an isolated copy of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Verify the manifest and read the files. Use git apply --check --index and git apply --index. Expect git write-tree `b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8`. [The alternative increment](teach_both-output/fix.patch) on [when to dash](../2026-12-29-when-to-dash/HANDOVER.md) at `b0e05f2efaa625a633449d7483e9959234374b79` reached the same tree. This joins hunger, pickups, stamina, fire and aiming. [The earlier guide](../2026-12-29-food-in-time/HANDOVER.md) still leads to the independent paths. Neither the flight nor cut trials belong on top without integration. Each of the two latest trials was restored from Git with its own check and an independent two-round check. Both trial structure failures stand.

## Why the turn matters

[Fixed moves](teach_both-output/report.md) used both touch and keyboard. Take the leaf at (7,9), then the mushroom at (8,9). The player shrinks to three. The old dash label goes away and the apple at (14,9) passes untouched. Down on move ten makes room for the fire warning and aims from (15,10). Right on eleven launches into the rival, reduces seven to three and eats at (16,10). A golden apple restores the jump. Tap or Space clears the hole at (17,10). The player survives the burn on twelve and lands at (18,10). Straight dies. With a plain apple the same jump is unaffordable. Enter the fire one move earlier and even the golden meal is too late.

When a shared notice already occupies the banner the fresh refill can still speak. An old count could previously take both places. The [combined check](teach_both-output/check.mjs.txt) failed on its parent. The new tree passed with the other nine checks below and structure at 2,292 functions. The engine rules are unchanged. Preserve the dependence on the present damage schedule, possible simultaneous shield speech and refill banner, missed first placement when no space exists, and the absence of any live display or human verdict. The independent challenge and full offline verification are separate.

## Ten focused checks

Use the listed recovery folder suffixes for 29 December. Read the inert scripts and copy them as .mjs without their final .txt. From the matching staged root run each with Node 24.22.3. No worker checkout needed.

| Folder | Script | Argument |
| --- | --- | --- |
| launch-and-jump | teach_both-output/check.mjs | |
| when-to-dash | teach_gains2-output/check.mjs | |
| food-in-time | teach_gainsread-output/check.mjs | --fixed |
| after-the-bite | teach_gains-output/check.mjs | |
| warning-first | teach_goldjoin2-output/cue.mjs | |
| food-in-time | teach_heatjoin-output/check.mjs | |
| active-turn | teach_shotjoin2-output/check.mjs | |
| last-chance | teach_shottrial-output/check.mjs | --fixed |
| turn-and-refill | teach_rations2-output/check.mjs | |
| lessons-at-risk | teach_foodread-output/check.mjs | --fixed |

Three additional runs do not pass. Both earlier stamina controls expect silence at line 165 where the player now hears the golden count. The isolated spit check calls the earlier wrapEnding function at 266. The lesson now uses a fixed line there. Keep those conflicts and the original fixtures. Do not count them as passes.

For the original bytes restore one ASCII space on each otherwise empty patch context line listed here. Original SHA-256 follows.

- whole.patch 8, 16, 37, 57, 62, 85, 363, 861 — `a928efba6bcab70d1f743d94bc3918417c38b7b024e9bbb9e2c24800ee919285`
- fix.patch 25, 75, 92, 135, 144, 209, 272, 316, 326, 338, 352, 378, 424 — `9530be36af57dd37ae5979ac363fc4b9b56778fe1d0d47e30d044de0c4de5dce`
