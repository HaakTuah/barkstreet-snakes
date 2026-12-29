# Host controls after #783 step 4

The earlier patch for main does not apply to assembled tree `0eb761c175dc26f2149529c333bbb2c4c8831304`. Its arrival snapshot uses different data. This separate patch changes only `game/friends.js` on that tree, from blob `24442d04d1c7041796959e01643de88b5d415fcf` to `58bcd476ac245465dd098f9b33e67ef00f55e294`. Applying with whitespace checks, comparing the result byte for byte and reversing passed.

The prefix through score sharing is byte-identical. The top-level declaration remains hoisted and contains the three helpers. On late arrival, the notification still precedes a single lookup by game in countdown or running, followed by the five-argument snapshot and send. Only running adds the go phase. Existing control gates, hand-back and plan order remain in place.

The declaration grew from 51 to 60 lines including nested functions. File cost is 77 bytes and nine lines (23 added, 14 removed). By hand, 39 branch points remain across the four functions. The outer function has 14, announceArrival 4 in 8 lines, handleControls 13 in 11 lines and applyPress 8 in 7 lines. This adds one local call for successful arrival or presence, two for accepted presses. No new global or mutable surface. No performance measurement or formal structure gate here.

On both versions, Node 24.22.3 passed the unchanged synthetic controls probe, 1,120 cases with 80 dispatched presses, 38 hand-backs, 24 plan sends and 80 presence updates. The isolated arrival tail passed eight cases covering lobby, countdown, running and over with chosen true and false. It checks the key, exact argument identities, sequence and payloads through stubs. No live transport, admission, engine, gameplay, project tests or security clearance.

Use a disposable directory holding the assembled game/friends.js and the two evidence directories as siblings of that directory.

```sh
set -e
d=../dispatch_round-output
test "$(git hash-object game/friends.js)" = 24442d04d1c7041796959e01643de88b5d415fcf
node ../host_dispatch-output/presses.mjs
node "$d/arrival.mjs"
git apply --check --whitespace=error "$d/fromFriend.patch"
git apply "$d/fromFriend.patch"
test "$(git hash-object game/friends.js)" = 58bcd476ac245465dd098f9b33e67ef00f55e294
node --check game/friends.js
node ../host_dispatch-output/presses.mjs
node "$d/arrival.mjs"
sed -n '/^function fromFriend(/,/^}/p' game/friends.js | wc -l
git apply -R "$d/fromFriend.patch"
test "$(git hash-object game/friends.js)" = 24442d04d1c7041796959e01643de88b5d415fcf
```
