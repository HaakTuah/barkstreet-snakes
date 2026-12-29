# Barkstreet Snakes · 29 December 2026 · When hunger returns

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Save the first chance to learn

Use main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` for each start. Apply with `git apply --index` and check `git write-tree`. The three separate increments here each touch game/lessons.js alone. None is a delivery choice.

### Smaller proposal · Refusal on the next warning

Use [firstreturn whole](teach_firstreturn-output/whole.patch) directly on main. Alternatively restore [firstevent whole](../2026-12-29-the-first-lesson-after-food/teach_firstevent-output/whole.patch) for `df03654fae86538a1adad72bdc86c6a89c4d1bba`, then [firstreturn increment](teach_firstreturn-output/fix.patch). Both gave `c69c3dd39d44b8637be2e7184c9f86d486a066bb`.

On 521 press jump at three. Reach gold as snow starts on 522. Growth clears the warning at six on 525. On 526 the jump request expires just when the hunger alarm sounds again. The old proposal omitted the jump lesson. Now the lesson gets that move. With a tired dash on 527 its own first lesson comes next, then ordinary hunger on 528 if still current. This also protects the first refusal after wrap news. The alarm itself still sounds on its move. [Report](teach_firstreturn-output/report.md) · [Eight paired paths](teach_firstreturn-output/check.mjs.txt).

The strict check failed on firstevent and passed here. The [20 returns](../2026-12-29-the-last-turn-to-aim/teach_returnwarn-output/check.mjs.txt), 26 wake paths and 56 snow paths all passed with `--fixed`. These are among 16 selected passing checks. Firstevent and frostturn also passed separately, and the 12 older cases passed with their existing guest fixture adapter. Structure passed with 2,224 functions and 328 imports. An offered banner can still expire, be skipped or fill a place in the queue. Chatter 7,090, rules 690, records 49, service worker 79 and 101,837 guest checks over 5,360 ticks passed.

**Hold the smaller proposal.** After the saving apple use Left 108, Down 114, Right 125, Up 130. Press Up then Left on 140. The refusal queues on 140, ordinary hunger on 141, first aim on 142. The new urgent warning on 142 makes ordinary hunger ineligible. On 153 the old offer still counts against the three waiting places. Both Green and Orange lose the first wet lesson and slide through (18,16) on 155. Without the extra press it queues. Main admits it and loses the refusal instead. A manual drain on 154 tests eligibility only. [Routes and dissent](teach_nextmeal-output/challenge.md) · [68 paths](teach_nextmeal-output/check.mjs.txt) with [redline](../2026-12-29-a-press-and-a-peck/teach_redline-output/check.mjs.txt). Default reproduced on firstreturn, `--main` passed on main and `--fixed` failed here at 153. Keep the useful refusal and reclaim only a permanently obsolete place. The separate loss of first aim when the mushroom starts the warning at three on 138 occurs on both trees.

### Larger proposal · A lesson already placed

Start with [warmbank whole](../2026-12-29-the-first-lesson-after-food/teach_warmbank-output/whole.patch) for `81dd4e2a335a90b286ab18291118caab270c08a7`. Use two separate checkouts.

* [quietspend](teach_quietspend-output/fix.patch) gives `981643c479aa939a1a709928c37d74150e1a6660`. Eat on 1. Jump on 5 and try a dash on 6. The refusal lands on 9. A player who already learned it now keeps the visible apple explanation for its original 3,900 game milliseconds, through 35. A new refusal or the first shared stamina explanation can still take its place. The [20 starts](teach_quietspend-output/check.mjs.txt) failed on 9 before this change and passed after it. The [96 earlier openings](../2026-12-29-the-last-turn-to-aim/teach_seconddash-output/check.mjs.txt) passed with `--fixed`. Ten selected checks plus the meal and fire cases passed. The 12 silent screens at three in the separate shielded and fatal cases remain visible in the results. [Report](teach_quietspend-output/report.md).
* Apply [aimturn](../2026-12-29-the-last-turn-to-aim/teach_aimturn-output/fix.patch) for `bbc99011e57cf18437aebd67cdebb5c6797ea1ca` then [clearstun](teach_clearstun-output/fix.patch) for `8e3e1294c34a87bd242f9503661c3ee478fc4dc0`. Hit the edge at (13,0) with Up, Right and Down waiting. The collision discards all three. On waking, Down can still turn a miss into a hit. Both seats get the line on 8. Enter Down then Left during the stun instead and the shot is already decided. Neither seat gets a late lesson. The [14 pairs](teach_clearstun-output/check.mjs.txt) failed before and passed after. All [36 waking and 32 landing pairs](../2026-12-29-the-last-turn-to-aim/teach_aimreply-output/check.mjs.txt) now passed with `--fixed`, as did the 64 late placement pairs with no false credits. Ten selected checks plus aimturn passed. [Report](teach_clearstun-output/report.md). Presses in transit at impact remain uncertain.
* Both structure checks passed with 2,355 functions and 328 imports. Both retain the earlier unforced gaps on 72–76, 80 and 82–84. Do not assume these increments work together.

### Restoring the evidence

Restore .mjs.txt as .mjs in the named sibling directories and run each check from its own candidate with Node 24.22.3. The small check uses returnwarn, [snowsmall](../2026-12-29-after-a-snow-meal/teach_snowsmall-output/check.mjs.txt) and [snowmeal](../2026-12-29-two-equal-waits/teach_snowmeal-output/check.mjs.txt). The bank check uses seconddash. The waking check uses aimreply and [pressjoin2](../2026-12-29-at-the-apple/teach_pressjoin2-output/check.mjs.txt). For the three earlier challenges, use the default reproduction and then `--fixed` on the relevant correction.

All patches apply as stored. Only to reproduce the original builder bytes, restore one ASCII space to otherwise empty lines of firstreturn, counting from 1. For fix.patch use 17, 48 and 62 for SHA-256 `b05138bf845bda2383c27222a53360eaedb556c83349edd4dcf8178e798d38ae`. For whole.patch use 8, 16, 37, 57, 62, 85, 311 and 403 for `6b3729831acc225ab8c7c5e6da2e29cb2ba4f4455d207bc5fc72de5bc5ada915`.

For the exact original check bytes add a single final LF to each of the two stored scripts for quietspend and nextmeal. Their original SHA-256 values are `13b0479c64fabe4fc874c0c55f9cae6413ab64cc668fc4e05f6cb759418bfd9d` and `f8e6d015df8392f0992f52945daef76ca1060e8c2851d16d3e90f91e4ebabcd6` in that order. Only the empty final lines were removed to pass the whitespace check.

The previous aim and two refusal cases replayed from the local repository, including the failures as observations. The checks use scripted humans with real keyboard and touch listeners, offline board copies, synthetic positions and recipients, and memory-only records. No actual device, timing, speech, perception or transport result.
