# #843 · Independent review of danger scoring

Stance: adversarial.

**Keep the behavioral tests first. Defer the score rewrite.** I found no lost valid input. Naming both contributions clarifies the final maximum. The rewrite also grows an 18-line function to 26 lines and exchanges the explicit adjacent threshold for a cap. Of three fewer outer branches, two move into a callback because the parser counts only braced arrow bodies separately (core/scripts/javascript-functions.mjs:5–18). The estimated overall change is 18 to 17. No evidence here establishes a speed gain or frequent edits to this function. The controller's caller being busy gives only indirect grounds for priority.

## Equivalence

At game/round.js:474–490 both versions call player once and guard in the same order. Identity still skips self before reading alive. Other live heads are read x then y in the same order with the same Manhattan minimum. On the 24-cell side (tuning.js:6), valid distances are integers 0–46. An empty scan leaves 99. Distances 0 and 1 cap to 1, 2–4 give exactly .75, .5 and .25, and every greater distance gives positive zero. No new rounding affects any quarter. Even a NaN distance falls through to zero in both.

The three probes retain bounds before holes before live occupancy, including self, with the same x-before-y and first-match short circuits. Returning false for an inactive snake gives Array.some the same truth value as its previous falsy result. Zero and one open cells use the identical .85 and .5 literals. With two or three, max with positive zero preserves every possible nonnegative score, including positive zero. Extra Math.min and Math.max calls could be observed through substituted built-ins. This argument assumes standard built-ins and makes no timing claim.

## Gaps

**Blocking for adoption, not for retaining this experiment.** report.md:24–28 gives isolated evidence. No project test directly names either score under tools/. The babble test supplies its own 0 and 1 (tools/chatter/06-babble.js:85–88). It cannot catch a changed .25 cutoff or swapped combination. Design 21:143–147 says past a quarter, while audio/music.js:193 includes equality. Preserve the observed score boundary. The score probe cannot settle cue behavior or timing. Chatter.update precedes afterTick at game/core.js:449–455.

A standalone tools/danger-test.js would be selectable by name through scripts/test.sh:33, absent from its default list at line 8 and CI's explicit calls (.github/workflows/tests.yml:92–117). For later integration, a focused controller test required by tools/chatter-test.js alongside its sound checks could use both existing selectors. Its parts loader also collects sorted .js files in tools/chatter/ (tools/parts.js:13–17). Keep assertions on scores and probes, drop hashes and two-source traces from permanent tests. Establish them first on unchanged code with project Node 26.14.0 (core/.node-version). Project checks, baseline reconciliation and playback evidence remain outstanding.

Rule: core/tasks/cleaning.md · How cleaning is done · safe first
Job: asked

**Nonblocking test gap.** check.mjs:21–76 of the proposal uses side 10, self first, at most two opponents and no isPlayer flags. A nearest scan considering only the first and last rivals could match those score expectations. On a 24-wide board, a guest in seat 2 at (14,6) facing west with human heads at (1,8) and (14,8) and a final head at (13,1) needs .75. Ignoring the middle rival gives 0. Only the selected human is self. Also the no-board fixture tests a stubbed guard alone. Real player() dereferences theGame.snakes first (game/core.js:242–245). Neither issue is a regression in the diff.

Job: unforeseen

## Independent check

From a clean checkout of 626653aed2edf3842c4e19ae5f5fdf1189582b7c with both output directories beside it, run `node ../danger_review-output/check.mjs` under Node 24.22.3. Seven paired guest cases passed, zero failed or skipped. They check exact scores and ordered hole keys, including a fourth seat's tail, the second hole probe and competition between risks. Only the two reviewed, hash-pinned dangerOf functions ran, using synthetic objects. No project suite, controller initialization, game, engine, audio, simulation or gate ran.

Reviewed the assigned issue, project instructions and imports, builder and reviewer guidance, both review guides, security and privacy rules, cleaning, shape, test writing, workflow rules, relevant game and sound design sections and the proposal against the cited source and selectors.
