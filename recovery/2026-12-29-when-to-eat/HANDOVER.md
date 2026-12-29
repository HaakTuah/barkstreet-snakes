# Barkstreet Snakes · 29 December 2026 · When the mouth is full

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two separate ways to help at length three

Start both proposals on [the small turn correction](../2026-12-29-two-first-turns/HANDOVER.md), tree `bc1ed657c3b8d2095fcfcd025ef836596b288954`. Restore it from the original first trial and its turn increment on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Keep the two proposals below independent here. Neither includes a change to a rule or a new control.

### When Green cannot eat yet

[Words only](teach_afterspit-output/fix.patch) → `2c9d1eb435aa25359f17d50e419c3a20e66b7ef8` · [moves](teach_afterspit-output/check.mjs.txt) · [report](teach_afterspit-output/report.md).

“At 3, I must eat once I’ve spat.” is the proposed line for an urgently hungry snake carrying a mushroom. This is a wording choice, still to be judged. Spitting is automatic. The rule holds even on the spit move. Nothing promises there is time left. The ordinary words remain “At 3, I need food now.”

The new check failed on the starting tree and passed here. On the normal seed 7 opening, arriving on move 95 misses the apple. Coming back takes it on 101. Going below the apple and turning Up takes it on 97. Each straight alternative ends in starvation on 102. First placement on 95 gets the full-mouth words. After waiting to 96 or 97 it gets the ordinary words. Resuming after interruption counts once. A mealtime before any placement leaves no log. Another route gets the mushroom on 95 and dies before it comes out. The earlier literal check stops on the changed words at 87. It has not been rewritten.

### Keep the apple in sight

[Placement only](teach_showmeal-output/fix.patch) → `2a48d68a06ad6730fcdd3aaaaa84b22ef4d3a1fc` · [moves](teach_showmeal-output/check.mjs.txt) · [report](teach_showmeal-output/report.md).

Restore [the opening script](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt) too. This check reads its setup. The urgent line prefers a side that keeps ordinary and golden apples clear. Where that would leave no position it tries again with every earlier protection intact, including adjacent food. At (11,16) on move 91 this uncovers (15,16). One move later every available side clips that farther apple. The warning still shows. Next to the apple on 96 the learner sees it before pressing Up. A blocked line hides and resumes without repeated credit.

This check also failed on the starting tree and passed here. Both controls and four routes. The untouched observation in the old opening check now fails at 91 because it expects the tile to be covered. Both increments passed the existing shape check, 2,216 functions and 328 imports. Both still leave the separate question of rival speech.

### Recover the queue checks

[Growth](teach_snowread-output/one.mjs.txt) · [fifteen queue cases](teach_snowread-output/skip.mjs.txt) · [reading and original hashes](teach_snowread-output/report.md).

On the original first proposal all twelve checks passed unchanged. On the small turn proposal two old scripts stopped while loading the longer source. Both new copies use the complete Lessons declaration. The first also finds the clearance constant and free function by name. Reversing the extraction changes yields the two exact originals. Both copies passed on both small trees and on the words trial. The skipped hunger warning returned after growth and one alarm sufficed. The queue copy passed on the placement trial too. The growth copy there still stops at a separate fixed block of Chatter source, lines 345–385. Do not count it as a pass.

The small turn tree also passed all five offline suites. Chatter 7,090 checks, rules 690, records 49, service worker 79. Host and guest state matched for 5,360 ticks and 101,837 checks. Fixed actions and synthetic recipients only. No device or reading evidence. The earlier rival finding remains open on that tree.

### Restore

The previous checkpoint replayed from Git alone. Fifteen checks on the small tree, 44 on the combined tree and five on its incremental form. Totals include reproductions of the rival issue. Use `git apply --index` on the named parent and check `git write-tree`. Restore .mjs.txt files as .mjs in their folders outside the source. Use Node 24.22.3 from the proposed tree.

Both stored patches apply directly. For original SHA-256 comparison only, restore one ASCII space to each listed empty context row.

- Words 17 — `360a9d27b6a21b7b50cc2f531ada22d0af704b37acd97439fa93ab95fd55a7a5`
- Placement 6,22 — `56ee8c0c3209ed0e8ed5feecdab025afd4de166e90006a914e2dcfa7894b6986`
