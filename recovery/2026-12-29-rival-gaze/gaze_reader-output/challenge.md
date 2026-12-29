# Independent challenge of gaze target selection

I found no blocking selection regression in the proposed cleanup against main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. This is a focused adversarial reading of the selector only. All holds remain.

## What a glance can tell a player

In the same synthetic position, the nearer of two heads was the identical returned object both with a matching remembered target and with no remembered target. A farther live remembered head won over the nearer head. A player could reasonably read pursuit into either glance. The selector gives the eye code a point, with no information about why it picked it. Several points can also lie on the same ray. No conclusion about intended movement, player perception or how clearly the eyes communicate follows from this check.

## Findings by candidate line in render/gaze.js

- **Lines 13–14 and 30, pre-existing design discrepancy.** With a live head nearby and nothing eligible to eat, player, Gobbler and Drab return null. This includes an ordinary mushroom and food on the observer's cell. The unqueued eye code then aims forward. The general fallback in design 03, “What each snake looks at”, overstates the current behavior. Retain the early return for equivalence. If clarifying the comment, “straight ahead if no food qualifies” is more precise. Applying a common head fallback to those three would introduce a new cue.
- **Lines 15–35.** A missing or dead remembered target falls back to a live head, with Colonist's site ahead of that fallback. A direct remembered head can occupy the observer's cell. Wildcard also keeps a coincident spot. These cases bypass the distance filter. A coincident point yields a zero direction in the unchanged eye code. The same behavior exists on main.
- **Lines 38–58.** The first eligible object wins a squared-distance tie. Reversing distinct tied objects reverses the choice. The selector ignores dead, absent and coincident head cells in a nearest search. Length seven fails the tail threshold, eight qualifies. The new length comparison is equivalent for array lengths. The bound exceeds the largest squared distance on the 24-cell board. These conclusions assume ordinary stable coordinates and array bodies.
- **Lines 43–55.** There is still one traversal per nearest request. Star can scan food then snakes and Creeper can scan snakes twice. No new sort, materialized list or candidate object. The merged loop checks the category per item and reuses coordinate differences. Actual speed is unmeasured.
- **Lines 65–78.** The eye update is byte-identical. A queued direction bypasses focus selection and uses stronger easing. It leaves the previous near value intact. This was checked by inspection and source equality only. No input handling, renderer or display was run.

## Evidence and limits

The scratch check made 89 independent expected-result assertions per version, all passed on Node 24.22.3. It used only the selector functions, frozen invented records and a stand-in id lookup. Wildcard used its existing spot. Neither the lookup implementation nor random draw behavior was tested. This check does not substitute for product tests or a visual review.

From the isolated checkout, the patch passed git apply --check. Reproduce the inert check with

```sh
patch --silent --fuzz=0 --output=- render/gaze.js < ../gaze_target-output/fix.patch | node ../gaze_reader-output/check.mjs
```

The check pins both input digests. No product files changed. Readings covered AGENTS and its imports, the other-builders and reviewer guides, both review guidelines, SECURITY, tools, bugs, cleaning, relevant test and code-shape guidance, DESIGN's character entry and its faces and gaze sections, render/gaze.js and the patch, plus relevant references in render/core.js and tuning.js.
