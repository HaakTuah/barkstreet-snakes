# Barkstreet Snakes · 29 December 2026 · A press and a peck

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keep the saving turn available

[Last-minute refusal](teach_redline-output/challenge.md) · [144 fresh replays](teach_redline-output/check.mjs.txt). Start from the [larger proposal](../2026-12-29-one-move-left/teach_bitewide-output/whole.patch) `83cb5e5390cbd1c42d1825dadfb1ce32316043b6`. All 144 passed. On the full-mouth route keep the successful dash on 96 and try again on 97 and 101. On 102, pressing forward asks for a dash the player cannot afford. Turn Up too and a single step still takes the apple. Without Up, the player starves. A refusal does not take over from an urgent hunger line. A meal that restores only part of a deficit cannot teach banking spare stamina. A separate route that actually has some left can. Early unforced gaps on moves 72–76, 80 and 82–84 remain in the account. The placement checks concentrate on move 86 onward.

## A guest’s second jump press

[Jump increment](teach_twicejump-output/fix.patch) · [reasoning and limits](teach_twicejump-output/report.md) · [74 cases](teach_twicejump-output/check.mjs.txt). Apply to 83cb5e53 for `a1b7fe2001799d90c8ffeec66bcb684a1e4280b7`. Only game/input.js and game/lessons.js change. The guest can remember a pair of presses up to the observed expiry. Turning a held touch into a swipe withdraws that press. No change to the meaning of a control or the copy.

The check failed on the parent and passed here. Two presses on 23 and 24 expire without falsely spending the single-press lesson. A real single still gets the hint. A press made in flight no longer spoils the first single on landing. Twelve other scripts passed here including the 40 apple paths and the older guest press cases. Shape passed, 2,351 functions and 328 imports.

**Open case.** A second press while stunned can leave the end of the wait unchanged. An independent reviewer reports a guest-only lesson after pressing jump on 20 and 22 during a stun. Keep this separate from delayed or missing deliveries. No conclusion that all pairs now work.

## Keep a placed explanation long enough to read

[Review](teach_stillunder-output/challenge.md) · [test](teach_stillunder-output/check.mjs.txt). Instead start on 83cb5e53 and add the [body strike](../2026-12-29-the-guest-turn/teach_underbody-output/fix.patch) to get `662d0b587b21716bd577977e353b8caab3113b04`. Two one-move views can use both device credits for “Only my head can fall in.” Two nominal steps total at most 240 ms against 3,900 ms requested for each placement. The third encounter is quiet. Reproduced with both controls locally and on a copied board. --fixed fails on this parent.

Apply [the reading correction](teach_underbody2-output/fix.patch) there to get `d5b16c78cb822ca4955c67ececad0f1e9dc36223`. [Account](teach_underbody2-output/report.md) · [revised expectations](teach_underbody2-output/check.mjs.txt). A lesson never placed still needs a body across that patch. A lesson already placed can finish on clear ground. Both the review with --fixed and revised check passed with nine other checks. The original body strike test still expects immediate disappearance and fails at carry. Its earlier result and original file remain intact. Shape passed, 2,351 functions and 328 imports.

These two increments are separate. In-memory clocks and accepted placement do not establish human reading, physical fit, network delivery or live operation.

## Repeat

Apply with `git apply --index` and compare `git write-tree`. Use Node 24.22.3 with each named sibling .mjs.txt restored as .mjs, running from the corresponding checkout. The jump check reads [recharge](../2026-12-29-the-guest-turn/teach_recharge-output/check.mjs.txt) and [openmeal](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt) with pinned hashes. [Previous guide](../2026-12-29-the-saving-press/HANDOVER.md). Its two-file replay passed all 40 paths in each version. The earlier Git-only runs also passed 25 smaller checks, two larger checks including the charge discrepancy reproduction and ten body-strike checks.

Both patches apply directly. For original SHA-256 comparison only, restore one ASCII space on each empty context row below.

* Jump 37,60,64,79 — `103ced5685f636221aac4173900bf19763d95b0cd8b75a18a0592303acd56119`
* Reading 14, first remove the final line `# End of patch.` — `b3fca98ce9e74df185b43cf338f7dcb58b1844ed8d551fd94aacdc35ae84980a`
