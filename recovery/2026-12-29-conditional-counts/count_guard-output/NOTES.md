# Conditional counts for invented records

A standalone replacement for the proposed six lines. The saved proposal and independent
probe were read as text after all six manifest entries verified. Neither ran. No game,
external inputs, measurements, dependency installs or integration. All holds remain.

## Proposed input contract

Call `require('./report.cjs')(name, feature, rows)` with a finite trusted iterable of
small, ordinary in-memory records with own data fields. Use printable, trimmed,
nonempty string labels. No file reader, external input handling or policy generation.
A failed check throws before any lines return.

- Each row names the same `name` and `feature`. Each observed `match` has one each of
  `fits`, `always`, `never` in `arm`, at the same `seat`. Match and game labels are
  strings. Each `game` is unique across the call.
- This format requires four active entrants, seats 0 through 3, and a distinct
  `round` object per game. Its `per` record has exactly four enumerable string keys
  including the named entrant. Each entry has `rounds = 1` and binary `wins`.
  The round's `total` has `rounds = 1`, `stalled = 0` and binary `draws`.
  The four win flags and draw flag must sum to one.
- Counts are nonnegative safe integers with `worked <= uses <= chances`.
  The proposed convention counts *all* individually actionable opportunities,
  including missed ones, with at most one use per chance and one success per use.
  Only under that convention do we require zero uses for never and one per chance
  for always. A broader opportunity definition would need a different contract.
  No count is inferred from a label. An unsafe pooled chance total fails.

## Reconciliation

Of seven earlier acceptances, two winners, a win alongside a draw, and no win
without a draw contradict a complete outcome. The other four refusals depend on
the proposed contract. Seat 10 is outside four seats. A never use or a missed
always chance conflicts with the count convention. Sharing one round reference
breaks the separate object requirement. That last check only detects aliasing.

The tests deliberately accept a whole omitted triplet and a cloned result under
another label. No independent list of expected matches or source evidence is
supplied. Completeness beyond observed matches, distinct identities, actual seats,
comparable conditions, whether opportunities and successes were recorded correctly,
and policy compliance remain unresolved. No inference about strategy follows.

The earlier probe's four invented matches cross-check by hand. Fits has 6/11 uses
per chance, 3/6 successes per use, 6/4 uses and 2/4 wins per round. Against never,
the four paired cells 1, 2, 1, 0 total four and recover two and three wins. These
are arithmetic checks of the text only.

## Local checks

Run from this folder on Node v24.22.3.

```sh
node --version
node --permission --allow-fs-read=. checks.cjs
```

The fresh six-triplet example gives these pooled counts. Zero denominators print
`n/a`. Draws and rounds without chances stay in the round denominator.

| Arm | Uses/chances | Worked/uses | Uses/rounds | Wins/rounds | Draws |
| --- | --- | --- | --- | --- | --- |
| fits | 9/15 | 4/9 | 9/6 | 3/6 | 1 |
| always | 7/7 | 3/7 | 7/6 | 2/6 | 1 |
| never | 0/9 | n/a | 0/6 | 4/6 | 1 |

Fits only, other only, both and neither give 2, 1, 1, 2 against always and
1, 2, 2, 1 against never. Each sums to six and reproduces both win totals.
A temporary swap of the two single-win increments in `paired` failed both lines
(exit 1). Restoring the original, with the same file digest, passed.

The duplicate-arm control initially hit the always count rule first. Duplicating
fits instead isolated the intended rejection. Final totals were 55 passed,
0 failed and 0 skipped. Four report checks cover original, reverse iterator and
arm-grouped order plus a zero-chance example. The 49 refusals include 18 missing
fields, the seven cases above, bad joins, merged or stalled rounds, malformed
entrant and event counts, and pooled overflow. Two controls document the limits.
