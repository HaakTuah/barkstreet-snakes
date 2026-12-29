# The drawing can lead toward a bridge still in flight

Keep movement and drawing unchanged. The local patch corrects the comment tying `bridgeFor` to `bridgeAt`. It changes no executable line. The branch count for `predict` remains 20. The pit check alone has three boolean operators. Hiding those in a helper would still leave the function above the core’s default 15. A wider change would involve unrelated power handling or more indirection. This leaves the cleanup open.

## One turn on two boards

Use two length-four snakes facing north. Their heads start at (10,4) and (9,5), bodies extending south on bark. The first jumps once, the other moves straight. After two moves the heads are at (10,2) and (9,3). The rider now turns east toward (10,3), the jumper’s first segment behind its head. No growth, stun, other powers or collisions intervene.

| Pit at x = 10 | Jumper after two moves | Drawn move requested by predict | Eligible bridge by the rule |
| --- | --- | --- | --- |
| y = 3 | Landed | Advance | Yes |
| y = 3, 2, 1 | Still flying, one airborne step left before landing | Advance | No |

Both jumps fit the three-cell reach. In the second case the head is still above a pit even after the third move. Either flight or having its head over a pit rules the jumper out in `bridgeAt`, even granting a body mark. The rider needs no access to the jumper’s next input. The display sees another live body at that cell and expects the segment to stay. Its lookup and occupancy estimate do not distinguish these cases. This difference is independent of the supplied edge-crash replay, where a moving tip starts unmarked and later crash handling matters.

**What may show.** During play, the head can start toward that segment before the tick instead of holding at the centre as for open pit. At a 120 ms tick the lead can be 60 ms, at 90 ms it is capped at 45 ms. These are design limits. Only the advance flag was checked. The actual pose after meetings, preparation and easing, the collision sequence and the final outcome were not observed. There is no claim of a visible glitch or a wrong survival result. Requiring the preview to enforce every collision exclusion would change its output. That deserves a separate visual decision.

## Evidence and limits

On main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` run `node ../lead_check-output/check.mjs` from the pinned checkout with Node 24.22.3. Four assertion groups passed, including an open pit and a departing tip where the lead holds. The check uses the named display functions in isolation, a supplied direction, ordinary step arithmetic and no powers on the rider. It compares the flags with the restricted rule for these positions by hand and checks the input objects remain unchanged. No engine, full renderer, clock, browser, suite or gate ran. The comment patch passed `git apply --check` and remains unapplied. No project files changed. All holds remain.

Read AGENTS and imports, other-builders, security and privacy, relevant tools, bugs, cleaning, test, test-writing and shape guidance. Consulted the design index, 03 on bridge cues, 40 on jumping and bridges, 42 on the lead, the supplied reachability report, the target baseline entry, tuning, the named lead functions and snakeAt, drawSnakes and bridgeAt. drawSnakes makes its predictions before meetings and preparation. bodyFills paints supplied geometry and cannot settle bridge eligibility.
