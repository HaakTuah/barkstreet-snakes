# Dash teaching through a guest turn

Local candidate only. On pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c the support patch gave aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. The pending patch gave e064c944814ee33655dc3745d00c4fc5b0a5fdf5. Applying fix.patch there with git apply --index gives 1a4d1520112843a1fade6c3a1b095b8ed36824f3. Only game/lessons.js changes.

## Cause and reading taken

The copied heading can still point down while an already pressed Right is next. The display checked the wrong lane and could spend the leaf control on a swipe that steers. All dash lane checks now yield while Lessons.guestTurns has that player's pending turn. The count and danger remain available. The same decision covers first placement, another layout, the waiting or visible fallback, the ordinary dash reminder and the tail example. The shared stretch check used for jumping stays unchanged.

The second swipe can match the old heading and look like a dash to the guest even when the moving board treated it as a turn. On a guest I therefore keep the existing forward swipe guard through the last swipe's lift and repeat window even in that case. This can delay a cue briefly after a genuine swipe. The guest turn record, input handling, shared controls, jump advice, game rules and board copies are unchanged.

## Evidence

Node 24.22.3. The unmodified sideways check with --fixed and this check.mjs each failed on the starting tree. The former showed E with Right pending. The latter showed E on the first available placement after Right had been pressed. With only the pending check in place, a repeat of the second swipe immediately after the turn still produced a crawl while the routine banner taught a dash. The existing swipe guard now covers it.

After both changes the 16 sideways branches and check.mjs passed. Run the checks from the checkout. The focused check uses the sideways adapter and the choices2 banner callbacks. It covers keyboard and touch with two humans, real game listeners and Chatter, inert recipients, synthetic boxes and clocks and normal in-memory tick and apply copies.

- A blocked first placement at (10,9) followed by Right lost its stale binding. The bubble, log and live text kept the count and warning. With ordinary moves the player got the fallback at (11,9) on keyboard or (13,9) on touch. E reached (14,9) and a fresh right swipe reached (16,9). Each used one golden dash and left one.
- A turn after display withdrew the binding from the bubble and live text. The log kept what was read. A displayed fallback withdrew too.
- Pressing Down then Right kept the pickup control due at (10,9). With the warning occupying the banner, one control waited. Driving its normal callbacks gave the key once, and the dash reached (15,9). A further Up before dequeue skipped that control, preserved the original deadline and gave it once on clear ground. The dash reached (12,3). These two cases use synthetic clock advances for banner transitions.
- The plain reminder waited through a pending turn, appeared after the turn and withdrew on the next turn. A near-repeat right swipe crawled without the false prompt.

The unchanged pending, support, choices2, expire, crossplay3 and earlylook2 checks passed. Syntax, scoped whitespace and index checks passed. Both touched methods are within the shape limits by inspection. No new global.

## Limits

This uses the existing evidence only. A turn the guest never heard or one that outlasts the record cannot be inferred. The guest does not learn the moving board's key repeat timestamp. The keyboard pickup control uses E or right-click. No change to the handling of repeated keys. The checks establish neither delivery nor device fit nor human reaction. No live game, network play, browser, rendering, audio, real storage, AI decisions, studies, timing measurements, dependencies, suites, gates, commits or publication. All holds remain.

Read AGENTS and imports, other builders, project and input security, bug, game design, test and code shape guidance, the teaching entry and handoff, design 09, 30 and relevant parts of 40. Checked the named lessons, turn, Chatter, toast, board copy and setup paths alongside the sideways challenge, pending report and neighboring fixtures.
