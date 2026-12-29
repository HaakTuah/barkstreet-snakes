# Keep watching when the duel ends

Offline proposal for #783 / #843. Apply `watch3.patch` alone to
`626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Only `game/input.js` changes.

The button can still say **Keep watching** after the controller enters the over state.
Choosing a new round from that state alone loses the pending result. The existing
`cardComing()` guard keeps that result first. Leaving the card visible follows the
untouched path. A press on the old card cannot turn into **Watch rivals** on release.

Only the button registers starts and chord changes. The document sees releases and
cancellations so a lift elsewhere also ends the press. A numbered pointer must release
its own press on this button. Each primary release replaces the previous one, including
an ineligible release. The next button click consumes it. Supplied type and ID must
match. An older MouseEvent with neither can follow a pen as well as a mouse. No timer,
device-specific history or assumed mouse fallback. Splitting the DOM button would also
affect card focus and references in the Hall of Fame, and cannot alone guard a pending
card whose old button is still visible.

The click still passes through `cardSettled`. On a final, an implicit pointer action
also has to begin after settling, as specified in `docs/design/40-powers-and-moves.md`
(500 ms). This closes an additional gap for a long hold begun just before the boundary.
Explicit secondaries retain priority. Detail-zero clicks, including the tap accepted
by `endSwipe`, need no pointer record. The swipe, mouse mash, keyboard, primary and
pause handlers are unchanged.

| Node 24.22.3 controller checks | Main | Revision 2, prior evidence | Proposal |
| --- | --- | --- | --- |
| Same 35 supplied cases | 18 pass, 17 fail | 34 pass, 1 fail | 35 pass, 0 fail |
| Six added cases | 3 pass, 3 fail | Not run | 6 pass, 0 fail |

No skipped cases in these runs. The additional cases supply pointerdown, mousedown,
pointerup, mouseup and an untyped positive-detail click. The final appeared at 3600 ms.
Mouse and pen presses at 4099 released at 4600 were rejected, then fresh immediate
presses worked. Both presses at 4100 worked. A stale pen release followed by an
immediate fresh tap and a first-eligible touch tap also behaved as intended.

## Limits

This assumes ordinary release followed by click. Two interleaved releases with a
delayed untyped click cannot say which device generated that click. An intervening
release may displace an identified click's record too. An unnumbered down in the
original fixture can be followed directly by its click, with no independent proof
of lift. A positive-detail click alone is insufficient. These doubles exercise real
controller handlers, with synthetic routing, time and focus. They cannot establish
native event order, focus, physical targeting, capture, keyboard defaults, assistive
technology or touch suppression in a browser. No browser, full suite, simulation,
storage or peer verification. Existing pre-change quick checks reused.

## Reproduce

From a clean checkout with the four evidence directories beside it, run individually.
The two baseline runs return 1. The patched runs return 0. Forward and reverse
application, JavaScript syntax and whitespace were checked. The scratch checkout
was left clean.

```sh
git rev-parse HEAD
git status --short
cat ../watch-output/watch.mjs ../watch2-output/contacts.mjs ../button-reader-output/legacy-pen.mjs | node --input-type=module
cat ../watch-output/watch.mjs ../watch2-output/contacts.mjs ../button-reader-output/legacy-pen.mjs ../watch3-output/boundary.mjs | node --input-type=module
git apply --check ../watch3-output/watch3.patch
git apply ../watch3-output/watch3.patch
cat ../watch-output/watch.mjs ../watch2-output/contacts.mjs ../button-reader-output/legacy-pen.mjs | node --input-type=module
cat ../watch-output/watch.mjs ../watch2-output/contacts.mjs ../button-reader-output/legacy-pen.mjs ../watch3-output/boundary.mjs | node --input-type=module
node --check game/input.js
git diff --check
git apply --reverse --check ../watch3-output/watch3.patch
git apply --reverse ../watch3-output/watch3.patch
git diff --exit-code
```
