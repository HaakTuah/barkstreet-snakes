# Barkstreet Snakes · 29 December 2026 · Turns in flight

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## What to do with a press already heard

Three isolated changes for the [three guest failures](../2026-12-29-before-the-crawl/HANDOVER.md). Each has its own base. Keep them apart until a combined trial is checked. There is a further **blocking placement defect** below. Start from [support whole](../2026-12-29-the-first-round/teach_support-output/whole.patch) on `626653aed2edf3842c4e19ae5f5fdf1189582b7c` to get `aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49`. For the last two changes add [pending](../2026-12-29-before-the-crawl/teach_pending-output/fix.patch) to get `e064c944814ee33655dc3745d00c4fc5b0a5fdf5`.

### Count only chances to turn

[Replacement](teach_pending2-output/fix.patch) directly on aaeb838f → `5462daeb2bb43ac569ad94d38db934c955e13aca` · [check](teach_pending2-output/check.mjs.txt) · [report](teach_pending2-output/report.md).

Press Down during a jump on 41, 42 or 43. At (10,9) on landing tick 44 the guest has a turn waiting. The line about crossing stays unused. Without a turn the same landing still offers it. The wait through a stun also passed. This check failed on e064c944. The original turn check passed here. The independent --fixed run now passed the flight example and failed at the first jump press. The dash failure still reproduced. Shape passed, 2,342 functions and 328 imports.

### One press still to go

[Jump](teach_powerheard-output/fix.patch) on e064c944 → `3ab5147e8be3ff048fe0e06378da153cae1cc808` · [check](teach_powerheard-output/check.mjs.txt) · [report](teach_powerheard-output/report.md).

A guest who already pressed Space, clicked or tapped should no longer see two presses due. A line already seen keeps its receipt. One more press takes off and lands at (14,9), or at (15,9) if delayed a move. The first press hides the advice until the board gives evidence or the five-move window has passed. The focused check failed on both earlier direction trials and passed here, as did the original turn check. The independent --fixed run here still fails on landing with Down. Shape passed, 2,343 functions and 328 imports.

### Count and warning now, control when it works

[Dash](teach_turnlane-output/fix.patch) separately on e064c944 → `1a4d1520112843a1fade6c3a1b095b8ed36824f3` · [check](teach_turnlane-output/check.mjs.txt) · [report](teach_turnlane-output/report.md).

Right pressed before the first clear placement must hold back a dash control for Down. A repeated swipe just after the heading settles still crawls. Wait until the control works. E from (11,9) reaches (14,9). A fresh right swipe at (13,9) reaches (16,9). Both leave a charge. A genuine swipe can briefly delay a later cue. The new check failed on e064c944 and 5462daeb. It passed here with the 16 sideways branches under --fixed and the original turn check. Both independent jump failures still reproduced. Shape passed, 2,341 functions and 328 imports.

### A food warning on top of the apple

[Independent review](teach_nextsquare-output/challenge.md) · [moves](teach_nextsquare-output/check.mjs.txt). Reproduced on 5462daeb and on the [hunger correction](../2026-12-29-before-the-crawl/teach_hungrytail-output/whole.patch) `4167871e10225168b149d55429a89a8a630f9434`. Both --fixed runs failed.

On tick 112 press Right from (10,8). The guest's hungry snake covers all three turning cells, including the saving apple at (12,8). Or turn Right then Up one step earlier. The covered apple is now (11,7). On the next copy the apple clears. Both players eat on the starvation move. Temporary obstruction is proven. No claim that a player died. The local path, straight approach and adjacent food stayed clear.

### Recovery and limits

Apply each stated increment with `git apply --index` and check `git write-tree`. Drop the last .txt from each .mjs.txt in a sibling folder outside the source. Run from the specified tree on Node 24.22.3. Ordinary human listeners, in-memory copies and inert recipients. Late evidence can outlast any bounded local wait. No confirmation of acceptance, delivery, actual device fit or comprehension. A board that never hears the local press still cannot know the queued direction.

The previous checkpoint restored from repository objects alone with 32 checks on hunger whole, four on its increment and 33 on the separate guest trial. These include observations of failures. The hunger tree also passed the five offline suites. Chatter 7,090 checks, rules 690, records 49 and service worker 79. Host and guest state matched on 5,360 ticks and 101,837 checks. That result does not check the guest's lesson placement.

All stored increments apply directly. For original SHA-256 comparison only, restore one ASCII space to each listed empty context row.

- Turns 29 — `ae798f518f8fd4c90f5a9655d409dbd3066fdcc013eaacf42ae00fe9e098a142`
- Jump 33,56 — `8473334c48ca310b263a9a339b572fa1efc40e129d44c3a240afca7189265db5`
- Dash 15 — `717f3d80da9ff81f386f5ecf3bdd2ea56b54a825d2891123d4d4e358b2036a5f`
