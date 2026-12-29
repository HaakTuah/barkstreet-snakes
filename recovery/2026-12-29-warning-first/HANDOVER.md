# Barkstreet Snakes · 29 December 2026 · Warn before the second dash

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## First thing to recover

For the combined hunger and golden pickup work, use [whole.patch](teach_goldjoin2-output/whole.patch) alone on a separate clean local copy of main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Extract this folder's patch and both inert checks with git show. Verify the manifest. Use git apply --index on the stored patch and compare git write-tree with `dccc79ac664c8c07c925ddb7111778a5cca0f11c`. Run [check.mjs](teach_goldjoin2-output/check.mjs.txt) and [cue.mjs](teach_goldjoin2-output/cue.mjs.txt) as .mjs copies from the checkout under Node 24.22.3. No other increment is needed. For the smaller change without device counting use [the first warning and its guide](../2026-12-29-voice-guide/HANDOVER.md).

The [alternative incremental patch](teach_goldjoin2-output/fix.patch) starts at the corrected refill tree `8428689faf7be7219d68360d195ca3d4e85b827f` from [turn and refill](../2026-12-29-turn-and-refill/HANDOVER.md). Both routes reproduced the same staged tree and positive result. Do not stack them. Keep the stamina, aiming and fire work separate. This is local evidence only. All release holds continue.

## What changes on the third board

[The earlier comparison](../2026-12-29-two-pickups/HANDOVER.md) hid the danger behind a banking lesson. [The replacement](teach_goldjoin2-output/report.md) lets the banner warn even after use of the key. At three, dash from (12,0) through both a leaf and a golden apple after learning the refill and shield twice. The rival blocks the bubble. The free banner now says “2 golden dashes. Holes and edges can kill you.” Another dash blows up, and the turn down dies. Space or a tap lands safely at column 16. Start at 20 just before wrap ends and the jump reaches column zero after expiry. Either pickup order worked, including when banking had already been taught.

The count changes with actual use. The warning does not teach an already known press. An unseen fallback remains eligible through 6,000 ms from the pickup, never at 6,001. The first two refill lessons and shared news retain priority. If speech cannot fit then, the player can still miss the danger before committing. A free banner can repeat speech. Banner-only refill lacks a personal voice log entry. An older refusal can still outlive the new refill on this path. No real device, readable-time, actual assistive speech or human verdict.

## Checks and limits

The new check failed on the earlier combined trial. The replacement passed, along with the six-second control cases using only an added inert Records.kept object, the refill checks including the independent --fixed mode, hint, food, steering and speech. The earlier combined check still fails at 178 where it requires banking ahead of the danger. The structure gate passed at 2,264 functions. The five local suites passed, chatter 7,090, rules 690, simulated host and guest 101,837 checks over 5,360 ticks, records 49 and service worker 79.

For byte comparison restore one ASCII space on each otherwise empty patch context line listed here. SHA-256 before the omission follows.

- whole.patch 8, 16, 37, 57, 62, 85, 363, 705 — `ef5f6ae4217f1509d9543c31a10e331aa3917b2fdde85ff0681173ce185044f1`
- fix.patch 8, 35, 79, 133, 150, 379, 384, 409, 444 — `89e09732443da84b167a49f405b5eb7b4188f48876504840e2acc5926c0b9e1b`
