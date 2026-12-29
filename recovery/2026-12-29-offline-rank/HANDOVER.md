# Barkstreet Snakes · 29 December 2026 · Offline Hall rank

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## A correction to review

The [existing failure](../2026-12-29-round-results/HANDOVER.md) is separate from the endRound cleanup. With two survivors, a player eliminated at the same time as a rival can share third place yet finish fourth in the Hall on food. On main the early card can offer the player third. The offer can disappear on the final card even when a name is being typed.

The [proposed change](earlyrank-output/earlyrank.patch) projects a normal finish, as design 43 requires. In a running offline round it counts an unsaved rival with a better place, or more food at the same place. Equal places within that round imply a simultaneous loss. A later rival loss still counts when an early card is restored. The [builder’s account](earlyrank-output/earlyrank.md) describes the gap and reproduction.

Only yourRank in game/cards.js changes. The proposal allocates a temporary filtered array at card display. Keep the immediate player save and delayed rival writes. Leaving before the round finishes still discards the rival records. Player placement, personal rank, online ranking, sorting, eligibility rules and the single offer remain separate from the estimate.

## Reproduce on main

Use a separate clean checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, local Node 24.22.3 and LF. Inspect the evidence and check the manifest. Copy the two output directories beside the checkout and remove only the final .txt from [earlyrank.mjs](earlyrank-output/earlyrank.mjs.txt) and [challenge.mjs](rank_context-output/challenge.mjs.txt). Keep the patch bytes intact. Both probes read pinned source and construct the proposed change in memory before it is applied.

```sh
git apply --check --index ../earlyrank-output/earlyrank.patch
node ../earlyrank-output/earlyrank.mjs
```

Expect exit 1 with 26 misses in 246 assertions. Review those before proceeding. Use the same clean source for the following.

```sh
node ../earlyrank-output/earlyrank.mjs --patch
node ../rank_context-output/challenge.mjs
git apply --index ../earlyrank-output/earlyrank.patch
git diff --cached --check
git write-tree
```

| Local evidence | Before | Proposed |
| --- | ---: | ---: |
| Builder assertions missed out of 246 | 26 | 0 |
| Independent rank misses in 100 cases | 32 | 0 |
| Independent offer or transition misses in the same 100 cases | 26 | 0 |
| Online controls passed | 8 | 8 |

The [independent reader](rank_context-output/challenge.md) caught both deliberate faults. Counting ties ahead and forgetting better pending places each reintroduced 16 ranking and 13 offer or transition errors. **A backward clock remains a limit.** At equal food the earlier player write normally wins the date tie. If the later rival is saved with an earlier timestamp, both versions can still predict third and finish fourth. No storage change is proposed.

## Evidence boundaries

| Applied to | Resulting tree | Checks |
| --- | --- | --- |
| Pinned main | `b2b6adab0dba6702845ad772fc780632302cceb7` | Probes, syntax, patch reversal, records, markup, part boundaries and structure |
| [Wider controller and display proposal](../2026-12-29-gesture-controls/HANDOVER.md) at `3f776646581740cc30589ddcaf65b9b4440a452c` | `8f170e733a0911770a45dc46cd1e5c441c7f3cc5` | Text and index only |
| [Earlier round assembly](../2026-12-29-round-results/HANDOVER.md) at `4fc059f55ae2f694a4082ab322baf60df8a4a221` | `88f6f3ab81f3ec0781f697bf42b8f1b2c48aec19` | Text and index only. Earlier failed structure check remains open. |

The two index comparisons each changed one path. The original and proposed declarations match the standalone pair exactly. On main the structural check read 2,189 functions and 328 imports, with 18 unresolved. Keep the baseline unchanged.

These fixtures use synthetic rows and stand-ins. The tests show the name row’s visibility flag and draft value. They do not establish actual focus, blur, naming or persistence. Before delivery require a lasting project regression, applicable checks and reviews, browser evidence when permitted and a player-facing news entry. No PR, issue change, merge or publication of the game here.

## Recovery

Parent `def8eed02bfddb7e34e18f6cab09367822fc48ee`, tree `e05c9cd461c0a721ba9a6de97d72160865632db8`. Verify its [manifest](../2026-12-29-gesture-controls/SHA256SUMS) against SHA-256 `280011f2c79f36bd84ce5309633af78b495481a3e17f68ba2afa1e445b73acba`. Check all 3,179 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
