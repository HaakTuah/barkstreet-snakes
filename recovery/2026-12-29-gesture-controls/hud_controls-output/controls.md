# HUD controls · #843

Local proposal on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No delivery or change to holds.

In game/hud.js, updateControls now asks swiping() whether to set the playing class. The only CSS use of html.playing in style/base.css disables page gestures during page-wide swipe steering. As the independent gesture reader pointed out, a canvas swipe can also start or resume solo play outside that window (game/input.js lines 98–100, 286 and 354). The call stays in the toggle argument, after the sound writes. It adds no global or allocation. By inspection this removes two branch points from 17. No shape measurement or baseline update was run.

The tradeoff is that updateControls now needs the existing swiping binding. The scripts already share names both ways (closeNote writes tabbed, input handlers call updateControls). In index.html the HUD script precedes input.js, which defines swiping before screen.js starts the controls. The worker cache includes both. A search of tools and scripts found no isolated invocation needing a new fixture. The news-starts test stubs updateControls and the lessons and online checks inspect source. A future standalone HUD caller would need the predicate. Reconsider this sharing if page-wide steering and page gesture suppression ever differ.

I left placeSteerHint and updateHud intact. Placement runs in the frame path and involves independent collision, fallback and sizing rules. I found no comparable reuse there.

## Evidence

From the pinned checkout, run this before applying the proposal and again after applying it with the output folder alongside the checkout.

```sh
git show HEAD:game/hud.js | node ../hud_controls-output/controls.mjs
```

Both runs on Node 24.22.3 matched 120 ordered traces and rejected four deliberate faults. Five phases, twelve flag combinations and fixed or changing state cover read order, method calls, button and class writes, accessibility values, changing sound results and the final calls. The faults alter countdown eligibility, mute reads, a voice attribute and the final call sequence. The probe extracts only updateControls and the candidate's existing swiping declaration, using synthetic stand-ins. No real page, game, rendering, timing, browser, project suite or formal verification. The trace comparison cannot establish device behavior or actual script loading. The revised proposal passed git apply --cached --check --whitespace=error against the clean pinned index. Applying the single hunk in memory and reversing it restored the original source byte for byte. Comparing the two proposed sources confirmed only the comment changed. The probe and executable code are unchanged.

## Readings

AGENTS.md and its imports, core/tools/other-builders.md, core/tasks/{tools,cleaning,code-shape,users-data}.md, the accessibility rules in core/kinds/screens.md, design topics 21, 31, 33, 42 and 45, issue #843, the HUD baseline and relevant control, startup, style and test references. No other bug or additional change proposed.
