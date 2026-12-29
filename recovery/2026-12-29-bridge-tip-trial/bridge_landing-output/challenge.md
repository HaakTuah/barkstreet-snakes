# A flash changes a plain jump after takeoff

**Blocking for adoption as a neutral fix.** A real jump reaches the disputed tip. On the pinned base, one seat gives the bridge snake credit for killing the jumper. The other records a hole death. The candidate records a hole death in both seats, even when the bridge snake spends a shield and keeps the tip. The jumper dies in all four cases. This example establishes a change in cause and credit. It does not establish a change in survival or death position for a landing.

## Five moves from bark

Use the standard grid with one pit at (19,0). Both humans face straight ahead throughout. Place the eastbound bridge snake from (18,0) back to (14,0), with one golden jump. Place the northbound rider from (19,5) back to (19,8). The shield variant gives the bridge snake an active shield at setup.

1. The bridge snake taps jump and releases. It flies over the pit.
2. It lands at (20,0). The rider is at (19,3).
3. The rider double-taps jump on open bark. The edge shortens the plain jump. The engine selects (19,0), with four moves of support predicted for a three-move trip.
4. The bridge snake flashes from (21,0) to (23,0). Its tail is now at (19,0). The rider is above bark at (19,1).
5. The bridge snake hits the edge as the rider lands. The bridge loses two segments, or spends the shield and loses none. Either way the rider dies at (19,1).

The flash answers the strongest objection to reachability. The plain jump checks for lasting support when it starts. A two-cell advance later puts the tail at the ring a move early. See engine/powers.js lines 129–167 and 316–336 and engine/pits.js lines 27–37 on the base. No flight, landing, movement, stun or crash state was supplied. Only player commands and engine steps followed setup.

## Controls on the same board

| Input | Base, rider first | Base, bridge first | Candidate, both |
| --- | --- | --- | --- |
| Jump without flash | Lands alive | Lands alive | Lands alive |
| Jump with flash | Hole death | Boxed, credited to bridge | Hole death |
| Same with shield | Hole death | Boxed, credited to bridge | Hole death |
| Walk with flash and shield | Rim crash | Body crash | Rim crash |
| Already riding with flash and shield | Survives on tip | Survives on tip | Survives on tip |
| Already riding with flash, no shield | Falls | Falls | Falls |

For walking omit the rider's jump. For continued support also start the rider one cell closer. It walks onto the tip on move four, then hits the edge and remains there. The shield determines whether a body still holds it up. A rim crash and a hole death here both have wall attribution with no opposing killer.

## Reading taken

Design 40, lines 98–110, 133–139 and 174–213, ties both walking and landing to the life of the bridge. It gives jumps an extra planning constraint. The current collision rules distinguish a walker bouncing off an open rim from a jumper falling into it (engine/step.js lines 211–218 and 264–280). Continued support is checked after losses (engine/pits.js lines 41–50). Those are sound distinctions once a cell is classified.

What remains unsettled is **when the tip stops being a bridge**. The schedule and the visible droop in design 03, lines 320–337, make a departure deadline predictable. The equally explicit promise of support while the body remains favors actual retention. A shield leaves the very same tip under the existing rider, yet the candidate treats it as already gone for both entrants. Nothing in those sections specifies that exception. The candidate removes the seat split on these boards. Its choice of the deadline over actual retention needs an explicit design decision covering both entry and credit. My reading favors actual retention for a shield that keeps the segment, subject to resolving the shield and room checks consistently. It remains unclear how simultaneous crashes should settle that choice.

## Verification and limits

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. From a disposable checkout run `node ../bridge_landing-output/check.mjs` under Node 24.22.3. It exited 1 on base because the paired results differed. With exactly `../bridge_policy-output/fix.patch` applied it exited 0. The patch was reversed and both changed files matched base. The check compares paired outcomes and asserts positions, powers, continued support and survival. The table records observed cause and credit. No inference about generated boards, frequency, or the separate minimum-length landing position. No suites or gates. All holds remain.

Read AGENTS and its imports, other-builders, reviewer and both review guides, privacy and security rules, relevant tools, bugs, cleaning, tests and test-writing guidance, the design index and current bridge and jump sections of 03 and 40. Reviewed the supplied policy report, patch and check, the reach report, pits, relevant step, powers, crashes and tuning passages, rules setup and bridge cases, game-files and seeded. Used the local rules loader only, with two humans.
