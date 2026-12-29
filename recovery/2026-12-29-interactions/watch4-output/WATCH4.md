# Keep watching through a run of presses

Local candidate for #783 / #843. Apply only `watch4.patch` to
`626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It changes `game/input.js` alone.

The final appeared at 3600 ms. A mouse press at 4099 began too early.
Another press 349 ms later still belonged to that run. Waiting until 4900 to
lift let the click-time guard expire. The new listener runs on the document
after `mousePress`, so `mashedOnCard` already knows the run at press time.
The late lift now preserves the final. At a gap of 350 ms the new run starts rivals.
The existing `cardSettled` click check, swipe handling and explicit callbacks remain.

| Same 43 controller cases, Node 24.22.3 | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Main | 22 | 21 | 0 |
| Revision 3 | 42 | 1 | 0 |
| This patch | 43 | 0 | 0 |

The button's state and handlers live inside one lexical block. A separate VM check
found none of its four bindings visible from a subsequent script or on the global
object. Syntax, whitespace, forward and reverse application passed. No changes to
checks, limits or baselines. The checkout was left clean.

The pointer guard requires a settled final and a matching release. A click with
neither ID nor type can follow a mouse or pen. It uses the latest eligible release
until consumed or displaced. An unnumbered press can be followed directly by a
click in the supplied fixture. Reordering releases and delayed untyped clicks
can lose their association. These are simulated events. Native input order,
capture, targeting, focus and assistive activation still need browser verification.

Run the same command from the checkout before and after applying the patch.

```sh
cat ../watch-output/watch.mjs ../watch2-output/contacts.mjs ../button-reader-output/legacy-pen.mjs ../watch3-output/boundary.mjs ../button-reader-output/mash.mjs | node --input-type=module
```
