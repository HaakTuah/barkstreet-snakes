# Second review of the phone fold control

Stance: adversarial.

**The two-pass focus regression is fixed. Hold the patch for the two new
global declarations.** No further blocking behavior change found.

## Blocking finding

`fix.patch:24,31` declares `setChatterButton` and `refitChatter` at script
scope. This is a classic script already declaring multiple names. Each
top-level const counts even though it need not be a window property.
Neither name is covered in `checks/shape-baseline.json:2055–2095` or
elsewhere in that baseline. See `core/scripts/shape-readers.mjs:160–182`
and `core/scripts/shape-survey.mjs:311–316`. The prior branch growth is
gone, but a branch count alone misses these two additions. Scope the
helpers and their observer registrations privately, for example in a
closure exposing the existing `fitColumn` entry. All external calls I
found use that entry. This is a source finding. No shape gate ran.

Rule: core/tasks/code-shape.md, Never worse

Job: unchecked rule

## Focus, scroll and callback order

- `fix.patch:40–60` preserves both help conditions and short-circuit
  order. A squeezed help row skips the speed check and gets one more
  pass. Otherwise only visible speed controls with an enabled log and
  no room trigger a retry. The last pass supplies the fold decision.
  The controlled 7.68 to 66 px case retains focus and never removes
  tabindex on its way from none to strip. The observed section stays
  measurable because only the children are hidden.
- The viewport resize and font loading-done paths use the column fit,
  as do the control, HUD and input paths. The separate box, child-list
  and font-ready callbacks ignore their arguments and finalize the
  single fit. A font set cannot change the choice. `chatter/talk.js:169–173`
  also observes data-fit for log placement. Its callback reads geometry
  after synchronous changes. None of the observed attribute changes
  enqueue a child-list mutation. No new resize feedback path is apparent.
- Each pass publishes data-fit and internal fit before fade. On crossing
  from phone to desktop, the previous role, tab stop and expanded state
  may still be present during fade. The new code clears them on return.
  The current fade reads scroll, fit and geometry, and the extra padding
  selector applies only at phone widths. The desktop scrolling range in
  `style/beside.css:58–69` starts at 480 px. The independent case retains
  all seven lines. An off log also loses the attributes on return.
- A focused section requests blur on a final enabled phone none only.
  A different active element, including a dialog control, is left alone.
  The picker and book make main inert. A book closed after its original
  opener has lost tabindex may have no focusable return target
  (`game/book.js:20–40`). Verify that case in a browser. Off and rotation
  do not request blur. Browser effects of tabindex removal remain open.
- Separate callbacks can still produce a blur if a standalone fit sees
  none and a later column fit restores the strip. The mock demonstrates
  that ordering, without establishing that a browser delivers it during
  a particular interaction. It is distinct from the corrected two passes
  inside one call. The existing keyboard repeat and bubbling issue is
  untouched.

## Independent evidence

With sibling output directories and an unchanged main checkout at
`626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run from its root using
Node 24.22.3.

```sh
sha256sum ../chatter_access2-output/fix.patch
git apply --check ../chatter_access2-output/fix.patch
node ../chatter_access_review2-output/check.mjs
```

Patch digest `deb40f1aa7d8953ef22d86ab3683ff294c6b1d562e913c4bff7db870126f2d5a`.
Applicability and all independent assertions passed. The probe checks
the exact digest of the four reviewed functions and uses mock calls,
geometry, scrolling and focus. It does not install observers. The supplied
probe and report were read as text. No supplied code beyond the isolated
reviewed functions, game, browser, suites or gates ran. No actual assistive
output, focus restoration, layout or event delivery was measured.

Earlier project, safety, review, shape, design and test readings apply.
Rechecked the caller paths, observer targets, styles, dialog handling
and the reader for script globals. The earlier evidence remains separate.
