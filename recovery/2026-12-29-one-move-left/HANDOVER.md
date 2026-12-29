# Barkstreet Snakes · 29 December 2026 · One move left

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Choose one route from main

Both complete patches apply directly to pinned main. They are alternatives. Neither changes the original nine-file trial.

* [Smaller](teach_tinyfeed-output/whole.patch) → `453379e8cdd03518c61ed6f22d3335596e00a24a`. Ten files. At length three Green can explain why the mushroom prevents eating. Other lessons such as banked stamina still use banners. The guest now saves the at-three crash line on its own apple move. [Report](teach_tinyfeed-output/report.md) · [24 paired paths](teach_tinyfeed-output/check.mjs.txt). The ruling matters even when another player eats first. A mushroom is no meal.
* [Broader](teach_bitewide-output/whole.patch) → `83cb5e5390cbd1c42d1825dadfb1ce32316043b6`. Twelve files. Adds the same chance to explain the full mouth while keeping the other personal voice lessons. [Report](teach_bitewide-output/report.md) · [22 routes](teach_bitewide-output/check.mjs.txt). From seed 7, dash on 96 then Up on 102 to eat on the spit. A dash on 86 instead brings release to 101. Green can live through release and still starve a move later. Each route gets one alarm. A visible line may finish. An unseen line expires.

## Why it takes two changes

[Saving turn and rival](teach_lightbite-output/report.md) · [four openings](teach_lightbite-output/check.mjs.txt). Without the change in words, one earlier hunger warning can silence the explanation. Without the change in rival placement, Orange’s speech can cover the very apple Green needs. Both keyboard and touch keep the pressed path clear when the personal line fits. The rival line is available again after the meal. This uses replayed speech on a human track.

[Independent edge check](teach_edgebite-output/challenge.md) · [54 pairs](teach_edgebite-output/check.mjs.txt). At (23,8), the bite does not protect a player who continues straight. Growth waits for the next successful move. Down saves the player. The old guest warning could tell a true and useful rule, especially if the hunger line never fit. It would consume that round’s only warning even with a safe turn queued and could displace the bank lesson. Keep pickup priority. The tests do not show how anyone would respond.

## What passed and where it stops

* The two smaller increments from the previous checkpoint, combined in either one [patch](teach_lightbite-output/fix.patch) or two steps from `4d825166e747ad0c019fe8cb9a3097bd4296a935`, produce `77a0d814a9e7b90ca426405387accc446ce36de5`. The two-step route was recovered from Git with seven checks. On this tree 22 selected checks passed, including both restored snow cases. The guest --meal diagnostic and the newer paired bite test both fail.
* Apply [this small increment](teach_tinyfeed-output/fix.patch) only to 77a0d814. This and the direct smaller patch agree. The new checks pass, including --meal. Fifteen of the selected 24 scripts pass. Nine older local fixtures lack `guesting`, present in game/core.js. Both snow checks and the older three, live, live extra, food, waiting, urgent and bite checks stop there. Keep those nine unresolved. Both smaller trees passed shape with 2,217 functions and 328 imports.
* The [broader increment](teach_bitewide-output/fix.patch) on `0cbed0b3c053d830f2f49268d1ccdf9c039e6333` and the direct broader patch agree. Its new check failed on the parent. All 24 selected scripts passed here, including both paired meal checks, the edge review and 16 last-move routes with six separate release cases. Shape passed at 2,349 functions and 328 imports.

The five offline suites last passed at 0cbed0b3. Separate suite runs on the two complete patches have started. The newer guest double-press question is outside these checks.

Real listeners, rules, ordinary offline board copies, synthetic speech boxes, inert output and in-memory receipts throughout. Keep earlier limits on host-only boards, actual display, reading time, delivery and tone. No first crash or death changes.

## Repeat

Run from each checkout on Node 24.22.3. Use `git apply --index` and compare `git write-tree`. Restore the sibling script folders, dropping the final .txt. The smaller check reads edgebite here. Lightbite reads [afterspit](../2026-12-29-when-to-eat/teach_afterspit-output/check.mjs.txt) and bitewide reads [openmeal](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt). The previous separate change, rival, larger meal and larger pickup routes replayed from Git alone with four, four, one and 22 checks.

For original SHA-256 comparison only, restore one ASCII space on these empty context rows.

* Small pair 18,58,74 — `bccd78af78bebe65e91b166f894469833a8e2ea117549810c627d76808680477`
* Smaller whole 8,16,37,57,62,85,311,402 — `7e4f9e1ee8a31f30dab8a98a4d097c7a9ca5af6627ef40b4ca433b8acf3b8111`
* Broader increment 8,29,47,56 — `407caa9e3bcd9047529e036b2b4829e7342d954695763810f1d57231a8addd94`
* Broader whole 8,16,37,57,62,85,381,429,440,442,481,532,554,575,577,593,620,657,724,973 — `a9c6d5874bfe5ad5cc4d0b117a38a791c138fae8e6d51f02f8b81f1baa1d8c14`
