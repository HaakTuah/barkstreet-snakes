# Barkstreet Snakes · 29 December 2026 · When a player can still steer

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## First fix the missed refill

[The combined proposal](../2026-12-29-launch-and-jump/HANDOVER.md) at `b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8` restored from eleven Git files with all ten listed checks passing. Offline chatter 7,090, rules 690, simulated guest and host 101,837 checks over 5,360 ticks, records 49 and service worker 79 passed. [An independent challenge](teach_bothread-output/challenge.md) still finds an important failure. On shared news a previously unread wrap duration takes the only voice when the golden apple at (17,1) makes jumping possible. Space or tap clears (18,1) and lands alive at (19,1). Straight or a guarded repeat kills the player. [The observation](teach_bothread-output/check.mjs.txt) passed and --fixed failed at 188.

I preserved the three older conflicts. Separate [shot](teach_bothread-output/shot.mjs.txt) and [bank](teach_bothread-output/bank.mjs.txt) checks now assert the new channels and complete the older scenarios. Run the shot as is, bank with --fixed and again with --fixed --reachable. They passed. The edge warning yields to starvation and speaks at (15,2). The leaf count speaks and the banner warns. A turn saves the player. The bank test uses two inert ring answers.

## Independent options

Each [earlier trial](../2026-12-29-jump-or-dash/HANDOVER.md) has a correction below. Use git apply --index in separate checkouts and run .mjs copies of the listed checks with Node 24.22.3. Neither change is part of the combined proposal above.

- [Escape](teach_escape-output/fix.patch) **replaces** both pocket and cut trials on `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. Expect `f04c6fc9656b1c9596148bf45c71dca2ec6918a6`. [Evidence](teach_escape-output/report.md) and [check](teach_escape-output/check.mjs.txt). Neither a binding nor a pocket lesson advised a lethal press at 2.4 or 6.1 seconds. A real turn preserved the full length. A visible rule continued for three clear moves. An unseen offer expired. The earlier cut check expects different words at 122 and the pocket check expects silence after an actual cut at 135. Both fail there. The new check distinguishes the possible move from the actual result.
- [Landing](teach_landing-output/fix.patch) **follows** the flight trial at `ca32bb49eee68a3974a55cf9b5d574024c77a1ec`. Expect `a1c245b7642742395c4b52bb629f3235be51008d`. [Evidence](teach_landing-output/report.md) and [check](teach_landing-output/check.mjs.txt). The parent tells a plain jumper to steer when input must wait. A held golden jump can turn even after move five. From (8,11), the rival takes (14,11). Straight on move six dies. Up lands at (13,10) alive. The ring helpers match main at lines 136–137 of the jumps file. Distance alone does not establish a safe route or detect every crossing.

Both new checks passed as did the two prior hunger checks on each and the original flight check on landing. Structure passed at 2,227 and 2,218 functions respectively. No actual rendering, reading time, live player or transport verdict. Restore one ASCII space to the following blank context rows only for original byte comparison.

- teach_escape 8, 64, 82, 111, 115, 138, 142 — `726d7efe963916c8405ccab7c637e15f73cb7b9b35d9d93db100c6b4d44b611c`
- teach_landing 44, 90 — `3cdd15ccb60dff9d8e83da0db89d3fbe16313bdabdb7749fe17819d3281cd36d`
