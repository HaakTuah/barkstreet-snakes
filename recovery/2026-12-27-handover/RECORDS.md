# Which record survived?

These are isolated checks of selected controller statements from the proposed project. Each uses supplied state and inert effects. See [the stream digests](results.tsv) for exit statuses and [the earlier ownership work](../2026-12-27-isolation/AWARD.md) for the separate reward and card choices.

## Death, score and a later lesson

One supplied registration has a parent object, an existing reward and a lazily created lesson history. The latter two are distinct children. A rival's previous colony disappeared and a hole occupied its old cell. The local player died with two survivors, giving third place and a score of six against a previous best of five.

At the score writer, the parent already held the result. There was one pending loss and the first-death sound had been requested. The reward still had its initial row ID. After the writer returned, the pending card held the original reward with the returned ID and new-best flag. A separate quiet announcement consumed the same queue once and marked the loss as claimed.

The incorrect writer double put a shallow copy of the parent in the registry. Every observed scalar, both children, the result and the order of all six recorded effects agreed. Only the parent identity check failed. This deliberate control reported 1. The ordinary input reported 0. The first draft of the input verification used a wrong directory for prior seals. All six prior seals and the original staged files were checked at their proper roots before either launch.

## Reset before the pending card is shown

The [earlier clearing check](../2026-12-27-isolation/FIXTURES.md) supplied the link between the card and its award. Here the selected registration, writer and interim card constructor created that link. This separate comparison used the book-options reset. The smaller book lookup alone has no nested clear. The [14 source intervals](pending.tsv) identify the selected statements. Use the grouped book, core, cards and input files in the earlier five-file recipe, with [the reward writer](../2026-12-27-isolation/award/round.patch) on s18.

The card was still waiting for its first presentation. Cancelling kept the uncelebrated reward and produced no redraw. On confirmation both inputs gave a current best of zero, a false mapped flag and a hidden badge. Both score renders passed the synthetic row ID. Only then did the supplied due signal consume the card, once.

- With the original reward, the saved flag cleared. There was no badge or celebration request.
- In the negative control the reset double replaced the parent **and** copied the reward. The pending card still held the previous best flag. Its first presentation requested a celebration and added a zero-best badge to the announcement. The control returned 1. This is a different intervention from copying the parent alone.

The presenter exercised only the reward, rank and announcement decisions. No real menu access, time window, persisted score, visible badge or actual reset defect was demonstrated. A preliminary order-sensitive comparison of the excerpt lists stopped. Comparing all 14 unique rows by content confirmed the same selections. The reset registration is placed after the fixture defines its receiver.

## Two late arrivals

The selected 35 lines of game/friends.js at 175–209 agree across the two projections and the earlier host fixture. Earlier independent cases covered a true countdown flag and both running flags. One new dispatcher retained its participant list and two board keys through a supplied change from running to countdown.

The first accepted arrival received the running board's saved two-member roster, true chosen flag and a Go request. On the second board a fourth participant received its new three-member roster and false flag, without Go. With a deliberately stale second lookup, the board argument remained correct but the human array, rivals line, round ID and chosen flag all came from the first parent. Only that exact mismatch counted as detection. The ordinary lookup matched all five arguments. No encoding, live transition, storage, room or network was used.

## An absent memory field

**A previously tracked actor returned without its memory field in the supplied input.** The selected landLost detector raised the expected TypeError at the unconditional home read, line 15. It retained the old snapshot. An unseen actor without the field was skipped. A tracked actor with an empty object got a fresh empty snapshot. Even a previously empty colony list can create a history entry.

For an old flag and a hole at that cell, omitting the actor preserved its old snapshot and reported no loss. A present actor with an explicit empty colony list reported one lost colony. Equating missing data with a clear can therefore alter the meaning.

The [source intervals](land.tsv) match on lines 12–21 of game/banners.js in main and at step 18. The main map was stored on the board. Step 01 moved it to the registered parent and passed it to the detector. The optional nested change moves it to the lesson child. The observed failure used the step-18 detector and a supplied map. It caught only the specified failure, checked the location, verified the benign controls and deliberately reported status 1. The comparison does not show that ordinary production can omit memory, or that this detector would be the first failing caller. No fallback is selected.
