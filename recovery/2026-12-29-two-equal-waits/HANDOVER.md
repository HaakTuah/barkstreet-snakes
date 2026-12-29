# Barkstreet Snakes · 29 December 2026 · Two equal waits

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two guest discrepancies

Start from the [larger proposal](../2026-12-29-one-move-left/teach_bitewide-output/whole.patch) on pinned main, tree `83cb5e5390cbd1c42d1825dadfb1ce32316043b6`. These findings belong to that voice system. The [smaller proposal](../2026-12-29-the-saving-press/HANDOVER.md) uses a banner for ordinary hunger and has no two-press lesson in the player's voice.

### Stunned through the same wait

[Review](teach_singlejump-output/challenge.md) · [46 routes](teach_singlejump-output/check.mjs.txt). First add the [guest jump increment](../2026-12-29-a-press-and-a-peck/teach_twicejump-output/fix.patch) for `a1b7fe2001799d90c8ffeec66bcb684a1e4280b7`. Nine guest routes still charged a lesson after the player pressed twice. All genuine singles in the check earned one credit. Both inputs and ordinary immediate copies reproduce the difference without delay.

A stronger control starts at (9,16) heading Right at length four. Dash on 1. Three apples and the edge on 14 leave length four. Turn Up and press jump on 15. Press again on 17. Both requests end at tick 23. A guest waiting for the expiry to grow loses the evidence for the pair. At 24 only the guest can hear the two-press lesson and spend a round. The control on 15 alone deserves it. Keep touch withdrawal and landing cases.

### Still hungry after eating

[Review](teach_snowmeal-output/challenge.md) · [36 pairs](teach_snowmeal-output/check.mjs.txt). Use 83cb5e53 directly. The default run reproduced 26 differences. --fixed failed at 404. At length four, turn Right at (8,10). Enter snow on 401. Eat at (12,10) on 404, while the ordinary hunger warning is still in range. A fresh dash immediately after the meal spends the bank. The local player hears about banking and then shared stamina. The guest can keep only the earlier snack line. Blocking that line until the bite can earn the guest a credit that should wait or never be taken. A single eating move is not enough to determine when the golden apple’s three segments have arrived.

Keep one alarm, the earlier credits, and the distinction between an unseen offer and an already visible warning. A golden apple left on the log before snow is a real control. No spawn change is needed.

## Separate proposals

* [Correct the equal wait](teach_twicejump2-output/fix.patch) on a1b7fe20 → `ce63ea3e747c6473f74eae6e36a44afd7efc800d`. [Account](teach_twicejump2-output/report.md) · [startup and re-arming](teach_twicejump2-output/check.mjs.txt). A known wait can begin on waking, after both presses, without the end changing. The new check for that start does not accept an old or unarmed board alone. The 46 routes now give zero extra guest credits. The eight new controls pass both before and after. Seven scripts passed, including the earlier 74 cases and 40 apple paths. Shape passed with 2,351 functions and 328 imports. The 26 snow differences remain.
* [Integrate the earlier jump change](teach_pressbird-output/fix.patch) on the [longer body lesson](../2026-12-29-a-press-and-a-peck/HANDOVER.md) `d5b16c78cb822ca4955c67ececad0f1e9dc36223`, or use [this whole patch](teach_pressbird-output/whole.patch) on pinned main → `e38c36edc7f7d2fcf866ffbdef8c31e35542914d`. [Account](teach_pressbird-output/report.md) · [bird and presses](teach_pressbird-output/check.mjs.txt). At (23,9) turn up. The bird opens (22,8) under the body and (23,8) ahead. One fresh press jumps to (23,7). Without the jump the snake crashes. On a separate open stretch the guest previously heard the two-press lesson despite pressing twice. That displaced the explanation about a hole under the body. The integrated tree passed 48 routes and eight no-press controls. Fifteen selected scripts passed, with shape at 2,353 functions and 328 imports. Its 46-route stun check still fails in the same nine places. It does not contain the equal-wait correction above.

Do not apply one whole proposal over another. In the equal-wait check, [powerheard](../2026-12-29-turns-in-flight/teach_powerheard-output/check.mjs.txt) supplies the earlier listeners. The bird and presses check reads [stillunder](../2026-12-29-a-press-and-a-peck/teach_stillunder-output/check.mjs.txt).

## Restore

Apply with `git apply --index` and compare `git write-tree`. Run the named sibling checks on Node 24.22.3 after restoring .mjs.txt as .mjs. The jump script needs the [recharge](../2026-12-29-the-guest-turn/teach_recharge-output/check.mjs.txt) and [opening](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt) fixtures. Human controls and engine moves, memory receipts, inert output and immediate host input only. No transport, device or perception result. The preceding reading and jump changes replayed from Git alone with eleven and thirteen checks. All 144 last-minute dash paths also replayed directly from Git.

Patches apply as stored. Only for original SHA-256 comparison restore one ASCII space on each empty context row.

* Equal wait 18,27, first remove the final line `# End of patch.` — `32d116a414396e5b4eb8f3c184d374082472f25befb2a1a37c4fc796a1333fb5`
* Bird and presses 37,60,64,79 — `5155f61ef08ee153ba160ec320785f1271c0ede49d7f61db37d7bbbc2f7c6f51`
* Whole 8,16,37,57,62,85,381,429,440,442,481,532,554,575,577,593,620,657,724,912 — `2c24dccbd52140649ae7b3795fae39bba5f46f822fe8a419b7188c1a1b41052b`
