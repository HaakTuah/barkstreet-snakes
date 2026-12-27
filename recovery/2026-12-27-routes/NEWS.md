# Which announcement comes first?

The [measurements](results.tsv) use selected controller paths with supplied boards, a local recorder and no game progression. They count requests for notices or effects. Presentation is a separate question.

## Weather and a bolt together

A weather announcement and a strike were supplied together, followed by another strike on the same board. The current weather kind stayed the same and agreed with the weather event. Each of the [twelve rows](weather.tsv) had a fresh board and a watcher, no death or land loss, no other event and no prior competing hint. Each specified whether the lesson record's strike flag started absent, false or true. A strike gave a strong flash when reached. A weather event with a known label gave an ordinary flash. A notice ended the scan.

| Weather and order | What happened |
| --- | --- |
| Rain, weather first | Only the rain flash and notice. The later call flashed a bolt with no bolt notice. |
| Rain, strike first | A bolt flash preceded the rain flash and notice. The later call again only flashed. |
| Storm, weather first | Storm flash and notice, strike flag reset. The later bolt flashed and requested a notice. |
| Storm, strike first, flag absent or false | The strike took the turn with a flash and notice. The later bolt only flashed. |
| Storm, strike first, flag true | The first bolt only flashed. Storm then flashed and requested its notice. The later bolt flashed and requested its own notice. |

All twelve orders and subsequent flag values matched. Rain retained its original flag state. The selected handlers and event scan match the flat step-18 version. The nested proposal changes which record receives the updates. Nothing here determines whether an actual producer emits both events on the same tick or which arrives first. Treat the earlier separated weather reports as samples.

## A skipped sample cannot rearm a warning

A living player with four beads received an initial hunger warning. At 2,000 ms of wrap remaining the wrap warning took the turn before any hunger reading. The healthy input offered at that point never reached the sampler. The next low input stayed quiet. The later healthy reading at expiry rearmed hunger. Expiry left the wrap flag set until a longer supplied window cleared it.

The selected comparison required each wrong reset to fail before the intact result. Resetting hunger on the parent left only one hunger notice and failed check three. Resetting wrap there instead gave an extra hunger reading, only one wrap notice and failed check four. The intended record passed all seven checks with six hunger readings, two hunger notices and two wrap notices.

## A flag lost at the wrap threshold

A different comparison used seat and player selection, registration, the opening body, land detection and announcement with supplied board construction and valid input data. A first ordinary call at 2,100 ms remaining recorded an intact colony over a hole. At 2,000 ms the colony disappeared. There was no event, death or competing hint. The opening itself gave no lesson.

| Path | 2,000 ms | 1,900 ms | 1,800 ms | Original record afterward |
| --- | --- | --- | --- | --- |
| Continuing seat | Wrap | Flag | Quiet | Loss claimed and drained |
| Continuing watcher | Flag | Quiet | Quiet | Loss claimed and drained |
| Replacement seat | Wrap | Wrap | Quiet | One pending, unclaimed |
| Deliberately inherited lesson record | Wrap | Flag | Quiet | Loss claimed and drained |

The replacement after the second observation had the same supplied round ID and seat, with a new board and parent. Assigning just the old lesson child made the third observation fail the fresh-board expectation. That control consumed the old loss. With a fresh child the pending loss remained on the old record. The record identity matters even when the IDs match. A late arrival would ordinarily watch. A seated replacement is conditional here. No real room, reconnection, eligibility decision or policy for retaining past claims was tested.
