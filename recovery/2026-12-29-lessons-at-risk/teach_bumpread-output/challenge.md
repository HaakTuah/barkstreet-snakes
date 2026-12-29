# Move refusal challenge

Stance: adversarial.
Score 8/10 for this increment. Hold on the priority conflict below. This is a local synthetic check of the proposed voice, without a player study or a screen assessment.

## Blocking finding

A pickup or impact can leave the old refusal as the player's only personal line. In game/lessons.js lines 124–131 and 234, placement is eligible on a pickup tick. Once shown, the explanation stays current even across a new pickup or a crash that leaves more than three segments. The existing Chatter reader in chatter/talk.js lines 306–318 keeps the first eligible nonurgent line. This matters even while the new pickup and crash lessons are still banners.

- Start facing right at x18 on a 24-cell board with a golden leaf at x21. Dash to x20. Ask again. The plain dash lacks stamina, the crawl collects two golden dashes, and the voice says “I needed more stamina to dash.” The device records a taught round for it. The golden dash warning waits behind the stamina banner. An immediate retry blows up at the edge before the warning is heard. Putting the leaf at x22 and crawling once more produces the same conflict. Steering up before retrying succeeds and leaves one ready charge, with the refusal still showing.
- With eight segments, dash from x20 to x22, then try again and crawl to x23. Jump at the edge, crash down to five, then ask to jump while stunned. The engine reports landing and then stamina refusals for the jump. The player's visible explanation throughout is the older one about dash stamina. Neither jump refusal spends a teaching round.
- On the previous staged tree the leaf warning was skipped on the simultaneous pickup, queued after the refusal on the later pickup, and unheard before either fatal retry. The new patch improves queuing. The earlier banner delay and the engine outcome are unchanged. The new conflict is placing, counting or retaining a lower-priority explanation as the player acquires a new power or gets hurt.

Give current personal gains and harm priority from the actual events, both before offering the line and when checking whether a visible explanation can stay. Keep unseen lines eligible. Keep a normal reading interval for an uninterrupted explanation. A successful retry alone does not make the past-tense wording false. The later pickup voice should communicate the edge risk promptly. This challenge does not establish a fix for the older banner queue.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long.
Job: asked.

## Controls and interpretation

Real edge impacts and inputs during the resulting stun produced both landing refusals. A new jump or dash succeeded after the automatic turn. The two stamina lines identify the attempted move and a missing resource. A repeated dash refusal logged once. Turning while short of stamina still worked. A mushroom shrink into urgent hunger displaced the earlier line, including on another dash refusal. The four short past-tense lines are consistent with the reported attempts. Neither stamina line promises that filling the bar makes an edge passable. No other blocking finding.

## Evidence

The three staged trees in order were c0c67dd0caf98ee85138617352e8abe1fc9fd6ed, 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab and 66041ab3bc5281a54caf50706ea415eec53d810f. Only the last increment was challenged. Run check.mjs from the staged checkout with Node 24.22.3. For the earlier leaf control supply the second tree's game/lessons.js on standard input with --prior. Both runs verified the recorded observations. The assertions document the conflict as reproduced and should change when it is fixed.

Read AGENTS and its imports, other-builder and reviewer instructions, security and input rules, review and player text guides, bugs, game and screen design, testing and shape guidance, the teaching entry and queue section, design 30 and relevant jump and dash sections in 40. Inspected the incremental patch, report, supplied check and relevant player, lesson, Chatter, toast, tuning, rules setup, engine step, stamina, crash, weather and food passages. Adapted the supplied harness for seeded two-human boards, real engine presses and turns, real lesson and Chatter logic, inert boxes, announcement recorders and memory-only counts. The boards stage initial positions, food and round progress. No event, stun, refusal reason or pickup outcome was injected. No helper agents, suites or live play. All holds remain.
