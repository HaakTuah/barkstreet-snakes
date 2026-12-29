# A second jump during recovery

Teaching entry 4, step 3. All holds remain. The separate snow hunger question stays open.

Apply fix.patch to e38c36edc7f7d2fcf866ffbdef8c31e35542914d or whole.patch to main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Both reverse and reapply with the ordinary index to 0eae528a9bbee25f4909c16d9664b8fab07e9130. Scoped whitespace, working copy agreement and JavaScript syntax passed. The twicejump2 increment integrated unchanged in game/lessons.js only.

## Result

The first jump during recovery starts its wait at wake. A second before wake or on the first move back sets the double flag without extending the expiry. The guest can see the expiry alone. The earlier observer discarded the evidence and taught two presses even after the player made both. In the new route, that also displaced the explanation for surviving a strike.

The observer now recognizes a pending press when the wait starts at or after the press. An earlier, unrelated wait still leaves that press pending. A reachable crossing retains priority. No change to controls, timers, game rules, text or credit. This still uses local evidence. A lost second press with the same visible wait can hide a useful clue. Actual delivery remains untested.

## Focused evidence

Run node ../teach_pressbird2-output/check.mjs from the candidate checkout on Node 24.22.3 beside the unchanged pressbird and stillunder fixtures. The check failed before integration on the guest's bare bark hint. All 56 routes passed after integration on keyboard and touch, locally and with offline tick and apply.

The board starts four moves before recovery with two humans, a marked patch and stamina sufficient just after the wait ends. A jump on move 1 and another on 3 or 5 have exactly the same expiry. A single on 1 gives the control. The learner moves from (20,8) on 5, turns round the mark and reaches (23,9) on 10. The engine strikes on 9 or 10. The sixth move back ends the wait. No events were supplied.

* On the pocket route a fresh press jumps the new hole at (23,8) and lands on (23,7). An explanation from the preceding strike yields the slot whether visible or still blocked. Only the visible one counts.
* On clear log the strike takes two cells under the body. A double leaves the explanation free to appear. A single teaches the two presses. Log, live words, placement, reserved cells and receipts agree.
* On eight blocked approaches a fresh single on 11, immediately after the double expires, earns its own lesson on 16 at (19,7). The missed explanation and the earlier double spend nothing.

Unchanged checks passed for singlejump (46 routes, zero extra guest credits), twicejump (74), twicejump2 (8), pressbird (56) and stillunder --fixed. Earlier results and scripts remain intact.

## Readings taken

The original pressbird project, role, security, input, design, tests, shape, bugs, queue and voice readings apply. Rechecked singlejump’s challenge, twicejump2’s increment and report, the supplied checks and the recovery, wait and lesson flow. Designs 30, 38 and 40 give visibility, head survival and actionable jump priority. No new global or function. The revised helpers fit the shape marks by inspection.

Scripted human seats, real input listeners and Chatter with inert recipients and synthetic geometry only. No live game, browser, rendering, audio output, real storage, network play, AI decisions, timing tests, studies, dependencies, suites, gates, commits, delegation or publication.
