# Card comparison for #843 and the staged #916 split

Prefer the staged split if the card element remains stable throughout a call. Keep the separate main-only patch as an alternative. Applying both would duplicate the reward separation.

## Evidence

Node 24.22.3 ran only the two reviewed, digest-pinned card blocks. The local checkout and assembly both had the pinned main HEAD. The assembly index matched the specified tree for `game/cards.js` alone. The comparison used no working-tree source.

| Stable panel, single player | Main | Staged |
| --- | ---: | ---: |
| Calls including one nested invocation | 16 | 16 |
| Recorded events | 1,963 | 1,828 |
| Overlay binding reads | 77 | 32 |
| Selector method reads | 61 | 16 |
| Queries for .card | 61 | 16 |
| Active element reads | 32 | 32 |
| Focus calls with scroll prevention | 13 | 13 |

Main queried the panel four times for each of the 13 calls that set focus and three times for each of the three calls while editing. The split queried it once per invocation. The comparison verifies each lookup, method read and selector call as an adjacent triple returning the same panel. Removing only the 45 repeat triples from main leaves all 1,828 staged events in exactly the same order. All 16 snapshots matched without exclusions.

The fresh sequence covers first display, primary and secondary actions, a quiet countdown, forced dialog focus, a draft across titles, loss of rank eligibility, no reward, no entry ID, a saved name, a personal best, redraw, suppression and a reset. An active editor losing eligibility kept its draft and naming target while the row became hidden. The mock kept the editor active and neither implementation requested focus. When celebration synchronously displayed a second card with the same reward, both marked it celebrated before the callback, played one effect sequence and retained the nested title as the offer and the nested card as the shown card. The outer call then hid the prompt and focused its primary button.

## Dissent and limits

A separate synthetic boundary case replaces the panel in the speech callback. Main focuses the replacement. The staged split focuses the original panel. The check requires this difference and excludes the case from the stable-panel totals. It demonstrates the consequence of a changing selector result. It supplies no evidence that the shipped callback replaces the panel. If replacement is allowed during presentation, keep the fresh query before focus and reassess earlier cached uses.

The split changes a hoisted function declaration to a global `var` assigned a named function in a block. Its four helpers are block-local constants. No extra global property appeared after initialization. The check does not establish equivalence during script initialization. By inspection the main function spans 68 lines. The staged function spans 23, with 10 lines for words, 15 for controls, 23 for rewards and 10 for rank. These are source spans, not a gate result.

The VM uses fake page elements, focus, player, record access, rank and callbacks. It compares tracked card, reward, rank, DOM and controller reads and writes, action identity, effect order and snapshots. Real focus loss when a field is hidden, keyboard event delivery, screen-reader behavior, computed ranks, layout and full script loading remain outside this proof. No project suite or gate ran. No checkout was edited.

## Reproduce

Use Bash and Node 24 from the disposable main checkout, with the staged assembly and this evidence directory beside it. The checks read the pinned commit through descriptor 3 and the staged card file through standard input.

```bash
set -euo pipefail
base=626653aed2edf3842c4e19ae5f5fdf1189582b7c
tree=4fc059f55ae2f694a4082ab322baf60df8a4a221
test "$(git rev-parse HEAD)" = "$base"
test "$(git -C ../card-assembly rev-parse HEAD)" = "$base"
git -C ../card-assembly diff --cached --quiet "$tree" -- game/cards.js
git -C ../card-assembly show :game/cards.js | node ../card_bridge-output/check.mjs 3< <(git show "$base:game/cards.js")
```

A changed card block requires fresh review. The selectors match exactly one column-zero declaration on main and one column-zero variable plus its helper block in the assembly. Neither extraction includes the rank calculator or announcement formatter.
