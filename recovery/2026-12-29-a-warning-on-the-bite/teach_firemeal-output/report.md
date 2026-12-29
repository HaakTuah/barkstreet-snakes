# Fire advice on the move you eat

Teaching entry 4, step 3. All holds remain. Local candidate only. Apply fix.patch to tree 6e267d964f0ce34a078041285f14d8472e00f895 from the blizzard patch on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The result is 4769772d05771911e64722455dfee81cd7317dd6.

## Cause

A waiting or visible fire lesson still qualified after a guest ate. The local meal tick changes on eating. The ordinary guest copy receives the score but keeps the initial meal tick. The check for feeding stops a new offer, while Chatter also asks whether the old offer still holds. At game/lessons.js 589–591 fireLine now remembers and rechecks the learner’s own score as well as the meal tick. Both fire wordings stop on that meal. No changes to the bank, wording, priority, controls, rules, saved or shared state.

## Siblings and evidence

lastLife and ordinaryHunger already compare both fields. The test checks the visible line, lesson credit, log and status, as well as hunger and engine results. The score changes before a new segment can grow. Checking growth alone would miss a bite and might keep valid later advice out.

Node 24.22.3, from the staged checkout beside the supplied fixtures.

- shieldfood check.mjs found 16 guest differences in 42 pairs before the change. Its --fixed check failed first on a new keyboard device after a dash. After the change all 42 pairs passed --fixed. With first room on the apple move, neither player spends the overdue instruction. Both hear the next valid fire explanation on growth, then the food warning when damage takes that growth. With room earlier a valid warning still counts. The side apple reached by turning Down on 5 saves the player on 6. Eating on 6 leaves growth pending and fire kills.
- Run node ../teach_firemeal-output/check.mjs. Before the change, the guest retained the early warning when both ate on 4. All 12 new paired routes now pass. With room on 3, 4 or 5 a second seat’s golden apple on 4 alone leaves the learner’s warning eligible. Eating the ordinary apple on 4 or turning to eat on 5 retires it. This reuses the shieldfood and snowmeal fixture setup with real keyboard and touch listeners, human queues, Chatter, offline gameplay tick and apply, simulated space and memory-only recipients.
- growstep --fixed passed 22 pairs, snowmeal --fixed 36 and edgebite 54. Dashfire passed unchanged. The older alight fixture lacked guesting. Supplying game/core.js 223–224 and running state in its in-memory context let its assertions pass. With the same setup heatjoin still fails at its original line 103 on both parent and candidate. It expects youStarvingSmall while carrying a mushroom and gets youStarvingFull. The older assertions and files remain unchanged.
- Syntax, scoped whitespace, reverse check and reapplication passed. No project suites, gates, commits, real game, browser, graphics, audio output, AI decisions, live connection, real storage, studies, timing measurements or dependencies. The fixture does not measure human perception, physical layout or delivery.

## Separate shield decision

On the same approach to the golden apple on 4 the player is at four. A burn alone costs one. The shield lesson describes the new pickup. Down before 5 avoids the collision and survives the following cut and burn. Waiting until 6 queues the turn for after the stun. With the same position and lessons through 5, changing only the rival’s dash on 6 changes survival. The cut leaves three and fire kills on 7. Without the dash the player lives at three. Both input methods passed these controls.

The separate --danger expectation fails on 6 before and after. Twelve screens in the paired test stay quiet there. Design 40 gives a first warning at three precedence over a cut. This leaves a possible explanatory gap once the cut and stun make escape impossible. I found no earlier actionable fire instruction that should displace the pickup under designs 04 and 30, nor a requirement for a new warning after the outcome is forced. No optional priority patch proposed.

## Readings taken

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, shape, game design, voice and copy, the teaching entry and handoff, design 30 and relevant sections of 04, 38 and 40. Traced the named lesson, input and Chatter paths, ordinary gameplay copying, feeding, movement, stun and fire damage. Used the shieldfood challenge, blizzard parent and the fixtures above. No delegated helpers.
