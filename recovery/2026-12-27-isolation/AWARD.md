# What survives a change of board

The primary comparison starts from the adjusted draft `f4f525102196ac99ebc64e1ecf3f7a56341b2896`. That is the last **tree** from the earlier sequence. Main is unchanged.

The smallest pair groups `entryId`, `newBest`, `celebrated` and `carveOffered` in a fresh reward object for each board. The record above it keeps `result`, `chosen` and `roundId`. Death and final cards can refer to the same award for the current board. The guest focus preference belongs on the card. It is independent of the result extraction and the award fields.

## Reconstruct the right input

Read [the ordered sequence](../2026-12-27/sequence/trees.tsv) and [the follow-up register](../2026-12-27-followup/inputs.tsv). Each row of [the award comparison](award-inputs.tsv) describes one file. Use the last sequence tree for `sequence-18`. For every other source take just its prerequisite chain in the follow-up register. Check the exact file digest on each side of the change.

- Use `round` and `book` together for the smallest comparison. Taking one file alone leaves the Hall and score writer using different shapes.
- Choose one round input. The plain one, guest preference alone, result extraction alone and both together are alternatives. Match the expected-result test to the preference. The two saved paths through `end-last` and `focus-last` reach the same input. Keep the guest preference separate in the assertions.
- Use `book-options` on the full Hall option. Its clear action must reset the nested flag too. An older clear operation that writes the flat flag can leave the waiting card's badge set. The staged path through `book-clear`, `book-hidden` and `book-default` reaches the same input as `book-whole`.
- Keep the illustrated card fixtures separate from the result checks. The card fixtures take a supplied association between a board and a record. The three-card and four-card tests have different preceding inputs.

The labelled card result below used `labels-check` with `book-options` and the full input chain, as shown in [the five-file recipe](FIXTURES.md). The minimal `book` change reads the Hall entry without changing the clear operation. Use an option that clears the nested flag when testing that behavior.

Three additional rows use the grouped clear, hidden and smaller check inputs. For these rows the same saved patch applies with the offsets shown. The known hidden secondary opener after Go is a separate concern.

## Placement in the earlier sequence

The [placement table](placement.tsv) uses the unchanged pair from the first two rows. The earliest matching state is 06-chosen. Prefer **after 08-effects** for review so the existing #783 sequence stays together. Neither main nor steps 00–05 have all the required round context. At 06–11 the book hunk matches 13 lines earlier than its header. From 12 the offset is zero. The four round hunks have zero offset throughout 06–18.

Both the early insertion and the placement after 08 reached the same full trees as inserting the pair directly at each later step. With both files, step 08 yields `3248ea70a563752e7f94947bbd3844a60182ddb6`, step 12 yields `af8068590852906378380df0ee17861b869ad97e`, and step 18 yields `76d4032244a22e1f22804341f4754db71d70cb14`. Every eligible direct insertion reversed to its own input. The round-only identifiers are checkpoints. The two files need to change together. This is evidence about composition, with no game execution.

## Isolated observations on 27 December

| Check | Result | Limit |
| --- | --- | --- |
| Result and effect order | The four round variants each met the same 12 cases and 121 ordered effects. The identity control rejected a parent in place of its reward. | Supplied results and effects. |
| Score writes and Hall arguments | The first local 4 updated Best without the badge. A later 7 set it even with a peer's 9 first. A second completion made no extra write. The Hall branch received the two expected row references in order. | Compared the ordinary pair and grouped pair with inert writers and a supplied Hall call. No rendering or persistence. |
| Card reset | The grouped labelled card check kept the flag on cancellation and cleared it on confirmation. The waiting result then showed no badge and announced the title alone. | Tested the five-file card combination. Hall rendering was bypassed. |
| Guest replacement | With guest preference alone or with extraction, each version made two replacements, four final cards and three credits. A new board with the same supplied ID received a fresh record. The unmatched watcher had no reward. The seated replacement used only its own. | Synthetic successful openings. No room, server continuity, live focus, storage or gameplay. |

The original record, result, reward and actions stayed unchanged during the supplied guest replacements. That is evidence for a boundary between two boards. It does not determine whether a name already being edited should survive a later card change. Preserve that question for the existing review.
