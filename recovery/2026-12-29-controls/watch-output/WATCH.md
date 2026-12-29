# Keep watching through the end of a duel

Offline investigation for #783 / #843 at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Proposal only.

## What changed boards

After the player's scripted death, the interim card appeared at 1350 ms. The duel ended at frame 3000.
The final was due at 3600. Main's shared secondary button chose its fallback from the new state while
the old label was still showing (`game/input.js` 435–440). The actual `start` and `newGame` in
`game/round.js` replaced the game, handed the new board to the renderer stub, nulled the pending
slot and showed countdown **3**. This demonstrates lost final presentation. Saved scores are untested.

| Supplied activation in ms | Main | Proposal |
| --- | --- | --- |
| Keep watching at 2500 while running | Hides the interim card | Same |
| No input, or a rapid run of presses from 1800 through 3300 | Original final once at 3600 | Same |
| Mouse at 3300 or 3599, or focused Enter at 3300 | New rivals board before the final | Keeps the interim visible, original final once at 3600 |
| Press 3300, click 3900 | Final shown and retained | Same |
| Press 3300, click 4200 with or without a mouse type on the click | Final shown, then a new rivals board | Retains that final |
| Fresh Watch rivals at 3900 or 4099 | Blocked | Same |
| Fresh Watch rivals at 4100 or 4200, or focused Enter at 3617 | New rivals board | Same |

`watch.patch` guards only the rivals fallback. A pending final takes priority as it does for unbuttoned
Enter. A pointer click needs a press on the same card. The settle check alone cannot distinguish a long
hold after the label changes. In the first 15 cases the pending guard alone still failed the long hold.
Checking only mouse-typed clicks then missed case 16. The proposed button listener uses card identity.
A positive-detail activation without a corresponding pointer press on the button can be refused.
The existing UI sound still runs on an otherwise accepted click. Explicit secondary actions run first.
Play again has the same meaning on both cards and stays separate.

Leaving the interim visible follows the untouched path. With the overlay visible, active last words
allow the final at 3600. Hiding it would expose the board and can delay the final. In the running
control with a hidden overlay, active words deferred the final until the first supplied inactive sample
(frame 5001, page stamp 5002). A nap above the interim returned to it. No timing values changed.

## Reproduce

Use a clean isolated checkout of the revision above with Node 24.22.3. Set `proof` to the directory
containing these two files and run from the checkout root. The first test intentionally exits 1
(11 pass, 5 fail). The second exits 0 (16 pass, 0 fail). Neither run skipped cases.

```sh
git rev-parse HEAD
git status --short
node "$proof/watch.mjs"
git apply --check "$proof/watch.patch"
git apply "$proof/watch.patch"
node "$proof/watch.mjs"
node --check game/input.js
git diff --check
git apply --reverse --check "$proof/watch.patch"
git apply --reverse "$proof/watch.patch"
git diff --exit-code
```

The seeded VM loads the game's normal engine scripts and complete controller files for core, round,
cards and input. It supplies deaths to `afterTick` with zero simulated ticks. Registered handlers receive
synthetic events including an Enter keydown followed by a supplied detail-zero click. Card objects,
frame decisions, board creation and countdown run as shipped. Clocks, elements, records, effects,
rendering, chatter and peripheral UI are doubles. No native targeting, focus, overlapping pointers,
touch delivery, storage or multiplayer is established. Existing test files stayed unchanged.

Before changes, `scripts/test.sh rules online records sw` hit a child-process EPERM in rules. The
other three passed. In a fresh temporary directory with child output permitted, all four passed.
No full suite, simulation or browser checks. Next verify actual press and release targeting, fresh
Enter activation and the visible-card choice when those checks are available.
