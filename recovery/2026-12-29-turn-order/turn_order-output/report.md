# Turn order preservation

Detached proposal for game/input.js at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Only the body of turn changes. The scratch checkout is back at its original contents.

The ordinary path can now be read in order without tracing stun recovery. A local function handles stun, and both paths share one operation that appends a turn, records the press and consumes a remembered reversal. The new functions are scoped to the original declaration, which keeps its parameters, default player, clock read and neck calculation. Script setup, other input paths and all callers remain byte-for-byte outside the edit. No files are added to the game. Splitting the input file would change script setup and has no demonstrated benefit for this change.

The existing shape record lists 39 lines and 30 branches. A hand count of if, conditional, and logical operators gives 26 across the same 39 lines in the proposal. Of those, 12 are in the outer section including the existing reverse predicate, seven in each new helper. These are source counts only. No gate or baseline was run or changed.

## Findings kept intact

- A held reversal can pair later in the same tick even at 100 ms. Across ticks it pairs at 59 ms and expires at 60 ms. An ordinary accepted append consumes the memory even if the second direction cannot fit or would repeat or reverse the first.
- An ordinary opposite press can replace the last turn even when all three slots are full. Replacement updates the timestamp and leaves remembered input alone. The preceding direction or neck still rules out an illegal replacement.
- While stunned, a reverse after one compatible pending turn appends directly and leaves the earlier timestamp in place. Pressing the facing direction can clear the queue while leaving both memory fields in place. Stunned turns do not consult the ordinary queue cap. The first tick equal to stunUntil uses ordinary input.
- The facing direction can disagree with the head-to-neck geometry. The existing moved calculation handles a missing or coincident neck and a wrapped edge. Some unusual queue states were constructed solely to exercise the guards. No claim is made about whether live play reaches them.

## Evidence

Run `node ../turn_order-output/check.mjs` from the checkout on Node 24.22.3 before and after applying fix.patch. The script checks its source boundaries, parses the classic script without running setup, then runs only turn, swipeTo and moved in a fresh context with invented objects, a supplied clock and an inert flash recorder. It uses Node built-ins only. It checks exact queue identity and entries, selected player, timing, stamps and remembered input. The first version missed a swipe routed to the default player. A separate explicit-player swipe now catches it.

| Version | Turn transitions | Swipe probes | Behavior mutations caught | Boundary mutations caught |
| --- | ---: | ---: | ---: | ---: |
| Base | 49 | 3 | 25 | 4 |
| Proposal | 49 | 3 | 26 | 4 |

The extra mutation removes the new stun exemption from the shared cap check. The initial fixture passed on the base before editing. The final fixture passed again on the base and applied proposal. The patch passes a whitespace check and clean application check. No live input, engine step, browser, suite, or release validation was run. These results support a narrow preservation proposal only.

## Reading and scope

Read the project entry instructions and imports, builder guidance, security and input rules, relevant test, bug, code shape and cleaning guidance, steering portions of design 42 and the turn shape record. Traced steering in game/input.js, player selection in game/core.js, peer dispatch in game/friends.js, steering settings in tuning.js, and the queue consumer and stun state in engine/step.js and engine/core.js. Targeted checks in game/round.js and game/screen.js found no additional queue or memory references. The clock, keyboard, touch, online scheduling, engine and settings remain outside the patch. No gameplay fix is proposed.
