# Independent review of #843 chatter fitting

Stance: adversarial.

I found no blocking regression in the proposed extraction. The code keeps
the layout decisions and publication order. The result is suitable for
further verification. This review cannot clear the layout or project gates.

## One inherited accessibility concern

In the original `game/screen.js:180–190,212–216` and the proposed
`updateFold`, a phone can receive `role=button`, `tabindex=0` and
`aria-expanded=false` even at zero height. A later `none` result leaves
these values on the section. `style/panels.css:500` hides the children
only. The section may thus remain a keyboard stop with no visible panel.
Both versions reproduce the attributes. Switching chatter
off sets the log's hidden property and removes all three attributes.
Keep the existing behavior in this cleanup. Check keyboard focus and
spoken output separately on a phone with no room, including after a
resize from an open panel. The synthetic check establishes attributes
only. This is a nonblocking observation about the original behavior.

Job: unforeseen

## Evidence and limits

The patch leaves the direct children in `index.html:181–186` and the tap
selector in `game/input.js:285` intact. The selector matches the header or
log below the expanded-state attribute, including a false value. The
empty rest of the section stays outside that selector. Scroll, resize,
child-list and font hooks, the two possible fits in `fitColumn`, storage
and the setting key are unchanged. All helpers are local. By hand I
count 15 branch points in `fitLines`, exactly the configured default
limit, and fewer in the others. This is a reading of the rules, with no
gate result or baseline change.

From an unchanged checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`,
with the two output directories alongside it, use Node 24.22.3.

```sh
sha256sum ../chatter_fit-output/fit.patch
node ../fit_review-output/check.mjs
```

Reviewed patch digest
`835659954febdb8aff8dd22e540ce03b471d9f904a2a62521bc6cbb24b89533a`.
The check assembles just the named function from fixed line ranges and
verifies both function digests before their respective calls. Five fits
per version, one nested, matched 90 recorded events and all assertions.
These checks catch several plausible mistakes.

- Reading the initial strip padding too early opens the phone at 92.49.
  Full padding gives the intended threshold at 92.5 with the tolerance.
- Reusing the full inset below the newest line after switching to strip
  loses its one remaining row. The CSS mock reads the current fit on each
  access. The post-clamp rectangle must still fit at the exact boundary.
- A nested hidden fit replaces the child list while the outer fit sets
  the clamp. The outer fit must keep its own line snapshot and publish
  its strip after the nested off result. Both fade calls see matching
  public and internal state. This is an artificial synchronous callback
  that tests isolation. Actual observer scheduling remains untested.

The supplied probe was read as text. Its static padding values and
fixed child list leave the above cases untested. Existing layout probes
check real row slicing, taps and observer loops. No supplied script,
browser, game, suite, simulation or gate ran here. Font metrics, actual
ellipsis, event routing and focus remain unverified.

Read the project entry and imports, other-builder and reviewer guidance,
both review guides, security, input, user data, cleaning, shape and test
writing rules, public #843, relevant screen and game guidance, design
topics 13, 31 and 33, and the related source, styles and layout probes.
