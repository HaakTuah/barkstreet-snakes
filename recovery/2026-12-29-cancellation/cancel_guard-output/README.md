# Optional local cancellation handling

2026-12-29. Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Use cancel.patch alone on this base. Only game/input.js changes. No clearance.

## Reading taken

Mouse cancellation is unspecified. This option treats it as losing a held press, following touchcancel, blur and visibilitychange in game/input.js. Forgetting the marker alone would leave the last accepted jump held with no later lift guaranteed. Only a tracked local mouse hold can dispatch this cancellation. As in the minimal proposal, the latest accepted press determines the wake release. A request refused while already airborne does not replace it. Which overlapping accepted controls should release is still open.

A touch can outlive its board. A small entry per board in a WeakMap keeps its hold and identifies its touches without retaining the board. A stale callback can still run, but it returns before consulting the new player. Old taps, lifts and held timestamps cannot request, release or retract the new local jump in the cases checked. This leaves steering, buttons and online dispatch alone. It does not establish that all releases belong to their presses.

## Results and unresolved cases

Node 24.22.3. The same 48 synthetic expectations had 40 mismatches on base, 15 on minimal and one on cancel.patch. These expectations test the proposed interpretation, including a challenge to exactly-once release. They do not establish 40 defects in the original controls.

- A mouse cancellation before a card click during pause or wake now releases at cancellation. The card lift sends nothing. Repeated cancellation also sends nothing.
- **Remaining failure** in both proposals. Hold Space, enter wake, blur and then lift Space. Blur dispatches once and pauses. The existing paused keyup dispatches again. Base dispatches only on the lift. The check retains this failure and exits 1.
- Separate observations show another trade-off. Mouse cancel followed by blur or by a running left up yields two releases on this option, one on base and minimal. Blur followed by mouse cancel yields one on all three. Ordinary Space blur lift and held touch blur cancellation yield two on all three. Removing duplicates would require deciding how to treat the existing broad releases during play and pause. This option leaves those paths intact. Whether duplicates have any gameplay effect is untested.

## Evidence

From a trusted checkout with the chosen version of game/input.js in place, pipe the output of node check.mjs to node --input-type=module. The generator checks the controller hash, then emits selected listener code and handwritten stand-ins. A fixed return value replaces the clock. Hold delivery is an explicit callback, and a boolean represents refusal. The log is dispatch requests, including refused ones. A vertical bar separates events. The swipe case calls the controller's retraction helper directly.

Read the project rules and imports, security and input floor, review guidelines, controls in design 42, power and pause sections in 40 and 09, controller input and round construction, and the acceptance and release guards in engine/powers.js as text. Compared the supplied cancellation findings and minimal patch. Patch application, JavaScript syntax and whitespace checks passed. No engine, game, browser, online, timing or repository suite runs. Browser reachability and frequency remain unknown.
