# One swipe from the apple

Stance: adversarial.

7/10. Block the combined proposal on the two returns below. The first touch Go itself works. Identical inputs still give identical results. The changed lesson order can remove a useful reminder just before the same choice. This demonstrates what the player can do with that reminder. It cannot establish which action a person would choose.

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Applied teach_swipemeal whole.patch, tree af8b6865faf63f33409e832daf402f51cc9267d8. All holds remain.

## P1 · Missing reminder

Seed 4, normal season, hidden help, fresh visit. Green starts Up 1, Right 6, Down 16, Left 24, Up 32, Right 40, Down 48, Left 56, Up 64, Right 72, Down 83, Left 91. The fourth seat turns Left on 100 off its usual outside track. The crash on 4 leaves three. On 25 “At 3, I need food now.” reaches the personal status and log. That line has finished by 91. The general banner and status now teach the ready dash.

After 91 pause and wake once, then finish Ready. The instruction returns. Pause again during Ready and wake again, or instead press R during play and tap Keep going or press P. Both leave “Awake.” with no active or waiting instruction. On main touch loses it too. On main keyboard the old hunger banner still occupied the slot on 91. Losing that banner let the dash instruction appear for the first time before the decision. The proposal already spent it.

At (4,8) after 101, with no prior dash or meal, swipe Left or press Left again. The first dash reaches the apple at (2,8) on 102 and saves Green. Coasting starves at (3,8). All three returns allow the same save. Orange in seat 2 reaches the identical fork with Chatter off and the same outcomes. Its pause input leaves play running, as required.

Retain the original snapshot through Ready in game/round.js 162–169. Consume it once in both go 134–142 and live quick resume 207–212. Preserve waiting ages, order and the interrupted banner's separate place as in keepgoing.

Rule: docs/design/30-teaching-by-showing.md, The banner, Queue.
Job: unforeseen.

## P1 · False reminder

Same ordinary wake after 91. Instead press Left on 95 and again on 96. A dash and a resting refusal precede a fresh “Your dash is ready” banner and status on 98. The engine still reports a wait. Stamina and the true refusal are queued behind it. Main touch has this too. Main keyboard returns hunger. An absent cue and an actively false one require different fixes.

In game/lessons.js 238–239 keep the live-player, unused-key and current readiness conditions in the lesson's still predicate. Let admission alone check the free banner and first occurrence. Record successful local dash use before the stamina return at 351–352 or higher-priority news, as in readyagain. Keep this proposal's hunger handling. Replaying everything alone would repeat the false instruction more widely.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Waiting and Once a round.
Job: unforeseen.

## Replay and limits

Node 24.22.3 from the staged checkout. Run node ../teach_swiperead-output/check.mjs on the candidate, add --main on main, or --fixed to require useful returns and reject stale ones. Both reproduction modes passed eight saves, eight starvation controls and two earlier dashes. The strict run fails here as expected. Unmodified swipemeal passed, startread --fixed failed on its empty list. Syntax, scoped whitespace, reversal, reapplication and tree checks passed. No game edits beyond applying and reversing the proposal.

Read the brief, AGENTS and imports, other builders, reviewer and review guides, security and input, bugs, tests, shape, game and screen guidance, teaching entry and handoff, designs 09, 30 and relevant rules in 04, 38, 40. Checked the proposal, named opening and nap reports and controller, cards excerpts, lesson, input, banner and engine paths. Reused redline and startread fixtures. Real Chatter, controls, pause and engine, offline guest snapshots and independent host presses, inert recipients and game-step callbacks, memory-only records. No claims about timing, rendering, speech or comprehension. No live game, network play, suites, gates or publication.

Skipping the first dash on seed 7 met food earlier. On 552 the target apple was gone. A later repeat too close to a turn did not dash. The first seed 4 path also lost another snake at the fork, hence the fourth seat's turn. Continuing past 102 brought unrelated losses. The check stops at the meal or starvation.
