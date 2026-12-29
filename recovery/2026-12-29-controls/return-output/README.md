# A tab switch while Drab already steers

Local candidate against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The sample in `cbf51b18`, recovery controls, ended at a handback request. This scripted host test follows the same seat through movement and the outgoing tick.

## First healthy tick after back

Design 22, lines 110–119, and the guest hint in `game/core.js` call for steering after a tab switch. The Field guide says “until they’re back” more generally. Main records the reason only on takeover. The patch remembers a tab switch whenever `checkAway` samples it. Existing handback clears it. No messages, seat filters, input rules or timing limits change.

With seed 42, 751 ms of silence puts Drab in control and clears a queued turn. The next tick sees `away`. Food staged above the head at (18,5) prompts Drab to plan up. After `back`, before a new press, main releases control with an empty queue and goes left to (17,5). The candidate follows Drab up to (18,4). A fresh perpendicular turn drops the next plan, enters that snake’s queue and steers on the following tick. Without staged food a control change can leave the direction unchanged.

- A heartbeat or jump release before `away` still reproduces the fault. An intervening healthy tick ends the quiet takeover and avoids it.
- Tab alone keeps Drab. An `away` and `back` between samples have no lasting effect. Silence alone starts takeover above 750 ms and allows return on a healthy tick or immediate turn.
- `net.js` refreshes the clock even on `back` and consumes keepalives and pongs. `fromFriend` checks presses before handback. The fixture distinguishes a legal queued turn from an invalid direction and `letgo`.

## Reproduce

Use Node 24.22.3 in a disposable clean checkout of the base. Set `proof` to this folder and run separately.

```sh
node "$proof/return-test.cjs"
git apply --check "$proof/return.patch"
git apply "$proof/return.patch"
node "$proof/return-test.cjs"
git apply --reverse --check "$proof/return.patch"
```

Main failed three of nine cases, all sampled overlaps. The candidate passed nine. The four quick suites (`scripts/test.sh rules online records sw`) passed on both trees with separate fresh temporary directories. The first sandboxed baseline attempt blocked a rules child process. The authorized rerun passed.

The fixture runs the host data callback, controller tick, engine and tick encoder with in-memory events, a supplied clock and stubbed display. No browser, live peer or transport timing was tested. Next, integrate the overlap into `tools/rules/32-online-replay.js`, which currently separates the absences, and verify visibility timing on two screens.
