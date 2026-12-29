# Banner placement through step 16

The three entry points converge on tree `be6fbc95ab053e0eecc34080ae73540c7a83a5b3`. Against the corresponding archived tree at each step, the sole difference is `game/toasts.js`. Each direct placement result matched the expected toast blob in the placement record. Only source checks were performed. No saved program, test, or workload ran. Existing holds stand.

## Direct reconstruction

Use a clean, isolated copy of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The 27 December recovery source at `cbf51b18c4ef237f22c39194afbc9c17731d38c7` has SHA256SUMS digest `5f329a9d47bd54213c000453589a943fd66eabc4e0508a14759c100df71e7f27`. I verified the listed files and all input and output trees for sequence rows 00–16. Follow that README and sequence/trees.tsv to the chosen input. For every delta, verify a clean working tree against the index and check the input with `git write-tree`. Use `git apply --check`, then plain `git apply`, `git add --all` and `git write-tree` in the isolated copy. Stop on any mismatch. No three-way merge. Use just one matching placement patch.

| Through | Archive input | Placement patch | Output tree |
| --- | --- | --- | --- |
| 11 | `47f77bc68f9d35a67f2b97d316ee3dc09a1a1fbd` | `11-slot.patch` | `db2f9048ee3275b0bffa22c86fac050f5b576e70` |
| 12 | `8b970c8c8972b6d28d304b821da3f2986311c1ba` | `12-slot.patch` | `2eef000051d7df6acb7efada01c9cf8971da0898` |
| 16 | `a318e76107704b225a68ba1fa8c84c31e0bc0165` | `16-slot.patch` | `be6fbc95ab053e0eecc34080ae73540c7a83a5b3` |

The simplest route is the direct patch after 16. To recover that archived input from the result, check and apply the matching placement patch in reverse, stage and verify its input ID. Reverse application checks at 16 passed for both the direct patch and the last carry-forward patch.

## Carrying placement forward instead

The unadjusted 12 patch failed at game/toasts.js line 13 after 11-slot. The unadjusted 16 patch failed at line 135 after 12-slot, also after 13–15. These two additional patches retain the exact ordered added and removed toast lines from the original transitions (53 at 12, one at 16). I generated them from the two pairs of direct results and independently checked the changed lines and the complete reconstructed outputs. At 12 the header width reset now sits inside the header fitter. At 16 elapsed fade time is credited before assigning the new slot and clearing the fade flag.

| Starting with the 11-slot result, apply in order | Expected whole tree |
| --- | --- |
| `git apply --exclude=game/toasts.js sequence/12-other-heads.patch` after checking with the same exclusion | `6aeefb89586c23e3e78cc956421e77518a775d29` |
| `12-after-slot.patch` here | `2eef000051d7df6acb7efada01c9cf8971da0898` |
| Unchanged `sequence/13-guest-test.patch` | `38fb54163138912cf6651ec88caebcfd1b76a204` |
| Unchanged `sequence/14-guest-cases.patch` | `20db8b8b2d960b2161e2ff06da86c349aa417f55` |
| Unchanged `sequence/15-fade-test.patch` | `b9769a7da2c745cdbffccccbfeb33f9a55345123` |
| `16-after-slot.patch` here, replacing the toast-only archived step 16 | `be6fbc95ab053e0eecc34080ae73540c7a83a5b3` |

A direct 12-slot result joins at row three. Resolve the sequence paths against the verified archive directory. No additional test, storage, threshold or gate edits. All three direct differences passed `git diff --check`.

## Hunger follow-up

The earlier main hunger patch failed at game/lessons.js line 28 on all three placement trees. Step 02 extracted warnings. From step 05 through 16 the lesson source is blob `10f8dd2ebefe6290c2fdddf98300df93f5c48b32`. Lines 20, 31, 52 and 69 pass the per-board round to `warning(round, me)` at 103. The trigger, cue, queued predicate and reset are at 111–118. Keep episode identity with the round instead of writing flags on the engine board. After an intervening meal, a previous general warning must stay obsolete even when a later warning has the same wording and length. The predicate is consulted on display at line 31 and in the queue at line 276 of the resulting step 16 toast source. No hunger change is included in these targets.
