# Barkstreet Snakes · 29 December 2026 · A fading face

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A fading snake keeps its face

The [proposal for #843](body_pass-output/fix.patch) puts a single exit after restoring the head transform. A fading snake keeps its markings and closed eyes. It loses the overlays for a live snake, just as before. Moving the exit earlier can lose the face or shift the drawing that follows. The [writer](body_pass-output/report.md) and [independent reader](body_reader-output/challenge.md) agree that the explicit boundary makes this easier to see.

A live viewer with no powers still needs the rest indicator. A friend without charges still gets a shield call. Live Star keeps its tilted face and a separate pip angle. The last stunned tick still has its stars. The proposal retains the earlier stun guard. None of the work measures how these cues look or how long they take to draw.

## Reproduction

Use Node 24.22.3, main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and an isolated candidate. In a copy of the patch restore one space before the newline on blank context line 10, counting from one. Verify SHA-256 `5dcd0ef79a13b4082253482f8c3c1d7fb0e416f9ace8fbc6143829ec390434cc`. The only changed file is render/bodies.js. Its candidate tree is `20592554c09ea10650e5d2bb65942765388659d7`. The installed nonwriting structure check passed at 2,188 functions and 328 imports. drawBody remains listed. This is a local improvement within a long function, with no baseline edit.

Restore the .mjs.txt copies to .mjs under matching sibling directories. From each tree run these checks with inert recorders.

- `node --permission --allow-fs-read=render/bodies.js ../body_pass-output/check.mjs` passed the [eight hand fixtures](body_pass-output/check.mjs.txt). Add `--trace` to compare full records. Both had SHA-256 `9c91a43b800e9093638942061b319d68a33f07f4ef9c469b7825c25f5fa7887c`, including the final newline.
- `node --permission --allow-fs-read=render/bodies.js ../body_reader-output/check.mjs` passed the [40 independent cases](body_reader-output/check.mjs.txt) on each tree.

## Eighteen-file assembly

Add only that patch to the [pit light assembly](../2026-12-29-pit-light/HANDOVER.md) at `323cbd44e1b90572247d254c6ceaf5ec886705b2`. Tree `bd3540b0ae7ba3a94934d72fa294eaad09c85281` has the identical isolated body file and passes both checks with the same trace digest. The pit, gaze, ledge, strike, steering, banner and key checks passed again. The [rejected hint change](../2026-12-29-steering-drop/HANDOVER.md) stays out. No screen, full-suite or delivery claim.
