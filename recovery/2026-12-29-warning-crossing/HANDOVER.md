# Barkstreet Snakes · 29 December 2026 · The dash warning at the boundary

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## What a first dash warning can lose in one move

**Two blockers remain in this first combined proposal.** Use [fix.patch](teach_mealwrap-output/fix.patch) only after the [corrected two lines](../2026-12-29-saving-turn/teach_bite-output/first.patch) on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The first tree is `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed` and the combined tree is `e4289fe71f886ac4a1f9ab1f456b794506465cbf`. No ordinary hunger voice or separate shield changes. For original patch bytes restore a space on blank context rows 8, 32, 48, 173 and 178. Original SHA-256 `ee3254c036f12a9d1d28b31d7e4b47b0a857dd12b3c4f152df78ea04392ebeb0`.

I reran [the independent challenge](teach_dualread-output/challenge.md). A successful exit on the reproducer confirms the failures.

- Start at (18,9) heading right, beetle then leaf, with a hole at (23,9). At (20,9) show the first dash warning with 2,017.67 ms remaining on wrap. At (21,9) only 1,881 ms remain. The edge line replaces the caution after 136.67 ms of its 4,200 ms hold. The hole can kill during wrap. Turn up instead and reach the deadline. Only the count follows. An unseen warning gets both facts at the transition and the full caution afterward. Placing a line for one tick can leave the player worse informed.
- A first fatal swipe repeats its control on the next round's leaf. Using the dedicated key does not. Both pickup orders agree. The early death path loses the event that would remember the swipe.
- From (23,9) a wrapped dash dies on holes at x = 0, 1 or 2 in that row. Only the first cell is excluded from placement. This establishes an omission in the exclusions. It does not establish that the bubble covered those cells.

## What did pass

The earlier controlled failures for the delayed cue and already spoken food warning are resolved here. The new script expects both warnings when neither has been shown. I checked the new script fails on the earlier two lines alone and passes with this increment. The newer edge and saving meal checks also pass. The two earlier charge fixtures still assume a wrap banner and lack a state binding. The builder records incomplete runs. Do not count them as passes.

Checks 1, 5, 8 and 9 in the [voice guide](../2026-12-29-voice-guide/HANDOVER.md) passed. Check 7 stops at line 93 expecting two rejected crash reminders while the urgent line is held. The caller now avoids those attempts. The independent lifecycle check confirmed the urgent line still gets one receipt and resumes with 3,780 ms left after 120 ms visible and a 20 s pause. The next slot goes to the returning edges or the reminder. Preserve the assertion difference.

The unchanged structure check passes with 2,238 functions and 328 imports after splitting the earlier over-limit function. The five offline suites and enclosing command passed on this exact tree with Node 24.22.3. The logs confirm 7,090 chatter and 690 rule checks, 101,837 simulated online checks across 5,360 matching ticks, 49 records and 79 sw entries. The independent counterexamples above still rule out using this version. No live delivery, reaction, fit or actual input-device evidence.
