# Entry 4, step 3 · A cut while growth waits

Stance: adversarial.

8/10 for this question. One blocker. All holds remain.

## P1 · A guest asks for food during the stun and can lose a lesson

After a golden apple, a shield can take a later bump without using up any growth. Another player can then dash across the stationary tail. At length three with all three segments still to grow, the guest says “At 3, I need food now.” and marks the episode spoken. Locally the learner gets “Ow! A dash took 1 off my tail.” instead. The guest loses the explanation of the hit.

If the cut line has no room on that move, another difference follows. With the first opening one move later the guest still asks for food at three. It stops on waking at four. When growth finishes at six, the local learner gets “I need a snack soon.” and one device credit. The guest gets neither. The alarm and warning episode were the same throughout. If no line fits until waking, both get the ordinary reminder and credit.

The estimate in game/lessons.js 46–54 is correct. The guard at 526–528 reaches only ordinary hunger. The earlier checks at 56–59, 1121–1125, 1206–1214 and 1275–1311 still take different paths after a bite. The local check sees pending growth and the guest checks the bite alone. The at-three branch marks warning.spoken at 410–420, which excludes the later ordinary offer. Consider using the observed remaining growth in the common feeding check while keeping the bite itself covered, including when no previous score exists. Keep the existing alarm and do not manufacture a second credit.

Design 40 gives a first warning at three priority. Here the local rule treats the snake as still feeding. It cannot steer onto food until the stun ends, is well inside the meal deadline and grows on waking. The issue is the conflicting priority and missed delivery. A correction should preserve priority for a real at-three warning when no growth remains. This gap predates the new estimate.

Rule: docs/design/30-teaching-by-showing.md 174–186, Your snake's voice, How long and How often
Job: asked

## Evidence

Node 24.22.3, main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bitewide whole.patch gave tree 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. The snowcopy increment gave 37e55f0e78c805ba691e69e868ebb836fe0f22f1. From the candidate root run node ../teach_growstep-output/check.mjs. Syntax passed. Six of 22 paired paths differed. With --fixed the check requires local priority on both seats and failed as expected on the guest at 406.

The script adapts the snowmeal fixture. Three people start the sequence heading up at (13,13), (9,16) and (8,10). The last is the learner. Use seed 7 and the lean season with a clear spell ending and the golden apple already on the board. The crash rule was already told in the round. The bank, stamina, mushroom, shield and refill rules have two device credits. Turn right on 401 as snow begins. Eat at (12,10) on 404. Keep going into the crossing body on 405. The shield takes it for zero loss. Press ahead for the second snake on 406. Its dash through (9,10) costs the learner one segment. Movement resumes on 410, growth finishes on 412.

Keys and swipes each give the difference with first space on 406, 407 or 409 and agreement on 410. Nearby controls cover a moving cut with and without room, shield alone, jumping over the crossing body, and dashing through another apple with and without a mushroom at the end. The check compares guest pending with host growth after each move. Only the ordinary Go control has a bite before an observation. There the estimate is zero against one on the first move. Both teach the bank immediately, and the next move spends the growth. No new lesson failure there.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, game design, tests, code shape, teaching entry and handoff, and the relevant rules in designs 04, 09, 30 and 40. Checked the meal and growth evidence, controller, input, engine movement, food and loss handling, and offline guest paths. The check uses real engine steps and offline tick and apply with human boards, keyboard and touch listeners, Chatter, inert recipients, synthetic exclusions and memory-only records. It does not measure device fit, perception, network play or frequency. No game edits, live play, browser, rendering, emitted sound, real storage, AI decisions, studies, timing tests, dependencies, suites, gates, commits or publication.
