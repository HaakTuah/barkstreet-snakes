# Barkstreet Snakes · 29 December 2026 · What Mute can tell a rider

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A face cannot identify a particular impact

The [builder](mute_mood-output/report.md) changed just the credit in a fixed input at age 29 and Mute selected proud instead of calm. Another eligible death can leave proud selected in both cases. A stun through that tick can hide the whole opportunity. At age 30 the record no longer qualifies and a nearby living head can mean fear. A scared face alone tells the player little about who received credit. No evidence here that the earlier crossing actually involved Mute or that a player saw any of this.

The [independent challenge](mute_reader-output/challenge.md) also found that colour can trail the key. Reversing a fade halfway, selecting reduced motion and immediately switching it off can request the old colour even with the new key. Both versions do it. Whether the setting can change at that moment or create a perceptible change remains open.

The [#843 simplification](mute_mood-output/fix.patch) returns scared as soon as a close living head is found after the higher-priority checks. It drops one flag. On the near-only case it skips four side queries. That assumes ordinary records and membership reads without side effects. This is a modest change with remaining complexity. No speed, credit or fade fix is claimed.

## Verification

On pinned main and on candidate-only tree `8bf9270395554093442cea2b1ff283dfa7240392`, I repeated 38 cases plus the probe, ten transition records and ten independent records using Node 24.22.3. Both versions met the stated expectations. Syntax, diff and independent reverse check passed. The unchanged structure check read 2,188 functions and 328 imports with 3,079 listed and existing notes. No baseline change or suite.

Use a disposable source checkout and sibling copies of the two folders with just .txt removed from script names. Follow both notes using before and after for the reader, with only this patch applied for after. Keep this separate from any decision on the [shared crossing](../2026-12-29-bridge-length/HANDOVER.md).
