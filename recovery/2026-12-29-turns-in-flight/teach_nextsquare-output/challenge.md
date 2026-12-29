# A food warning over the saving turn

Stance: adversarial.
Score: 7/10 for this focused check.
P1, blocking the pressed-turn protection in seat two. All holds remain.

## Finding

At chatter/talk.js 388–404 and 412, placement uses the snake’s own queue for the three turning cells and preferred side. The game empties that queue on each copy (online.js 358), and the plan skips the local seat (224–225). The guest listener already recorded the press for Lessons (game/input.js 94, game/lessons.js 835–870). Placement never uses that evidence. The adjacent food guard at game/lessons.js 99–110 helps only once the head comes within one cell. A length-three snake can say it needs food right over the apple it is turning to eat.

Pass the existing private pending directions to personal placement when the copied queue is empty. Read them on each placement, including while showing an older line. Share the path calculation with local play. Neither a copy change nor a write to the guest snake is needed.

Rule: docs/design/30-teaching-by-showing.md, Your snake’s voice, Where. Keep the pressed turn clear.
Job: asked.

## Two turns and two controls

The learner starts at (10,20) heading up. The second human heads up at (20,20) toward a separate apple. The first move takes both from four to three by hunger. The learner’s own urgent food line stays visible, spoken and logged once. The checks use the same human moves locally in seat one and on the normal copy in seat two, using the actual keyboard and touch listeners.

- After the copy at tick 112, press Right at (10,8). Local placement clears the turn. The guest bubble intersects (11,8), (12,8) and (13,8), including the apple at (12,8).
- Before the copy, press Right then Up at (10,9). At tick 112 the player reaches (11,9) with Up still queued. Local placement again clears the turn. The guest bubble intersects (11,8) and the apple at (11,7).
- In both cases the next copy brings the head one step from the apple and clears it. On the following step both boards are due to starve. The engine records the bite, both survive and growth is pending. No crash. This establishes a temporary obstruction, without claiming a lost life.
- Straight ahead to (10,6) and Right to immediately adjacent food at (11,8) both keep the path clear on both boards. The head and original three cells ahead remain clear throughout each press.

## Evidence and limits

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus support whole.patch gave aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. Pending2 fix.patch gave 5462daeb2bb43ac569ad94d38db934c955e13aca. Node 24.22.3 syntax and check.mjs from the staged checkout passed all eight examples. With --fixed it fails at saving seat 2, requiring no covered turn cells.

Adapted the pending2 inert recipients and input setup. The two mushrooms are staged off the path so neither changes a bite. Chatter runs with shared speech off. Logical cell intersections use the existing synthetic boxes and centered heads only. No claim about device fit, human responses or actual delivery. No game edits, live play, connections, rendering, audio, real storage, AI decisions, studies, timing tests, suites, gates, dependencies, commits or publication.

Read AGENTS and imports, other builders, reviewer and both guidelines, privacy, project and input security, bugs, game design, tests and code shape, teaching entry and handoff, designs 09, 30 and relevant moves in 40. Checked the supplied pending2, friend, support, bite and sideways material and relevant input, turn, placement, lesson, hunger, food, step, setup and ordinary copy paths.
