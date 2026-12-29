# Third review of chatter focus

Stance: adversarial.

**Both earlier blockers are resolved.** I found no new blocker in the
revised diff. One callback can still remove focus before a later callback
restores the panel. The proposal identifies that limitation. The evidence
supports a decision per completed fit and does not establish continuity
through a browser rendering cycle.

## Bindings and callers

- `fix.patch:42–66` initializes the existing `fitColumn` once. Both new
  const declarations are nested. They were inaccessible to a second
  script in the same context. The shared-name readers in
  `core/scripts/code-shape-readers.mjs:129–141` and
  `core/scripts/shape-readers.mjs:168–182` use top-level depth.
  The original function keeps 28 branches in 42 lines by source count.
  The private wrapper and returned callback are small and measured
  separately. No project gate ran.
- `fitChatter` remains a script binding but now returns fold eligibility
  and leaves final button cleanup to its caller. Calling it alone could
  leave stale attributes. The shipped paths use the private wrapper or
  `fitColumn`. The column callback still accepts no required arguments
  and returns undefined. Its inferred function name changes because the
  initializer returns an anonymous arrow. I found no consumer of that
  name, no direct caller outside the block and no debug API for the
  sizing function. Repeated game setup at `game/screen.js:362–369,405–422`
  does not recreate the initializer. This last point is a source reading.
- Box, child-list and font-ready callbacks are established before the
  resize and loading-done handlers. The shared standalone callback
  ignores the event or resolved value. Repeated loading-done callbacks
  use the same column handler. The initializer adds no readiness loop.

## Focus boundary

A folded, focused phone strip with 66 px of room can temporarily have
7.68 px while help wraps. A 300 px item in 278 px triggers the retry.
In one column call, none then strip retains focus without transient
tabindex removal. Real Promise delivery in Node with controlled mock
geometry also gives a counterexample across separate calls.

| Order after help wraps | Fits including initial setup | Explicit blur requests |
| --- | ---: | ---: |
| Resize before the ready reaction | 10 | 0 |
| Ready reaction before resize | 10 | 1 |
| Font API absent | 5 | 0 |

The ready reaction can see none before the column hides the help. In
that order the strip returns but the fake focus stays lost. Calling
resolve twice gives one reaction. Each font-enabled case also runs two
loading-done callbacks, then the child-list and box callbacks. All three
end with a folded phone button. These orders do not predict a browser's
event delivery. Check actual font and resize order on an already focused
panel before claiming persistence across callbacks.

As in the second proposal, the previous button attributes can survive
through synchronous fade until the final update. Off and nonphone paths
remove them without requesting blur. The resize observer still watches
the section, and the log observer only direct child-list changes. No
added observer for button attributes, new scroll policy or unrelated
focus target was found. Real tab order, dialog return, accessibility
output and keyboard propagation remain untested.

## Reproduction

With sibling output directories and a clean checkout of
`626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run from its root using
Node 24.22.3.

```sh
sha256sum ../chatter_access3-output/fix.patch
git apply --check ../chatter_access3-output/fix.patch
node ../chatter_access_review3-output/check.mjs
```

Patch digest `8dc20eaefaa2fc1abc3c6de342179eed4d9ef7cd97e2129799f2e852dfab532d`.
Applicability and the independent assertions passed. The probe verifies
the digest of the isolated sizing functions and registrations before
running them with synthetic objects. It explicitly expects the loss in
the second order. No supplied probe, game, browser, suite or gate ran.
The previous review readings apply. Rechecked the third diff, report
and probe as text, sizing callers, script readers and initialization.
The source checkout and prior evidence remain unchanged.
