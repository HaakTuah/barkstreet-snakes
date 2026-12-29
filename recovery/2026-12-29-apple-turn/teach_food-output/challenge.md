# Can I see the apple before turning?

**Blocking for the hunger bubble.** With the two supplied patches on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, `game/lessons.js:59–67` offers an empty avoidance list. In `chatter/talk.js:327–342`, a pending turn protects the north tile only after the player has chosen it. At the starvation deadline that tile can hold the only saving apple.

Job: asked

Run `node ../teach_food-output/check.mjs` from the combined checkout with Node 24.22.3. The last assertion failed for three immediate-apple cases. All control assertions ran first and passed. The check calls the patched lesson and bubble layout with fixed cell centers and a synthetic 124 × 36 CSS px box. It compares the offered options with an empty list and with the apple supplied to the same layout. No rendering, real input, sound output, storage or round simulation was used.

## Before and after pressing Up

Head (9,10), facing east, length three. With the apple at (9,9), the unmodified offer and the explicit empty list gave identical results.

| Board side | Empty, no turn | Empty, Up queued | Apple reserved, both states |
| --- | --- | --- | --- |
| 360 px | Above, covers 15 × 5 px of a 15 × 15 tile | Left, clear | Below, clear |
| 720 px | Above, covers 30 × 17 px of a 30 × 30 tile, including its center | Left, clear | Below, clear |

On the smaller board the box spans x 81–205 and y 104–140, over the tile starting at y 135. It also covers the entire tile two north at (9,8) in a separate earlier warning. The latter tests visibility only. The background is 95% opaque and the CSS triangle extends beyond the measured box (`style/panels.css:358–385`). These are rectangle intersections. They do not establish how much of a sprite or its details a player sees.

## Which cells matter?

- Protect current orthogonally adjacent ordinary apples, including the unpressed side turns. Keep the head, forward and queued cells protected. Use current food at layout, since a held lesson keeps its first options and the board changes. Prefer keeping nearby apples clear as space allows.
- At (9,21) east on a 360 px board, protecting (9,20) leaves the left side free, 7 px short of that tile. Also reserving (8,20) hides the cue. Give the immediate apple priority over the farther one if both cannot fit.
- At (8,21) east with (8,20) protected, all four sides fail before and after Up. Leave the lesson pending and the apple clear. The check observed no log or spent lesson, then a clear box and one log on resizing to 720. Empty avoidance instead overlaps the tile, spends the cue, then hides it on Up.

`engine/core.js:129` stores food in `game.food`. `engine/step.js:28–38,345–350,365–372` checks eating before resolving starvation and also puts beads in that collection. The ordinary apple is described in `game/lessons.js:221`. The independent action check recorded Up saving this snake and straight losing it on the same deadline. This placement check uses that result without replaying the engine. No route, reaction window, sprite visibility or benefit from any other item is assumed. Design 30 asks that the line keep off its subject. Here the food a player can choose immediately is the relevant subject.
