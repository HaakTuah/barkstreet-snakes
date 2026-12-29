# Barkstreet Snakes · 29 December 2026 · The sliding lesson

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Who can slide over the mushroom?

**Hold both alternatives.** In separate checkouts from main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, use `git apply --index` as stored. Verify `git write-tree` at each step. The earlier standalone start change is separate.

### Smaller · Room for a true warning

Use [wetslot whole](teach_wetslot-output/whole.patch), or [firstreturn whole](../2026-12-29-when-hunger-returns/teach_firstreturn-output/whole.patch) giving `c69c3dd39d44b8637be2e7184c9f86d486a066bb`, then [wetslot increment](teach_wetslot-output/fix.patch). Both yielded `02b44eba2102bb304c05696c2c1f68669c1fdbbb`. The increment changes game/lessons.js and game/toasts.js.

From the [saving apple route](../2026-12-29-when-hunger-returns/teach_nextmeal-output/challenge.md), press Up again before Left on 140. When the urgent warning appears, ordinary hunger can no longer help. On 153 that line now gives up its place. The refusal, first aim and wet lesson remain eligible in order. Both learners pass over their mushroom at (18,16) on 155. The check also reaches the landing with the refusal a move earlier or later. A first urgent placement on 153 itself still comes *after* the queue decision. A line that might become useful again after growth must keep its place. The earlier loss on 138 and the pending meal near the edge remain open.

The [32 landings and four expiry controls](teach_wetslot-output/check.mjs.txt) failed on the parent at 153 and passed here. All [68 earlier routes](../2026-12-29-when-hunger-returns/teach_nextmeal-output/check.mjs.txt) passed with `--fixed`. Use also [redline](../2026-12-29-a-press-and-a-peck/teach_redline-output/check.mjs.txt) for both. [Implementation and limits](teach_wetslot-output/report.md). The structure check first flagged 19 functions in game/round.js and rendering. I compared the round file and complete render, checks and core tree IDs to the passing parent. All matched. The identical command on the same indexed tree passed with 2,226 functions and 328 imports. No gate or baseline change. The reason for the difference is unconfirmed.

**Another case still fails.** The [independent review](teach_wetread-output/challenge.md) found a first “Too early” lesson blocked by an expired dash refusal. Jump on 93. Ask for a dash on 96 and again before turning Right on 99. After the saving meal, jump on 149. At (17,16) on 154, the refused dash is already past its six-second limit. It counts against the three waiting places, so the game marks the jump advice taught and drops it. Jump again on 155 to cross the mushroom, clear Peach on 156 and land safely on 158. Keep going without the jump and Peach ends the round on 156. Even the admitted control did not show before this decision. Do not count admission as timely advice.

The [40 paths](teach_wetread-output/check.mjs.txt) passed in observation mode here and with `--before` on firstreturn. The strict `--fixed` check failed at 154. Use nextmeal and redline as above. The 20 earlier refusal cases, 26 wake paths, 56 snow paths, 40 openings and both steering checks passed on wetslot. So did firstreturn, firstevent and frostturn. Those checks cover separate decisions.

### Larger · A chance to steer a reply

Use [wakeread whole](teach_wakeread-output/whole.patch), or [warmbank whole](../2026-12-29-the-first-lesson-after-food/teach_warmbank-output/whole.patch) giving `81dd4e2a335a90b286ab18291118caab270c08a7`, then [wakeread increment](teach_wakeread-output/fix.patch). Both yielded `9fca69512e97296b7845c73aa40d435a530e60f2`. This combines aimturn, clearstun and quietspend. The increment changes game/lessons.js.

Eat on 1, jump on 2, try to dash on 3. The learned refusal on 6 used to blank the apple explanation. Now it stays until a hit on 10. A crash on 13, shielded or plain, clears Up and Right. On waking, Down sends a strength-five reply through (13,3), leaving the rival at three. Right misses. Lock the turn during the stun instead and neither seat gets a late credit. The [24 pairs](teach_wakeread-output/check.mjs.txt) failed on the parent on 6 and passed here. Seventeen selected checks plus clearstun passed. Structure passed with 2,355 functions and 328 imports. The 12 silent cases on shielded and fatal fire and unforced gaps on 72–76, 80 and 82–84 remain.

**Guest omission.** Four other pairs with `--wet-only` reproduce on parent and candidate. Turn Right. The mushroom lands at (19,0) on 21. Both snakes can cross it on 23. The local learner gets the lesson and the guest does not. The guest sees who spat and where it landed. The food copy has the slide deadline but no owner. `--fixed` fails on the guest. Keep the priority of an actual injury. Use [aimreply](../2026-12-29-the-last-turn-to-aim/teach_aimreply-output/check.mjs.txt) and [pressjoin2](../2026-12-29-at-the-apple/teach_pressjoin2-output/check.mjs.txt). [Implementation and limits](teach_wakeread-output/report.md).

### Evidence and original bytes

Node 24.22.3, restore .mjs.txt as .mjs in named sibling directories and run from each source checkout. The larger candidate passed Chatter 7,090, rules 690, records 49, service worker 79 and 101,837 guest checks over 5,360 ticks. The preceding first-touch patch replayed from its three local Git files, with both the intended correction and the inherited interruption losses. Scripted humans use actual input listeners, synthetic space, inert recipients, in-memory receipts and offline board copies. No claim of real timing, fit, comprehension, speech or transport.

Only to reproduce original patch bytes, restore one ASCII space on each listed empty line, counting from 1. The stored patches apply directly.

| File | Lines | Original SHA-256 |
| --- | --- | --- |
| wetslot fix | 19 | `330437533d2a82ba05942bf2443570f1c4422543c706eea5f27cdd509b78c467` |
| wetslot whole | 8, 16, 37, 57, 62, 85, 311, 403 | `7d29030c18314ded2007a2f2c90728b4f46028202d68565e95146f5fc1bdde0c` |
| wakeread whole | 8, 16, 37, 57, 62, 85, 381, 429, 440, 442, 481, 532, 554, 575, 577, 593, 620, 657, 724, 1168 | `2b4ee39db3588ba6ba90a7416d1b106e58ceda618d1269c44fc94f5d99ecb477` |
