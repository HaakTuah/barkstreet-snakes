# Teaching entry 4, step 3 · When the warning returns

A clear move retires the warning, even when wrap news fills that move. The next warning may sound immediately without taking a first move lesson's only chance. I kept the alarm and urgent voice on their existing paths.

## Cause and scope

The feeding flag belonged to the retired warning. The next first alarm could therefore end news before anyone checked what happened to the player. I made deferral a property of a new warning when feeding or when an ordinary warning coincides with the player's actions or an event acting on them. This includes an unanswered jump, which has no event. The existing selectors still decide if anything needs saying. An already taught event leaves the move free. A first lesson or several in succession leave the ordinary warning pending until the next opportunity while it is current. It keeps precedence over the dash key reminder.

This applies to a first ordinary warning as well as one returning after a meal. It avoids a timer, a record of past episodes and special rules for each refusal. It leaves unrelated ordinary starts, urgent speech, pickups, an older offer and the queue's skip, drop and expiry rules alone. Another simultaneous event can still win among the existing event selectors. A full queue, expiry or leaving warning range can still prevent display. No game rule, input, saved or shared field, first crash or death handling, wording or new global. Only game/lessons.js changed in this increment.

## Proof

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The firstevent whole patch gave df03654fae86538a1adad72bdc86c6a89c4d1bba. Applying fix.patch there, or whole.patch on main, gave c69c3dd39d44b8637be2e7184c9f86d486a066bb. Both reversed and reapplied with the index, the scoped cached increment matched fix.patch, the working files matched the index, scoped whitespace and JavaScript syntax passed. Changed helpers fit the function limits by inspection.

From the candidate root with adjacent fixtures under Node 24.22.3, run node ../teach_firstreturn-output/check.mjs. Use --before on firstevent and --trace for observations. It uses the returnwarn, snowsmall and snowmeal adapters. Eight paired paths reproduced the lost jump on firstevent. The strict check failed there on the absent lesson at move 526. It passed here.

- At three, head right from (11,10) and press jump on 521. Snow starts on the golden apple at (13,10) on 522. The shield shows. On 525 growth reaches six and the warning clears. In half the paths wrap news queues on this move. On 526 the unanswered jump runs out, the alarm sounds once and the jump lesson queues. Ordinary hunger queues on 527. Press ahead on 527 instead and the tiring dash gets that move, hunger 528. A manual advance after 526 in the wrap paths frees its slot. The queue drains on 529 with the jump and hunger in order.
- node ../teach_returnwarn-output/check.mjs passed 20 paired paths before. With --fixed it failed before at the first resting refusal on 525 and passed all 20 here, including the incoming hit, urgent voice and skipped wrap. Unchanged firstevent passed 16 paired paths, icewake --fixed 26, frostturn 12 growth and 8 callback paths, snowsmall --fixed 56 with zero first tired dash lessons missing, twomouth 40 and tinyfeed 24.
- node --import ../teach_tinyfeed2-output/check.mjs ../teach_snowread2-output/one.mjs and node --import ../teach_tinyfeed2-output/check.mjs ../teach_snowread-output/skip.mjs passed, covering older offers, renewal, pickup order and limits. Only these fixtures used the guesting preload.

Consecutive human tracks, real keyboard and touch listeners on both seats, seed 7, offline Online.tick and Online.apply, Chatter, inert recipients and memory-only records. Alarm counts are requests and manual advances check queue eligibility. No claim of device fit, delivery or comprehension. No browser, live play, rendering, emitted audio, real storage, connections, AI decisions, studies, timing checks, dependencies, suites, gates, commit or publication. All holds remain.

## Readings taken

AGENTS and imports, other builders, builder and review guides, security and input, bugs, game design, tests and shape, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked the returnwarn finding, firstevent and neighbouring evidence against the actual warning, queue, movement, action, event and guest copy paths. No other change proposed.
