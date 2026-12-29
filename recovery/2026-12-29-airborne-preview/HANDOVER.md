# Barkstreet Snakes · 29 December 2026 · The preview can lead over a pit

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A half-step toward an unsupported square

The [initial reading](lead_check-output/report.md) identified a mismatch between bridge prediction and the next move. The [independent check](lead_path-output/challenge.md) reached it with ordinary player inputs in both seat orders. A supporting body still in flight can occupy a cell in the preview even though it cannot carry a rider there.

Two humans face north on bark. Start their heads at (10, 4) and (9, 5), each with three segments behind. The first jumps once. After two moves queue an east turn for the second. Its head at (9, 3) is aiming at a body cell at (10, 3).

| Pit in column 10 | On the third move |
| --- | --- |
| Row 3 only | The first snake has landed. The rider crosses to (10, 3). |
| Rows 3, 2 and 1 | The first snake is still airborne. The rider hits the rim and stays at (9, 3), losing a segment and receiving a stun. |

At a supplied quarter cell past centre, the prediction gives a quarter-cell advance to the east in both cases. That advance does not mean the full move took place. An early turn can leave the prediction unchanged. A very late turn might never be drawn before the rules resolve it. No screen, reaction or frequency evidence.

## Proposed comment and reproduction

The [comment-only patch](lead_check-output/fix.patch) narrows a misleading comparison between bridgeFor and bridgeAt. It does not change how far the head leads. No product fix is claimed. Structure debt in predict remains.

Use Node 24.22.3 with main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and sibling output directories. Restore each .mjs.txt file as .mjs.

1. On main run `node --permission --allow-fs-read=index.html --allow-fs-read=tuning.js --allow-fs-read=engine --allow-fs-read=ai --allow-fs-read=tools/seeded.js --allow-fs-read=tools/game-files.js --allow-fs-read=render/lead.js ../lead_path-output/check.mjs`. The [movement checker](lead_path-output/check.mjs.txt) passed both boards in both seats, including an isolated prediction. Its line positions rely on the pinned source. Run it before any comment edit.
2. In a separate source copy apply the patch after verifying SHA-256 `b1c6ca9fe9c6cca4db0800fd1da72155fab865734b38254510216cd3a914a88a`. The resulting tree is `3c69e04657bea7c82415641055f32c6cfddf9c31`. Only render/lead.js changes. Removing lines starting with two slashes leaves byte-identical source. Syntax, patch reversal and whitespace passed.
3. On each source run `node --permission --allow-fs-read=render/lead.js ../lead_check-output/check.mjs`. The [four synthetic checks](lead_check-output/check.mjs.txt) reproduce the landed and airborne cases and two controls, an open pit and a departing tip.

Keep any later prediction change separate from this comment and from the [stopped collision proposals](../2026-12-29-bridge-impact/HANDOVER.md).
