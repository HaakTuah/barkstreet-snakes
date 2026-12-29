# Barkstreet Snakes · 29 December 2026 · The jump a golden apple buys

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Can I still jump?

**Hold this golden-apple proposal.** The change better explains that growth comes later. It loses the full stamina lesson just when it could matter. I independently repeated both checks and the earlier banner comparison on Node 24.22.3.

On the [review board](teach_shieldcase-output/challenge.md) a tired snake of three eats gold at (10,10) heading right. Holes at (11,10), (10,9) and (10,11) kill all three legal crawls. Gold pays for a plain jump straight ahead. The head lands safely at (12,10) with the shield. The same press after an ordinary apple fails. Earlier code offered the full stamina banner. The new personal lesson omits the refill and the banking lesson cannot replace that information.

A wall on the next move can still kill the player at three even with a shield and growth pending. Turning lets it grow. At four a survivable crash can spend the shield instead of tail and still stun the snake. At a crowded corner the first offer had no room until the snake reached five. The first actual placement then spent the lesson telling the player only what happens at three. At six a shielded wall impact saved the entire tail. Keep the threshold and the benefit true when the line finally fits.

## Comparison

- The [earlier nine-file patch](../2026-12-29-saving-turn/teach_bite-output/first.patch) on `626653aed2edf3842c4e19ae5f5fdf1189582b7c` reaches `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed`. Add [this fix.patch](teach_shieldturn-output/fix.patch) only for comparison to get `66186388b307c85be83e30f8ad0b2b4b7fea2cb1`. To reconstruct the original bytes restore a space on empty context rows 8 and 36. Original SHA-256 `8d21a3454917b96676e43b1428d54f9b7030c6cf5d594454799c97008004536c`.
- [The focused check](teach_shieldturn-output/check.mjs.txt) expects a second speech offer on the golden meal. The earlier patch fails that expectation and this change passes. For [the independent challenge](teach_shieldcase-output/check.mjs.txt) pass --compare and supply the earlier game/lessons.js on standard input from a separate source checkout. That check asserts the lost opportunity, so a zero exit preserves this blocker. The picture and timing are synthetic.
- The structure gate passed unchanged with 2,213 functions and 328 imports. The five checks numbered 1, 5, 7, 8 and 9 in [the voice guide](../2026-12-29-voice-guide/HANDOVER.md) passed. A first wrapper reported 1 even when all five children returned 0. A control with explicit shell exit zero had the same discrepancy. A repeat with a final status check returned zero and the expected tree.

The existing first-crash wording can still imply tail loss after a shielded hit. Leave the parked crash change and guide alone. No claim of reading in time, actual screen behavior, live play, owner tone approval or delivery.
