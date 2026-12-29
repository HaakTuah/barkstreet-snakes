# Barkstreet Snakes · 29 December 2026 · A beetle burrow closes

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## What grows and what fades

The [readability proposal for #843](burrow_heal-output/fix.patch) keeps both versions of a healing burrow easy to compare. The ordinary opening starts with a plug at 30 percent width and expands. A partly grown opening already has a full-width plug. That plug fades in. The rim and cover moss follow in the existing order. Reduced motion starts both fill and cover complete.

The [writer](burrow_heal-output/report.md) and [independent reviewer](burrow_reader-output/challenge.md) found no blocking case. The latter notes existing stroke settings in the base helper. The recorder treats that helper as inert and checks the surrounding call order and alpha. The question for a permitted visual check is whether the plug or pale scar can be mistaken for an open pit while steering, including where a new opening replaces a scar. No screen, timing or perception claim.

## Evidence

Apply the patch with SHA-256 `b049ae168ec49cd34691d7bd22d852107db20b20240a608bd95ac908243a4a05` to clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` in a separate working copy. Only render/burrows.js changes. The isolated tree is `6a3667577caf0497717a375d97caa4ceb44c2cdb`. The installed nonwriting structure check passed and marks the old drawHeals entry obsolete. No baseline change.

Use Node 24.22.3 and restore .mjs.txt files as .mjs in sibling folders.

- From both source roots run `node --permission --allow-fs-read=render/burrows.js --allow-fs-read=../burrow_heal-output/fix.patch ../burrow_heal-output/check.mjs`. The [writer's checks](burrow_heal-output/check.mjs.txt) passed for ordering, numeric arguments, motion modes, scar replacement and expiry.
- With HEAD still at main on the changed copy, pipe the declarations in order to the [independent recorder](burrow_reader-output/check.mjs.txt). All 46 paired cases passed.

```bash
set -eo pipefail
{ git show HEAD:render/burrows.js | sed -n '195,226p'; sed -n '195,242p' render/burrows.js; } | node --permission ../burrow_reader-output/check.mjs
```

## Twenty-one-file assembly

Add only this patch to the [land outline assembly](../2026-12-29-land-outline/HANDOVER.md) at `15b26593d90dd351272c25206e55532af624d67b`. Result `5e731b47c174f603af1b94ef5ef9c87999c133ad` has the isolated burrow file unchanged. The writer's checks and frame order, land, crack, body, pit, gaze, ledge, flag, hint, banner and press checks passed. The structure result above concerns the isolated proposal. All collision and input behavior proposals remain separate.
