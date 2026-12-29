# Barkstreet Snakes · 29 December 2026 · Keeping a wrap icon between moving actions

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Can the player track three powers while two move?

At 175 px of tag content or less, the living local player can lose the wrap indicator alongside jump and flash. A shimmer around the board does not identify the holder.

**Keep both new CSS alternatives as design evidence.** Neither grants a visual pass. The main tradeoff is keeping a familiar position and size while distinguishing the three symbols when the actions move. Both use the existing ownership class, container query and `:has`. Earlier fallback, remote seats, forced colors and crowding limits still apply.

### Full size

The [11 px proposal](compact_ink-output/report.md) keeps the current icon size and 2 px gaps. It restores 0.55 px of leading clearance. But the [independent check](compact_reader3-output/challenge.md) finds a different loss. If both refusals survive HUD refresh, 100 ms apart with the newer animation one thirtieth of a second old, the earlier jump moves right by 2.263 px as flash moves left by 2.441 px. The chevron endpoint can sit 0.370 px inside the opaque jump background. Even at rest the start of the hop sits over the inset ring. A 10 px version with a transparent gutter clears the first clip but does not separate the two actions.

### Loop between the actions

The [middle loop](compact_ink2-output/report.md) keeps jump on the left and flash on the right. Only the local compact wrap case changes. Three 11 px badges, two 1.5 px gaps and 4 px total transparent padding, less a 4 px start margin, consume the same 36 px. Jump moves left 4.75 px and flash moves right 1.25 px on entry, returning at expiry. The visual order of the noninteractive icons changes relative to the source. The icon drawings fall to 9 px.

The [last challenge](compact_reader4-output/challenge.md) reports a 9.296 px action gap in the same stagger and 8 px even at opposing extremes. The loop ink retains 0.325 px of ideal clearance from a moving box. The jump start is back over fill, although part of the stroke can cross the ring. With a synthetic 32 px length growing during a flash nudge, 0.190 px of clearance on main becomes 0.243 px of overlap with the length **box**. Nothing establishes an actual clash with text. When screen review is permitted, check recognition of 9 px symbols and 1.1 px rest increments on entry, on expiry and during motion. Check reduced motion and forced colors separately. Preserve focus space and readable names.

## Local reconstruction

Use clean `626653aed2edf3842c4e19ae5f5fdf1189582b7c` for each option separately. Only `style/base.css` changes. Keep evidence as sibling directories and remove only the last `.txt` from probes in working copies. On Node 24.22.3 run these commands from the clean source root before applying anything. Writer probes read their own patch in memory. Reader probes use arithmetic only.

```sh
node ../compact_ink-output/check.mjs --base
node ../compact_ink-output/check.mjs
node ../compact_reader3-output/check.mjs
node ../compact_ink2-output/check.mjs
node ../compact_reader4-output/check.mjs
```

The first command fails for the hidden loop as expected. The others pass with the limitations above. For each patch use `git apply --index --check --whitespace=error`, stage with `git apply --index` and check whitespace, paths, reverse applicability and `git write-tree`. Expect `6ced4d390322208ba2aedba6fce77ba6bb7fde31` for [full size](compact_ink-output/fix.patch) or `b80d9d6d797fa32b7181a5b83d24c89a15b3b033` for [middle loop](compact_ink2-output/fix.patch). Neither was rendered. No suite, study, dependency, product or permission change. See the [earlier index](../2026-12-29-player-guide/HANDOVER.md).
