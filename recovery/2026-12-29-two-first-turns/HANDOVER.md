# Barkstreet Snakes · 29 December 2026 · Finding the saving apple

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Start here for the first meal

Both proposals keep the learner's own bubble off their pressed turn. There is **a new failure with a second speaker** below. These remain local examples. The smaller proposal has the two hunger and last-life lines only. The larger proposal adds personal advice on other moves. Use a fresh source checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` for each.

### Small correction, ten files in all

1. Follow the [first voice guide](../2026-12-29-voice-guide/HANDOVER.md) to apply the [original nine-file trial](../2026-12-29-saving-turn/teach_bite-output/first.patch). Expect `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed`.
2. Add [the separate correction](teach_smallturn-output/fix.patch). Expect `bc1ed657c3b8d2095fcfcd025ef836596b288954`. This proposal includes one passive observation after a guest direction is sent. It changes no move or message.
3. Run [three turns](teach_smallturn-output/check.mjs.txt) with the [turn fixture](../2026-12-29-at-the-apple/teach_clearturn-output/check.mjs.txt) restored beside its folder. At (13,12) press Down, Right, Up. After two turns, Up remains. The apple at (14,11) stays visible and feeds the snake as hunger falls due. Also replace the third turn with Up, and check both seats on both controls. See [the report](teach_smallturn-output/report.md).

All twelve first checks passed again on the original tree. The new check, the turn fixture and [the other seat](../2026-12-29-turns-in-flight/teach_nextsquare-output/check.mjs.txt) --fixed failed there and passed on the correction. Ten original checks passed unchanged on the correction. Two stop with unexpected end of input. [One](../2026-12-29-first-dash/teach_one-output/check.mjs.txt) and [skip](../2026-12-29-food-again/teach_skip-output/check.mjs.txt) load a fixed range ending on line 221, now short of the end of Lessons. Keep these setup failures until the same outcomes are checked. Shape passed, 2,215 functions and 328 imports.

### Play it from Go

[Four paths](teach_openmeal-output/check.mjs.txt) · [turn list](teach_openmeal-output/challenge.md). Fresh seed 7 with four human seats, Chatter on and no edit to board or clock. No crashes or powers. Both controls passed on each of the two small trees.

On 87 Green takes a mushroom, drops to three and hears “At 3, I need food now.” The alarm sounds once. Turn Right before 93, then Up before 97. The apple at (15,16) feeds Green. Growth comes on 98. Skip just Up and Green starves on 102.

Right one move earlier reaches the same apple on 95 with a full mouth. The apple stays there. Green spits on 96 and continuing straight loses on 102. Returning by Down 97, Left 99, Up 100 eats on 101 and grows on 102. The urgent words alone do not explain the skipped bite. The bubble can cover the apple four squares away on 91. It is clear next to Green on 96. Check these before carrying the lesson further.

## Combined trial, twelve files

[Whole](teach_clearturn2-output/whole.patch) on pinned main, or [increment](teach_clearturn2-output/fix.patch) on the [combined controls](../2026-12-29-at-the-apple/teach_pressjoin2-output/whole.patch) at `545ad40c0f2aa2996f1432ec2c2709c4d0996996`. Both give `e81e548f1e74a1d210707ebca395fc45863a20e7`.

[Eight cases](teach_clearturn2-output/check.mjs.txt) · [account](teach_clearturn2-output/report.md). Jump from (10,5) onto the leaf at (10,9). A turn Right there used to leave the count bubble over the turn, even when the control correctly withdrew. Both paths now keep the three squares right and the three down clear. Use E or a fresh right swipe at (13,9) to take the apple at (15,9), reach (16,9) and keep one charge. Coasting leaves the apple and both charges.

The new check failed on the parent. Here 43 focused checks passed including both restored air checks and all five previous corrections for the bridge, guest controls and apple placement. Shape passed with 2,346 functions and 328 imports. The five offline suites passed, Chatter 7,090, rules 690, records 49, service worker 79. Guest state agreed on 5,360 ticks and 101,837 checks. The earlier [receiver-only case](../2026-12-29-the-first-round/teach_friend-output/challenge.md) --fixed still fails. Without local presses or turn evidence a board alone cannot know the next turn. The new four-path opening script for the small trial also stops here because its fixture lacks Records. Do not count this as covering the opening on the combined tree.

## A second voice

[Review](teach_busyturn-output/challenge.md) · [reproduction](teach_busyturn-output/check.mjs.txt). On both bc1ed657 and e81e548f plain reproduced and --fixed failed. Replayed rival speech on a second human track, without simulating a rival's decisions. Fixed human moves, real handlers, in-memory copies, synthetic boxes and inert recipients throughout.

On tick 112 turn Right from (10,8) to eat at (12,8). The personal line leaves the path clear. With the other head at (18,8) a rival bubble can take the entire apple tile and the next one. A new reply and one already up both do this. Distant speech and silence leave it clear. The learner still survives. This establishes a gap in combined visibility. The narrower requirement that a rival make room for the personal line itself passes. Keep that distinction. No finding on actual frequency, reading time, physical fit or delivery.

### Restore

Apply the stored patches directly with `git apply --index`, checking `git write-tree` at each stage. Keep scripts in sibling evidence folders outside the checkout and drop only the final .txt. Run them from the named checkout with Node 24.22.3. The previous combined jump, combined dash, separate turn and two-increment routes replayed from Git alone with five, fourteen, five and four checks respectively, including failure observations.

For original SHA-256 comparison only, restore one ASCII space on each listed empty context row.

- Small increment 6,27,85 — `635662b4a9154877b9c3c7c1691deee7a294a2add1b54a3481e3c54ab4d211f5`
- Combined increment 6,28 — `e912e811e20f8520a0a4b7ad057fd5e8f1d15374fb82050b32c35201f611f3f9`
- Combined whole 8,16,37,57,62,85,369,417,428,430,469,520,542,563,565,581,608,645,712,1108 — `fe9a0cfa8c0872fe31609b021b9d22591440a76f6372bb3272d72b41d133b14e`
