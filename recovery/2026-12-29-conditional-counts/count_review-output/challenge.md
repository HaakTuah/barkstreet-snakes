# Independent arithmetic review for #829

Stance: adversarial.

No blocking error found within the proposed trusted synthetic contract. One coverage gap.
Base reference `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. I read the public issue and
comment, the applicable project and core review, privacy, testing and code guidance,
`match.cjs`, `report.cjs`, `checks.cjs` and `NOTES.md`. Both context files
`CHECK.md` and `PROPOSAL.md` passed their saved SHA256SUMS. This is a local static
review. No program under review or test ran here. All holds remain.

## One nonblocking gap

In `checks.cjs` lines 26–36, swapping the displayed counts of fits only and neither
would preserve both expected rows. Swapping other only and both would also pass.
The vectors are (2,1,1,2) and (1,2,2,1). All three draw totals equal one too.
The existing reversal of the two single-win counts is detectable. The implementation
in `report.cjs` lines 25–35 assigns all four cells correctly.
Job: unforeseen

The independent `challenge.cjs` distinguishes all four labels and all draw counts.
Across six invented triples, fits wins positions 1–4, always wins position 1, and
never wins all but position 4. In order of fits only, other only, both and neither,
the cells are (3,0,1,2) and (1,2,3,0). Each sums to six and recovers both margins.
Neither includes draws when the other side also fails to win.

| Arm | Uses/chances | Worked/uses | Uses/rounds | Wins/rounds | Draws |
| --- | --- | --- | --- | --- | --- |
| fits | 4/9 | 2/4 | 4/6 | 4/6 | 2 |
| always | 3/3 | 1/3 | 3/6 | 1/6 | 1 |
| never | 0/5 | n/a | 0/6 | 5/6 | 0 |

In `report.cjs` lines 4–22 each opportunity and each use has equal weight within
its own ratio. Each triplet contributes one round to each arm, even with no
opportunities. The pooled fits rate 4/9 differs from the mean of the four defined
round rates (1/4 + 1 + 1 + 0)/4 = 9/16. Success per use weights the uses the
policy selected. Neither rate identifies a causal effect. Nonnegative ordered counts
bound the event sums by chances. The probe also expects the last arm to accept
9,007,199,254,740,991 chances and reject one more across two rows.

## Which claims survive

- `match.cjs` lines 7–21 exclude two winners, a winner plus a draw, and no winner
  without a draw. This assumes exactly four active entries with binary wins. An
  expanded roster containing inactive entries needs a different representation.
- Lines 24–44 exclude seat 10, a never use, a missed always opportunity and reuse
  of the same round object. These choices narrow the earlier contract. Two
  mutually exclusive options at one decision can give two candidate opportunities
  but only one possible use. Count a single actionable decision for this convention.
  Independent games may share an immutable summary object. Requiring fresh objects
  rejects that encoding while an independently copied duplicate can still pass.
  The old check names six acceptances. The missed always case is an additional
  control here, with no original execution independently verified.
- Lines 32–51 require one of each arm per observed match. Each group holds at most
  three unique arms and every accepted row contributes one distinct game, so the
  total equality forces every group to have three. It cannot detect a fully
  missing group among others. Substituting a different fourth entrant in one arm
  also passes. Actual seat, common opponents, conditions, match inventory, distinct
  games, event semantics and faithful policies require independent evidence.
- Printable labels and ordinary own fields are caller assumptions. The trim
  check alone allows an internal line break. A trusted, small in-memory table is
  the supported boundary. No external reader, policy comparison, uncertainty
  threshold, counterplay check, rare-use analysis or census integration is proved.
  These lines alone cannot resolve #829.

## Reproduction for the lead

From the parent of the two output folders, use Node v24.22.3. The probe has three
assertions. All three were left unrun for the lead.

```sh
node --version
node --permission --allow-fs-read=count_guard-output --allow-fs-read=count_review-output count_review-output/challenge.cjs
```
