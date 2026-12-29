# Hunger after a meal

This is a standalone replacement for the original hunger patch on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It depends on the companion `Chatter.teach` display for integration. The earlier files, including the separate proposed news entry, are unchanged.

## Correction

My first fixture compared equal ticks. In `engine/step.js` eating and the starvation check use the current tick. The engine then increments that tick before `Lessons.announce` runs. Thus the meal on 430 is reported on 431. A meal at tick 0 is valid, while the initial `ateTick` of −1 must never count as one.

The patch skips a new hunger line and alarm on a completed meal and while growth remains pending. It lets other news through. It uses the meal stamp and pending growth rather than treating every pickup as food. The existing alert flag resets when the engine warning clears, so an uninterrupted warning still has only one alarm. A snake that stays at three inside the warning range with no pending growth can qualify on a later move. The low-length banner waits during feeding or an active hunger warning.

Both the ordinary banner and the voice check the original meal, local seat, round, life, size range and current engine warning. Only a visible line counts for the round. Shrinking into danger can trigger the line during an existing warning. The urgent line remains “At 3, I need food now.” with a 3,900 ms requested hold.

## Proof and limitations

On Node 24.22.3 the revised check failed against the first patch because of the new offer on the completed meal. It passed against the replacement controller in memory. The patch also passed an applicability and whitespace check against the pinned index. To repeat the isolated check from the patched checkout, run `node ../teach_hunger2-output/check.mjs`.

Checks use the real controller, hunger query, tuning and local seat lookup with invented states and inert output callbacks. They check the ordering in the step source and execute its tick increment alone. They cover the snow finding both with an outstanding unshown line and with no previous alarm, delayed growth, feeding without growth, a nonfeeding pickup, negative and zero meal stamps, ordinary banner expiry, priority, seat changes, invalidation and round reset.

The independent action report and check informed the post-move fixtures. This check does not run the complete engine, make a live connection or establish how remote snapshots represent a meal. Guest snapshots may omit growth. Immediate suppression requires a meal stamp or pending growth to be present. No display, audio, full suite or player response was tested here. All holds remain.

Readings used the original project instructions, privacy and security rules, test and code guidance, teaching lane and design sections. The correction rechecked hunger, growth and post-move tick references, the existing lesson patch, its isolated fixture and the independent action findings.
