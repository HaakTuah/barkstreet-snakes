# Teaching entry 4, step 3 · Finishing the bank lesson

All holds remain. Incremental fix.patch applies to 6e267d964f0ce34a078041285f14d8472e00f895 and yields 120fdb2e7d0c4cdf1632d54cfbb34a99ec4fcf80. Only game/lessons.js changes. The incoming tree used blizzard on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c.

## Cause and change

An apple on move one paid for a line on first placement. An immediate jump spent the bank on move two. Both the balance test and the last stamina interruption then cleared the line after about 153 game milliseconds. The log and credit stayed. This could consume both teaching rounds without time to read.

The bank rule needs a positive balance to start. Once placed, it can finish through a quiet spend. The ordinary stamina interruption still applies to an unseen offer and to other lessons. A separate round-local interruption tick preserves the effect of injury, cuts, refusals, special pickups and meals that leave the bank empty. A second ordinary meal adding to the bank keeps the rule true. A fresh eligible voice line after depletion takes precedence, even a non-urgent one. The player keeps the same deadline and single credit. No new saved or transmitted fields, controls, wording, timing, rules, crash or death changes. No fire warning change.

The earlier rests report said the line should end on spending. Its reason was that it had hidden a new shared-stamina lesson. The checks here keep that replacement and expiry before first placement. The unchallenged case follows design 30 lines 174–186. The original gofruit diagnostic mode records the old disappearance. Its fixed mode requires the reading to last.

## Evidence

Run node ../teach_finishbank-output/check.mjs from the patched checkout with the gofruit fixture beside it. Node 24.22.3. The unchallenged jump assertion and gofruit --fixed failed on the incoming tree. Both passed after the patch.

* 32 paths on seeds 552 and 1578, two learner seats and both input methods. Starting at game time 170, the line lasted through move 33 and expired on 34 after either the jump or an already taught dash. A refused dash on 6, a second jump leaving neither move ready on 8 and a useful two-press explanation on 17 each took over immediately. A dash on 34 after expiry still taught shared stamina.
* The dash on 31 taking a second apple retired the reading with shared stamina already learned. On the smaller fixture, the first seat never fit before spending and earned nothing, while the other seat did fit and kept its line. The same checks compare log, live status and device receipts.
* Unchanged siblings passed. Gofruit --fixed ran 66 openings, growstep --fixed 22 pairs, blizzard 32 crossings and redline 144 replays. Firstdash, stillunder --fixed and powerheard passed. Rations mixes excluded cases and old banner assumptions and was left out by agreement with the lead.
* Syntax, scoped whitespace, patch application, reverse applicability, ordinary index tree and working-copy agreement passed. Shape reviewed by inspection.

## Readings taken

Read AGENTS and imports, other builders, builder and reviewer guidance, both review guides, security and input, bugs, tests, code shape, game design, voice and copy, teaching entry and handoff, design 30 and relevant parts of 04, 38 and 40. Checked the gofruit challenge, existing bank, refusal, growth and control evidence, lesson eligibility and Chatter placement. No other bug confirmed in scope.

The fixture uses natural openings with scripted human seats, keyboard and touch listeners, actual engine steps, offline tick and apply, Chatter, inert recipients and memory-only records. Geometry and the game clock test decisions only. No live game, real devices, browser, renderer, audio output, real storage, AI decisions, network play, study, timing test, dependency installation, suite, gate, delegation, commit or publication.
