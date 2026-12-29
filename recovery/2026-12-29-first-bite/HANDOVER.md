# Barkstreet Snakes · 29 December 2026 · Eat on the last move

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Food can still save this snake

In the independent two-human board, move east to (9,10) and turn north into the apple at (9,9) on the exact starvation step at 12,017.025 ms. The player eats and survives. Going straight to (10,10) instead kills the player. In the separate onset example there are 8,880.75 ms before starvation. A warning carried through a shrink to three leaves about 1,383 ms plus the last meal opportunity. This makes the timing and the unobstructed turn important.

The first voice attempt moves the minimum-length warning to a bubble by the local head, even with rival chatter off. “At 3, I need food now.” asks for 3,900 ms. The caller supplies a continuing condition, priority and a receipt that only fires when it can be placed. No new storage key. The accessibility evidence is a synthetic log row and status text, with the hidden class in style/base.css. There is no real speech, audio, screen or user evidence here.

## Two versions and counterexamples

I applied, reversed in check mode and exercised both versions separately with Node 24.22.3. Both include teach_say, one controller and the optional teach_hunger news proposal. Date and release wording require review if ever shipped. Each passes the unchanged structure gate, 2,198 and 2,199 functions respectively, 328 imports, 18 unresolved and 3,079 old entries. Keep the baseline. Neither version is ready.

- First tree `20ab8aaf25e8471f033732d02dd25dc99202591c` uses teach_hunger. The separate recorders passed but teach_action failed the two decisive cases. An apple in snow at tick 430 leaves the announcement on 431, still at three with growth pending and a warning fraction near 0.750. The earlier offer cancels, then the controller wrongly offers another. Immediately following a wrap alert, it also sounds a hunger alarm with the meal.
- Replacement tree `75d00aece8b4bc542df5ac03e314728425b72f01` uses teach_hunger2. The new check and the exact same action check both pass. A completed meal or pending growth suppresses the new line. No food alarm on the second case. The ordinary banner now expires after eating. Guest fields remain unverified.
- I repeated teach_join and teach_owner on both trees. The latter is an independent local-seat review. Its name does not mean owner approval. Seven ownership cases passed. Both scripts report problems even when their commands return zero. With the first delivery implementation, 900 ms of later obstruction is lost from reading time. Pausing after first display clears the message. Two separate hunger intervals sound twice but speak once. The separate warning about a crash at three can be missed after a shrink, or an older banner can remain eligible alongside the new line. At a 480 px synthetic board a banner flip to (150,12,180,34) overlaps the chosen (189,23,122,26) bubble until another layout. Fresh work is addressing these and checking whether the rescuing food can be seen. Preserve the original failures.

## Repeat in isolation

Strip only the final .txt suffix from script copies. Keep the folders as siblings of a disposable pinned-main checkout. Run the scripts from that checkout with the matching proposals applied. Keep the original spelling of the row keys. Do not mix the controllers. For the original fix.patch bytes, put one space on each listed empty context line, counted from 1. The saved copies omit these markers.

| Folder | Lines | Original SHA-256 |
| --- | --- | --- |
| teach_say-output | 8, 16, 46, 51, 74, 226 | `848268444fdb200e52565d414d0ae72832b53778c1da1501bba261d27e70f6ff` |
| teach_hunger-output | 8 | `87ab68aa81592efe5c6d0d0fd988e22dbc99d0d617bacb958810b8917d9d3ec8` |
| teach_hunger2-output | 7 | `227914982ade2f682e239f895864ed7be816ffeeb29ec9ec5d423e2f3661f332` |

Eight blank lines in the local-seat report lost only their trailing spaces. Other saved files preserve the supplied bytes. The action check uses the existing rule setup, fixed human moves and inert announcement and sound recorders. No live match, study, earlier screen check or parked work was opened.
