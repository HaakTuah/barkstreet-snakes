# #783 host controller supplement

The handover's hello lead fits the host replay fixture. In the supplied late tree, `tools/rules/32-online-replay.js:28–29,48–72` lifts `fromFriend` and starts with both people already seated. Its room lacks `admit`, and the fixture omits `sendLobby` and `newGame`. Its press log cannot check a normal second player's admission or the board selected for a late arrival. Main's `tools/online-test.js:423,430–442` samples the hello shape without calling the host controller. Main's browser case in `tools/net-test.js:228–242` does cover an ordinary lobby join. This is a gap in the extracted replay's coverage, with no claim that hello never runs elsewhere.

Sequence `04-room-deal.patch` moves the late arrival's humans, rivals line and round ID to the host's per-board record. `06-chosen.patch` adds the chosen flag to the call. The intervening `05-lesson-memory.patch` touches no hello handler. Comparing main and the supplied late source through `startOnlineRound` shows the corresponding host changes. The two sources used here are identified below. The supplied late tree differs from the whole output tree listed against sequence 16 in `trees.tsv`. No equivalence of whole trees is inferred.

## Reproduce

Use an unchanged main checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, Node 24.22.3, and a local Git object store containing the supplied late tree. From the checkout, with the output directory next to it, run in Bash

```sh
set -eo pipefail
tree=be6fbc95ab053e0eecc34080ae73540c7a83a5b3
git -C ../banner-composition show "$tree":game/friends.js "$tree":game/round.js | node ../hello-output/hello.mjs
```

Replace the Git directory with the local source of that same tree if necessary. The script checks both concatenated file digests before using controller extracts. No archives, patches or test suites are executed by the script.

## Observed results

All six cases passed, with zero failures and zero skipped. Both sources produced these effects for one host and one invented joining friend.

| Join time | After admission, welcome, lobby and scores | Next board |
| --- | --- | --- |
| Lobby | Status notice. No round or go yet. | Friend plays in seat two. |
| Countdown | Toast and current round for the new spectator. No go yet. | Friend plays in seat two. |
| Running | Toast and current round for the new spectator, then go. | Friend plays in seat two. |

The current round remains host-only with three rivals, including a chosen last rival. The new lobby shows both people and two different rivals. The next board seats both people and drops that chosen seat. The old board's remembered beetle lesson and first blood flag stay with it. Starting a board reuses neither the prior record nor those flags. The test checks the exact board and humans array by identity, and checks the round ID, rival line and chosen value. Main reads chosen from the board in `online.js:135`. The late controller passes it explicitly at `game/friends.js:207,288`.

Each case uses a fresh Node VM with the inspected controller declarations for round creation, lobby composition, start and admission. The start card transfer and phase changes are staged. Engine, deal supply, time, presentation, record storage, room and encoder are synchronous stand-ins. The encoder records arguments only. No transport, real tick, guest decoding, lesson dispatch, hostile input or browser is exercised. The supplement does not replace any installed checks or grant review clearance.

The independent documentation correction and evidence are in `protocol.patch` and `protocol.md`.
