# #783 solo controller rehearsal

`minimal.patch` changes only `game/input.js` on tree `0eb761c175dc26f2149529c333bbb2c4c8831304`.
The keyboard edit stays inside the existing board check. The mouse guard stays ahead of chord handling.
The keyboard indentation and patch context account for the differences from the earlier minimal proposal.
The round flags stay in `newGame.rounds`. The separate `power.held` map stores the latest accepted solo source per board.

Node 24.22.3 matched 65 synthetic hold probes and two controls. During wake, each key, mouse and touch lift dispatched once for its own hold. Across 12 ordered pairs a simulated flight refusal left the first press in control. Two accepted requests left the second in control, a provisional choice. The fixture checks an immutable charge of two and the arming marker. A non-wake countdown rejected releases even with a source marker. With no board in ready state, the sampled events triggered no player lookup, unlock, swipe or power.

**Open objections reproduced.** After a mouse cancellation without blur, a later off-board click still released once in pause or wake. A touch held on the previous board released a newer mouse hold in pause but had no effect during wake. A delayed hold from that touch first processed on the replacement board could request a jump there and release it during wake. Neither issue is fixed. See the earlier release reader's evidence.

Only the pinned excerpts ran. The round flag initializer, pause and resume came from the rehearsal. Player lookup, event delivery, clocks and power dispatch used stand-ins. Actual charge use, flight, browser reachability and likelihood remain unverified. No engine, game, peer or repository suites ran. All holds remain. No clearance.

## Reproduce

From this evidence directory with the rehearsal repository available as a sibling, use Bash and a fresh scratch directory.

```sh
set -eo pipefail
tree=0eb761c175dc26f2149529c333bbb2c4c8831304
scratch=$(mktemp -d)
mkdir "$scratch/game"
for f in input round; do
  git -C ../rounds-joined show "$tree:game/$f.js" > "$scratch/game/$f.js"
done
patch --batch --fuzz=0 -s -p1 -d "$scratch" < minimal.patch
node --check "$scratch/game/input.js"
(cd "$scratch" && node "$OLDPWD/check.mjs" < game/input.js | node --input-type=module)
```
