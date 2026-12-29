# #829 independent count check

I compared `tools/conditional-report.js` with simulator source at
`626653aed2edf3842c4e19ae5f5fdf1189582b7c`. I ran invented observations before
reading `tools/conditional-report.test.js` and the proposal README. Reproduce with
`node probe.cjs ./path/to/conditional-report.js`. Only the reporting helper runs.
This is a focused check of a proposal. It gives no clearance or measurement.

**Arithmetic.** No blocking counterexample within the stated trusted-input contract.
In lines 20–33, each match holds at most one of each allowed arm. With unique games,
three times as many games as matches guarantees completeness among observed matches.
Lines 35–45 pool counts before division. Four triplets gave 6/11 uses per opportunity,
3/6 successful uses, 6/4 uses per round and 2/4 wins for fits. A draw carries no win
and stays in the denominator. The fits versus never cells were 1, 2, 1, 0 in display order.
The paired cells sum to four and reproduce both win totals. Missing required fields,
a duplicate game, omitted or repeated arms, conflicting seats, impossible focal outcomes,
stalls and an unsafe pooled count were rejected. A zero-use arm has undefined success rate.

**Nonblocking test gap.** The existing expected paired rows in
`tools/conditional-report.test.js` lines 16–23 have equal discordant cells in both
comparisons. Reversing “fits only” and the other arm's count could pass. The asymmetric
example in `probe.cjs` distinguishes the labels.
Job: unforeseen

**Limits on use.** Lines 9–15 check a focal result and supplied counts only.
The probe shows acceptance of a draw with a different winner, two winners, no winner
without a draw, the same result relabelled, seat 10 in a four-seat game and use under
“never”. Strategy labels do not establish policy compliance. A caller must verify actual
identity, seat, comparable conditions, expected match set, policy and event definitions.
For complete results check one win across all rivals or a draw, as in
`tools/sim/02-round.js` lines 188–191. The current simulator keeps single-round results
under `result` and emits merged JSON in `tools/sim/05-main.js` lines 77–81.
The proposal documents these trust limits in substance. Those examples block treating
the helper alone as evidence for the three strategies. No claim of superiority, chance
threshold, counterplay or per-use effect follows from this check.
