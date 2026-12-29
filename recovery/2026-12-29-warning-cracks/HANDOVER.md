# Barkstreet Snakes · 29 December 2026 · How a warning crack grows

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two strokes meet at one bend

The woodpecker's warning draws a thick segment from the middle of the cell to a bend and a thinner segment from there to the tip. The [#843 cleanup](crack_lines-output/fix.patch) gives the shared bend a name. The [writer](crack_lines-output/report.md) and [independent reviewer](crack_reader-output/challenge.md) checked the packing separately. Cell i holds cracks 2i and 2i + 1. A four-number stride visits the same bend and tip as the nested scan. Styles still surround both passes, and fading at the start stays in place.

The loop is one level shallower. The new indexing takes a floor per crack and looks up a centre twice. The small reading benefit is the reason to consider the change. No speed or visibility claim.

## Checks

Use Node 24.22.3 on clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and a second copy with the patch, SHA-256 `d5c801ba6a60dacc883a3e9d6aff2727570bc0d52f06bb39fc69b278d7856bdb`. The only change is render/holes.js. Candidate tree `a3efcd761bc8791e357ac1f51d60c649977649b5` passed the installed nonwriting structure check, 2,188 functions and 328 imports. drawPatch is still listed. No baseline edit.

Restore the .mjs.txt probes as .mjs in sibling folders. In each source tree, use `sed -n '/^function drawPatch(/,/^}/p' render/holes.js` to save the individual function into separate before.txt and after.txt files. From their folder run these checks.

- `node --permission --allow-fs-read=before.txt --allow-fs-read=after.txt ../crack_lines-output/check.mjs before.txt after.txt` ran the [extracted functions](crack_lines-output/check.mjs.txt) with inert recorders. All 54 command streams and final states matched.
- `node --permission ../crack_reader-output/check.mjs` exercises [independently transcribed arithmetic](crack_reader-output/check.mjs.txt). All 220 synthetic traces matched. Three deliberate packing errors were distinguished.

## Nineteen-file assembly

Add this patch alone to the [eighteen-file assembly](../2026-12-29-fading-face/HANDOVER.md) at `bd3540b0ae7ba3a94934d72fa294eaad09c85281`. Result `6941361e030f8f5eb939d043435f2e9dfc07f8a3` has the same render/holes.js as the isolated change. The body, pit, gaze, perch, flags, steering, banner and press checks passed. This path keeps the original steering placement behavior. Do not add the [steering revision](../2026-12-29-stable-side/HANDOVER.md) on top of the placement cleanup. No screen, full-suite or release claim.
