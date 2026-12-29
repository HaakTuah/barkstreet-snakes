# Local #843 candidate for fromFriend

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The declaration and admission path through score sharing stay in place. Three nested functions separate arrival notices and the spectator snapshot, presence and press eligibility, and accepted press effects. The round guard returns early outside countdown and running. Press conditions and call order are unchanged. Existing declaration-based replay extraction includes all three functions. There is no new global or dispatch table. The queued #783 work remains separate.

Cost is nine extra lines overall (22 added and 13 removed). The outer declaration is exactly 60 lines. Arrival and presence add one local call, accepted presses two. No runtime cost measured. A first split passed the initial 840 controls and three arrival cases but spanned 61 lines. The early return reduces nesting and brings this to 60.

Before and after, Node 24.22.3 passed 1,120 synthetic handler cases. Each checks the return, the seat receiving the call, presence state and ordered calls with arguments. Across lobby, countdown, running and over, 80 presses dispatched, 38 handed back control, 24 refreshed plans and 80 updated presence. The cases vary hosting, whether a plan was sent, seat condition and all four turn and swipe directions and powers. Four separate checks of the isolated post-admission tail covered lobby status, round notifications, the running phase and the end of a round. These use stubs. They do not exercise admission, replay, transport or any game round. No project suites, structure gate, baseline edits or formal clearance here.

Run in a fresh, clean, disposable checkout at that base with this directory beside it.

```sh
set -e
test "$(git rev-parse HEAD)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
test -z "$(git status --short)"
d=../host_dispatch-output
node "$d/presses.mjs"
node "$d/arrival.mjs"
git apply --check "$d/fromFriend.patch"
git apply "$d/fromFriend.patch"
node --check game/friends.js
node "$d/presses.mjs"
node "$d/arrival.mjs"
git diff --check
git apply -R "$d/fromFriend.patch"
git status --short
```
