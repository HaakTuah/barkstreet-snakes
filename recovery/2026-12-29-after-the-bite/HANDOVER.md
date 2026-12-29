# Barkstreet Snakes · 29 December 2026 · After the bite and after the cut

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## What the last bite leaves you able to do

**Two separate local trials, both with open safety findings.** The [original small warning](../2026-12-29-voice-guide/HANDOVER.md) remains independently recoverable. Neither trial includes the [fire and aiming changes](../2026-12-29-active-turn/HANDOVER.md). Keep every proposal separate from main. Check the manifest, copy each inert .mjs.txt check to .mjs, run under Node 24.22.3 from the corresponding staged checkout. These use fixed actions and simulated display, storage and time. No live play or usability verdict.

[The combined pickup and stamina route](teach_gains-output/report.md) takes [whole.patch](teach_gains-output/whole.patch) alone from clean `626653aed2edf3842c4e19ae5f5fdf1189582b7c` to staged tree `8ec3f2790d6c412dc6f3d93e6ac37038ab5d6c4b` with git apply --index. Alternatively apply [fix.patch](teach_gains-output/fix.patch) once to the [previous pickup tree](../2026-12-29-warning-first/HANDOVER.md) `dccc79ac664c8c07c925ddb7111778a5cca0f11c`. Both routes gave the same tree and passed [the check](teach_gains-output/check.mjs.txt).

A rejected dash can land on a golden apple. The old banner said to wait. The new lesson explains the refill immediately. The next tap or Space saves the player. Spending ordinary food on either square of a dash still leaves too little stamina for that jump. Turning saves the player. Swapping one ordinary apple for a golden one restores the jump. Each of the first two taught rounds can explain banking, exhaustion and the refused retry.

**Correct the ordinary key before reuse.** A second worker found that in a later round a forward swipe recommended just after a turn can still count as steering. On the apple at (10,10) facing down this can kill the player. Tap and E live. The landing on (10,11) has the same risk. On the rightmost apple facing out, E and a swipe both work but die. Down lives. Recheck both permission to show the key and withdrawal while visible. Also keep the known blocked speech, shared banner and missing personal log cases open.

The new test failed on its parent. The cue, refill and corrected food checks passed. The former combined check still expects a refusal at 147, the stamina check at 85 and both fixed controls at 165 expect silence on a leaf now spoken. Preserve those differences. Structure passed at 2,272 functions. Chatter 7,090, rules 690, simulated guest and host 101,837 over 5,360 ticks, records 49 and service worker 79 passed locally. These suites did not catch the new control examples.

## Two sides of a cut

[The cut trial](teach_tail-output/report.md) applies [fix.patch](teach_tail-output/fix.patch) to [the two-round tree](../2026-12-29-two-rounds/HANDOVER.md) `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`, giving `abfced565acda7058c77c65fa8d65f2ac6ad526e`. [Focused play](teach_tail-output/check.mjs.txt) passed. A player can eat a rival's bead on the following move, squash their own, or cut over a hole and get none. A fresh cut from six back to three after an earlier warning still merits a reaction. Structure **failed** on cuts, 26 branch points at line 123. Keep out of integration.

The key offered just before a cut can outlive it. At (9,1) going up after a cut to three, following it dies and turning right lives. Suppressing every key at three also misses a position where only a golden dash lives. The separate existing drop-tail banner can recommend a lethal move when gold extends the path into a hole or a hole lies under the body. These are independent reports to reproduce.

For byte comparison restore one ASCII space on each otherwise empty patch context line listed here. Original SHA-256 follows.

- teach_gains whole.patch 8, 16, 37, 57, 62, 85, 363, 747 — `3d56db725a9ffe72a919d18929a56831db66eb5d62d8d1114628d890985e26b5`
- teach_gains fix.patch 21, 26, 42, 90, 99, 142, 161, 166, 239, 243, 252, 274 — `77a4fadd07ae0596c79c7fb32b41e083d329756ce6ddf7e6cec4b5fd98b26052`
- teach_tail fix.patch 8, 35, 58, 62 — `b15d837d76725963a014b6eec5388797de52ff7f4853a11b9be422774efec29c`
