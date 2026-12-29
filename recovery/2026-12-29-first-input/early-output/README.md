# #763 · First input before board setup

At `626653aed2edf3842c4e19ae5f5fdf1189582b7c` Play can look available before its listener exists. Once attached, that listener can throw while waiting for the board. A touch that spans setup can reach whichever action owns the button at release. These findings concern event handling. There is no launch time measurement here.

## Evidence

| When the event is delivered | Result in the fixture | Relevant source |
| --- | --- | --- |
| Before the input listener | Initial Play has no hidden or disabled attribute. The click and Enter leave no pending action. | `index.html` 142, 381–384 |
| Listener attached, no board | Mouse click, touch tap, Enter, R, focused Enter and Tab then Space with modeled native activations hit undefined `theGame.withPlayer`. | `game/input.js` 178–232, 365–384, 417–434 and `game/round.js` 77–84 |
| Same interval | ArrowUp, physical W, direct canvas swipe and window blur hit undefined `theGame.snakes`. Repeated Enter and ArrowUp stay idle. | `game/core.js` 214, 242–247 and `game/input.js` 210–214, 334–357, 532–536 |
| Guide key G | Before book.js the handler lacks openRecords. After book.js it unhides records before failing on keepAwake, supplied by screen.js. | `game/input.js` 235, `game/book.js` 12–22, `game/screen.js` 287 |
| Touch begins before setup and ends afterward | With the same hit, release clicks the stored button. The fixture observed one countdown beat, or one room action if the same button has changed owners. A canvas move after board creation can steer and call Go. | `game/input.js` 278–295, 365–384, 429–434 and `game/friends.js` 105–116 |
| Fresh input with a stub board | Each Play activation reaches countdown once. Repeats do not skip it. Directions call turn then Go. Ready blur stays idle. A lobby click uses its own action. | `game/round.js` 77–103 and `game/input.js` 84–102, 429–434 |

The initial state string already says ready while the board is undefined. `game/screen.js` 362–370 builds the board and displays the normal card. The startup calls at 408–412 can then hand control to a room. The room also owns disabling and restoring its primary button during hosting (`game/friends.js` 128, 149).

## Recommendation

Withhold Play until the board exists and show a loading message. Reject game input before acquiring touch state or invoking actions. Keep shortcuts, focus and repeat handling intact afterward. Avoid queuing early presses or resetting the primary button after room handoff. The recovered `12-other-heads.patch` already describes this approach for #885, including a delayed-script check. I read those contexts as text only. A second patch against this base would duplicate that work. No change to #885, startup, tests or project files is proposed here.

## Reproduction and limits

From a trusted checkout of the pinned base, run `node ../early-output/first-input.mjs` with the evidence folder beside the checkout. The fixture checks file hashes before running selected controller excerpts. `observations.txt` records the Node 24.22.3 result. The script asserts the base faults as well as the comparison cases. Success confirms reproduction.

Event order is scripted. The board, focus, hit target, room action, sound, timers and subsequent play effects are stubs. Focused-key activation is modeled explicitly. A direct canvas event tests the handler only, since the initial overlay covers the board (`style/panels.css` 6–17). A repurposed button must still be under the release point for the room case. Neither physical reachability nor frequency is established. No room was opened.

The reading helper selected builder, Codex, screen, game and test rules. I also read the floor, input and project security rules and the first-start budget in `docs/design/45-performance.md`. Only the isolated fixture and its syntax were checked. No page, actual startup, saved data, project suite, simulation, browser, timing run or CI was used. This evidence does not establish the 2.5 s budget, movement on the first tick, behavior of a recovered revision or review clearance.
