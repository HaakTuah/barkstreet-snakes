# Barkstreet Snakes · 29 December 2026 · The turn after food

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · What the first apple buys

**There is a new reason to save the opening line.** With the bank from move 1, a double press or tap on 2 and a fresh forward dash on 31 take a second apple. Skip the first apple, reach the same departure cell facing the same way, and the dash is refused. The player is 284 game milliseconds short. Use seat 0 on seed 552 or seat 1 on 1578. [Exact routes and limits](teach_gofruit-output/challenge.md) · [66 openings](teach_gofruit-output/check.mjs.txt).

In the larger proposal the first bank explanation is gone by move 2 without any competing line. At the sampled steps, 153 ms of a requested 3,900 elapse. Repeat once and both teaching credits can be spent. This reproduces on `b956eb3f667be3a3e2e783cfb898a83fdf610ea2` and on the new larger tree. The default check confirms the problem. Its `--fixed` requirement fails. A first-move ordinary apple also shows that the guest’s first growth estimate can be wrong by one without any observable loss here. The recorded golden fruit on seed 887 was later. First-move golden reach remains unknown.

## Two alternatives on main

These are **separate local proposals**. Use one whole patch on `626653aed2edf3842c4e19ae5f5fdf1189582b7c` or the matching increment on the parent named below. Both routes gave the listed tree with `git apply --index`, a reverse check and `git write-tree`. Keep delivery held. Neither an advisory check nor a passing suite grants clearance.

| | Smaller, urgent voice | Larger, personal lessons |
| --- | --- | --- |
| Direct from main | [Whole patch](teach_frostturn-output/whole.patch) | [Whole patch](teach_blizzard-output/whole.patch) |
| Parent tree for increment | `453379e8cdd03518c61ed6f22d3335596e00a24a` | `0eae528a9bbee25f4909c16d9664b8fab07e9130` |
| Increment | [After the bite](teach_frostturn-output/fix.patch) | [Through the shield](teach_blizzard-output/fix.patch) |
| Result tree | `059ff08171ba0de50b72166852de4235219d3d1a` | `6e267d964f0ce34a078041285f14d8472e00f895` |
| Files and shape | 10 files, 2,220 functions, 328 imports | 12 files, 2,355 functions, 328 imports |
| New focused checks | [12 paired paths and eight callback and action pairs](teach_frostturn-output/check.mjs.txt) | [32 crossings in snow](teach_blizzard-output/check.mjs.txt) |
| Reading | [The turn after food](teach_frostturn-output/report.md) | [A cut while stunned](teach_blizzard-output/report.md) |

**Smaller.** Eat as snow starts, then spend the bank on the next move. The first alarm no longer hides that stamina lesson. The same 56 paired snow paths went from ten missing immediate lessons to zero. All 14 selected checks and 12 older checks passed, the latter with the [existing fixture adapter](../2026-12-29-the-guest-turn/teach_tinyfeed2-output/check.mjs.txt). The first observation uses a different estimate from the larger trial. Consecutive board updates matter. The fallback after a gap cannot reconstruct unseen growth. Check a refused power during the first warning before preferring this smaller change.

**Larger.** After golden fruit on 404 and a shielded bump on 405, losing one segment at three on 406 now explains the cut. If the line had no room, the deferred ordinary reminder can return at six on 412. The six differences in 22 pairs and the 26 in 36 earlier snow meals are gone. Forty selected checks passed, including the 144 last-move refusal paths. This leaves the opening reading problem above. Also check a guest’s fire warning on a bite at three. A first fit on that move may spend the wrong lesson. Keep that distinct from a shielded stun through a fatal burn.

**Both.** The 40 paths from Go still give the saving turn onto the apple as the mushroom leaves on 102. Both passed the installed structure check without a baseline change. Each passed the same five offline suites on Node 24.22.3. Chatter 7,090, rules 690, records 49, service worker 79, guest 101,837 checks across 5,360 ticks. These suites alone miss the reading failure. Human control listeners, scripted tracks, offline board copies, inert recipients and memory-only counts. No inference about actual screens, network delivery or what a player understood.

## Reproduce

Restore .mjs.txt as .mjs in the sibling folder named in each script. The smaller check reads [snowmeal](../2026-12-29-two-equal-waits/teach_snowmeal-output/check.mjs.txt), [growstep](../2026-12-29-after-a-snow-meal/teach_growstep-output/check.mjs.txt) and [snowsmall](../2026-12-29-after-a-snow-meal/teach_snowsmall-output/check.mjs.txt). Use `--before` on the smaller parent. The larger check reads [stillunder](../2026-12-29-a-press-and-a-peck/teach_stillunder-output/check.mjs.txt) with [powerheard](../2026-12-29-turns-in-flight/teach_powerheard-output/check.mjs.txt) available. Both new checks inspect the new guest record. An absent record on the old parent is a fixture mismatch. Use the original snowmeal, growstep and snowsmall checks with `--fixed` for the actual before and after failures. The previous checkpoint replayed from local Git with 3, 20, 15 and 1 selected checks respectively, including reproduction of its known problems.

Patches apply as stored. Only for comparison with original SHA-256 restore one ASCII space on each empty context row.

* Smaller increment 16,56,61,84 — `0cee27d69465b0745cda795ced3f7103b8d19e7f06389f93aebcfe76359b0091`
* Smaller whole 8,16,37,57,62,85,311,403 — `22b3977e71e1910aad68594b890e40edab2dd8df6b1eed6c0e984ae7efa03f95`
* Larger increment 8,31,44 — `cf4fb94e71201efb67e78f6f6083adddc2e7a3e99532e76e7be3c25b801e8133`
* Larger whole 8,16,37,57,62,85,381,429,440,442,481,532,554,575,577,593,620,657,724,1163 — `c23778e566e88ff4ddd150a0883b91779f7452cb00d2ef6011241b4ee881c3e5`
