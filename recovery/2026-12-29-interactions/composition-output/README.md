# Keep watching across #783, #915 and #916

The controller fault is already present at main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Neither extraction changed the five failures, the other eleven outcomes or the observed timing and round association.

Using Node 24.22.3, run `node <path-to-watch.mjs>` from the clean main clone. Use the recovery README at `cbf51b18c4ef237f22c39194afbc9c17731d38c7`, directory `recovery/2026-12-27`. I checked the manifest entries and matched every input and output in `sequence/trees.tsv` from 00 through 10 in an isolated reconstruction. At each row below I ran both the original fixture and the variant from the checkout root. Each run used fresh synthetic boards and ended with five assertion failures, zero skipped. The same cases and actual/expected differences appeared in all seven runs including main.

| Through | Tree | Added |
| --- | --- | --- |
| 08 | `0656ffbe53e4b14db5378ad6fb10980ec0307a1e` | #783 step 4 |
| 09 | `bf66d0cb998f5d794cc23d3ddb7befdb5fd67c51` | #915 frame |
| 10 | `35c0c4e84b5bd605e4f4689b2357a07c657d1b46` | #916 card |

For these three trees only, apply `round-setup.patch` to a private copy of `watch.mjs` (SHA-256 `08e01cd506ad43613e913d88df16adf45dfd7cd1a84226ba5055547cef260b9b`). The variant I ran has SHA-256 `6ddaae0dfae6f2425389fc26da4ab24d976b51701ce3b48cc3ef40e04a296d94`. #783 moved spent and went to the round map. The variant initializes those flags there and adds identity assertions. It keeps every original event, timestamp and expectation.

## What changes boards

- At 1350 ms the death card says Keep watching. At 3000 ms the round ends. The visible card still offers Keep watching while the final waits until 3600. Mouse and keyboard at 3300 and mouse at 3599 each begin a new rivals countdown with label 3 and no pending final. The old stamp remains 1350 and zero bubbles clear.
- Holding from 3300 to 4200 with or without a click pointer type also begins that countdown. The original final was delivered first at 3600, with one clear. A fresh pointer at 4099 is blocked and one at 4100 starts. Keyboard on the final works at 3617. With the overlay hidden and last words active, delivery waits for expiry and stamps page time 5002 on frame 5001.
- In step 10, `game/round.js:267–295` sets over before the final appears. `game/input.js:395–439` dispatches by state at click and permits a long hold after the settling and mash windows. `start` and `newGame` in `game/round.js:14–38,82–96` replace the board and clear pending. #915 preserves the deadline, visibility check and page-clock stamp in `game/core.js:341–342,389–395`. #916 still reuses the same button and updates actions in `game/cards.js:10–17,48–61`.
- The death card and queued final both reference the original board's round and third-place result. Delivery retains the exact final object. A replacement gets a distinct round and the original map association survives while the fixture holds the board. Record writes are stubs. This does not prove persistence, name entry, real focus or browser timing.

For an input-only fix, repeat these cases plus the overlapping cancelled-touch regression on main and on the verified step 10 composition, each with its own flag setup. Check that the stale release cannot launch rivals and a fresh activation can. Split back to 08 and 09 if the two results diverge or the fix changes frame or card behavior. This replay covers the interaction only. No candidate fix was run here.
