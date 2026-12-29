# Hunger returns after a single clear move

Stance: adversarial.

**7/10, blocking.** One first refusal that main can still explain disappears on both seats with keyboard and touch. The alarm itself and the warning at three survive.

## P1 · An ordinary warning takes the first dash refusal

Start on move 520 in a normal season at 58 seconds. Length three heads right at (19,10) with the edges wrapping for about another 2.37 seconds. Only the dash key reminder has been taught. Snow arrives as the head takes the golden apple at (20,10). Crawl twice. Press ahead to dash from (22,10) across the edge on 524. At six, the snake is outside the warning for just this move. The real edges-ending lesson queues, taking the slot that might otherwise teach stamina. Press ahead again on 525. The engine refuses for lack of stamina and moves one cell to (1,10).

- Main sounds the alarm on the bite. The edge warning takes the only clear move before main can reset hunger. The first refusal queues. Keep moving and let the edge power expire. On 545 a manual queue advance skips the expired edge warning and shows “Your dash needs a moment.” The dash is still unavailable.
- The candidate shows the shield on the bite. It correctly retires the silent warning on 524 and sounds once on 525. But ordinary hunger takes the refusal's only move. After the same skip the banner and announcer give hunger alone. No tired lesson, refusal, or local speech explains the failed power. Repeating the failed press on 526 gets the lesson then.

At game/lessons.js 219–220 the reset is valid. At 174–187 the returning record no longer has afterMeal. Its first alarm exits news at 265 before 313–314 can see the refusal. Keep retirement and the new alarm. Give a first move lesson its place in this case and let still-current ordinary hunger follow on a quiet move. Moving the wrap warning one turn earlier or later lets stamina queue on both builds. These neighbours do not establish the same regression. Neither an empty queue nor early banner removal was required.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round.

Job: unforeseen

## Opposing evidence and scope

From five at (11,10) going right, eat an ordinary apple on 529 with the first snow. A second human ate a mushroom on 521 and spits on 530. Growth to six clears hunger that move. On 531 the shot takes the player to three. The candidate sounds once and immediately places and logs “At 3, I must eat once I’ve spat.” The line survives the occupied bank banner. Turning up on 532 lives. Going straight is out on 533. Dodging on 530 keeps six and gets the alarm on 533. From four the warning stays continuous through the hit. The waiting ordinary warning skips while the aiming tip remains eligible.

A golden apple instead leaves four after the shot. With the wrap warning on the intervening clear move, main queues the aiming lesson and the candidate loses it to hunger, the same selection problem. Without wrap both lose it. I would not block on that example alone. Main's tip sits behind other banners and may come too late to aim. Neither survival difference is evidence that the patch changes engine outcomes.

## Reproduction and readings

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Firstevent whole.patch applied directly gives df03654fae86538a1adad72bdc86c6a89c4d1bba. From each checkout root with the adjacent snowsmall and snowmeal fixtures run node ../teach_returnwarn-output/check.mjs with --main on main or no flag on the candidate. Each passed 20 paired paths. Add --trace to see the observations. The candidate fails --fixed at first refusal on move five. The strict check also requires the first hit when wrap covers the break. Syntax, scoped whitespace, reverse and fresh application checked.

Read AGENTS and imports, other builders, review role and guides, security and input, bugs, game design, tests, shape, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked against actual movement, weather, food, stamina, input, speech and the toast queue. Seed 7, two human tracks, consecutive engine moves, genuine key and touch listeners, offline Online.tick and Online.apply, Chatter, inert recipients and memory-only records under Node 24.22.3. Queue advances check eligibility and live words only. No device, wall-clock, delivery, audio or real storage claims. No game edits, suites, gates, studies, commits or publication. All holds remain.
