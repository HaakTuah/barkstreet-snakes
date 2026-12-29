# Barkstreet Snakes · 29 December 2026 · Hear the refill before jumping

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## The saving input

At (17,1) a golden apple restores the jump after a shot. When shared news already occupies the banner, a delayed explanation that the player can cross edges used to take the only speech slot. In [this correction](teach_both2-output/report.md) the refill speaks. Tap or Space reaches (19,1) alive. Crawling or repeating Right immediately after the turn kills the player. A plain apple leaves the jump unaffordable. Entering fire a move earlier kills on launch even with the golden meal.

The remaining wrap time is recalculated before speaking. The refill gets priority with 2,001 simulated ms left. At 2,000 and 1 the closing edges take priority. A still-valid refill returns after expiry. Same-move powers and urgent dash danger retain their turn.

## Restore

On a separate copy of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, apply [whole.patch](teach_both2-output/whole.patch) alone with git apply --index. Expect git write-tree `394811fa3ca73119d6bd0d93a780eb673b41fa56`. The [increment](teach_both2-output/fix.patch) on the [previous combined tree](../2026-12-29-launch-and-jump/HANDOVER.md) `b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8` gave the same result. Keep cuts and landing separate. Their individual corrections and the earlier failing wrap case restored from local Git successfully.

The [new check](teach_both2-output/check.mjs.txt) and [independent --fixed check](../2026-12-29-landing-choice/teach_bothread-output/check.mjs.txt) both failed on the earlier tree. They passed now with the ten checks in [launch and jump](../2026-12-29-launch-and-jump/HANDOVER.md) and the three current channel checks in [landing choice](../2026-12-29-landing-choice/HANDOVER.md). Fifteen runs in all. Node 24.22.3 with .mjs copies, fixed human actions and synthetic delivery. Structure passed at 2,292 functions. The five offline suites on the parent are separate. No device or human verdict.

For the original bytes restore one ASCII space on each otherwise empty patch context line listed here. Original SHA-256 follows.

- whole.patch 8, 16, 37, 57, 62, 85, 363, 862 — `654710faf79ff4eca435978eba3ac45691751eb6186c8ccd5a879db5162644d6`
- fix.patch 35 — `98bb5e71c452fbb21fd89036d32c64257bb7db2c7c077c47846ec9969764c272`
