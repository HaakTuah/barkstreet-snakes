# Leave a guest’s turn clear

Teaching entry 4, step 3. All holds remain. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus support and pending2 yielded aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49 then 5462daeb2bb43ac569ad94d38db934c955e13aca. Applying fix.patch to the latter in the normal index gave 9e2b105798d911fcb0eef6cd61d53a0000916737. Reverse applicability, syntax and scoped whitespace passed.

## Readings taken

The copied snake has no remaining local queue. Chatter read that empty queue for both the reserved path and the suggested side. The unchanged nextsquare check reproduced the blocked Right and queued Up paths. With --fixed it failed on the three cells beyond (10,8). My new check also failed on the apple two cells above (15,12) in seat two. Neither example establishes a lost life.

In game/lessons.js the personal lesson now exposes the existing pending directions through a getter. In chatter/talk.js both placement decisions use the snake’s own queue first, then those directions. The getter reads the current entry at placement, even for an older or previously blocked line. The common path calculation still protects the head and the three cells straight ahead. No cached path, new global, input, tracking, copying, gameplay, control advice, sound or timer change. No added dependency. The edited functions fit the stated branch, depth and line bounds by inspection.

## Action checks

Run check.mjs from the staged checkout with Node 24.22.3. The inert recipients and ordinary board copy adapter come from nextsquare. The real key and touch listeners drive local and guest screens. The same moves independently steer the moving board. Only human moves, ordinary in-memory tick and apply, Chatter with shared speech off, synthetic recipients and logical cell checks.

- After hunger reduces the snake to three, go right from (3,12) to (15,12). Up clears the path to (15,10), including when the first placement was blocked through the press. Straight to (17,12) is the control. The snake is due to starve on the bite. Both actions eat and leave growth pending.
- At (4,12) the edge leaves only above and below. Press Up then replace it with Down. The warning can use the abandoned path immediately and clears the apple at (4,14). Also press Down then Right before the first step. The remaining Right at (3,13) stays clear to (5,13).
- On both controls and both screens the warning stays out of the log and live text until shown, appears once, and withdraws after the bite. No placement changes the snake. The unchanged nextsquare --fixed, pending, pending2, support and startfresh checks passed. Friend and sideways in their original modes still demonstrate the separate receiver-only and dash advice limitations. The older bite fixture stops before placement because its context lacks Records on both parent and result. No provided test changed.

Read AGENTS and imports, other builders, security and input, bugs, game design, tests, code shape, the teaching entry and handoff, designs 09, 30 and relevant moves in 40. Checked the supplied examples and relevant turn, lesson, placement, setup, movement and board copy paths. The existing guest tracker can retire an unmatched direction after three ground opportunities. No claim about delivery or device fit. No live game, browser, rendering, audio, real storage, network play, AI decisions, studies, timing measurements, suites, gates, delegation, commits or publication.
