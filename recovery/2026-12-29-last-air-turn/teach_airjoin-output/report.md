# One last turn for food

Local step 3 integration, teaching entry 4. All holds remain. The increment fix.patch takes b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8 to e21fd9c94229509cc6dfc46f08ff9081f57687fa. I built the base by applying the both patch to 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Only game/lessons.js and the flight, landing and bump descriptions in design 40 change.

## Readings taken

A first warning at three for hunger or fire must get its first visible placement. Once seen, a turn in a held golden jump can take over while there is still time to use it. A fresh danger at three interrupts again. A line displaced that quickly may have only a fraction of its usual reading time. This is a judgment about the opportunity, with no evidence about a person's reading or response time.

The ring race takes precedence over general steering. Even after the rival has reached the ring and the race has ended, a held jumper can still turn on landing. The existing ring query measures reach only. Neither sentence promises a safe route. The queue guard uses the present ring's move count, not a simulation of where an earlier turn might take the snake. The final queued turn can be reversed, but an earlier one cannot. Taps and plain jumps never start steering lessons. A surviving air bump can teach during its stun after the first crash lesson. The existing placement and two-round receipts cover all four lines.

## What failed first

On the supplied base hunger still held speech at takeoff. On the combined board the jumper starts at (7,11) with three segments. The runner starts at (14,5). The hunger line shows on move one. The jump over (9,11) and (10,11) on move two brings the ring warning immediately, or after the first hunger placement when blocked. On move six the runner reaches the ring. Up on seven reaches the apple at (13,10) exactly on the hunger tick. Straight hits the runner and dies at three. Down misses and starves. Bringing hunger forward one move kills before landing. I corrected the fixture to expect the crash cause at three instead of the longer jumper's cause.

An intermediate change also offered a new turn when two queued inputs had already fixed the landing. With only one queued, Left changed the landing from (13,10) to (11,10). With two, the same input did nothing for this landing. A late callback for an unseen general lesson replaced by a ring warning also counted both. Both cases failed before their fixes and now pass. A real fire on move one lets the race speak on two, then a burn down to three on six interrupts it. The same Up still reaches food on seven.

## Checks

Node 24.22.3 passed the following from the patched checkout.

    node ../teach_airjoin-output/check.mjs
    node ../teach_landing-output/check.mjs
    node ../teach_both-output/check.mjs
    node ../teach_heatjoin-output/check.mjs
    node ../teach_shotjoin2-output/check.mjs
    node ../teach_rations2-output/check.mjs
    node ../teach_gains2-output/check.mjs
    node ../teach_gainsread-output/check.mjs --fixed
    node ../teach_shottrial-output/check.mjs --fixed
    node ../teach_goldjoin2-output/cue.mjs

The unchanged aloft check stopped at line 212 expecting a bank banner. The supplied base already uses speech for that meal. The new check verifies the visible bank line, no banner, and the queued plain dash from (9,6) to (9,4) after landing. The originals remain intact. Syntax, whitespace, forward index application and reverse applicability passed. The separate refill and older wrap introduction path is unchanged.

Fixed human inputs and actual step, turn, lesson, ring and Chatter logic with synthetic time, memory and inert receivers. The landing fixture supplied the two pure distance functions and placement setup. No live play, browser, rendering, real storage, AI decisions, audio, network play, measurements, studies, suites, gates, commits or publication. Device fit and guest delivery remain unverified.

Read AGENTS and imports, other builders and relevant tool guidance, reviewer and review guidance, floor privacy and input, SECURITY, bugs, game design, tests, test writing, code shape, text bar and voice guidance. Read the teaching entry and queue section, designs 30 and 40, the supplied proposals and selected checks, reports and challenge, and the relevant game, Chatter, rules setup, tuning and engine sections on movement, fire, hunger, shots and food. No helper agents.
