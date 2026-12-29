Challenged 2026-12-29

I found no drawing change. I checked the applied diff against the supplied patch and compared the moved statements with comments and line formatting removed. The base fill and canopy, grain, edges, moss, dot helper and return match. The dot closure moves later, before its sole uses in moss. Both named steps share the original context and random stream, so editing the grain still affects the moss if it changes the draw count. Each build adds two local function declarations and two calls. Allocation and speed are unmeasured.

The builder’s generator matches render/core.js:84. GRID 24 and CELL 32 give 768 units. Seeds from 1 through 2,147,483,645 come from setup or idle preparation. Zero is synthetic. The builder observes the requested layer size. At synthetic scale 0.67 this is 514.56, which makeLayer rounds up to 515.

I loaded each complete render/core.js in a separate Node 24.22.3 VM with an inert canvas substitute and global random calls disabled. Each used the real makeLayer and seededRnd. A changed default seed of 424242 at the 2048-pixel cap and that same explicit seed against default 7 at scale 0.67 gave the expected dimensions, scale and returned object. All 24,433 subsequent operations matched across calls and versions, including stalks. Reproduce on the inspected patch in Bash with the fixture at the checkout root.

```bash
node layer.mjs <(git show HEAD:render/core.js) render/core.js
```

By source, resetStatic builds only when sized and missing bark. Resize invalidates it, makeNext can prepare it, and setup reuses a matching scale. The frame draws the cached static layer. The split lets readers follow that layer’s paint order or inspect one detail separately. The 23 outer branch points redistribute as 3, 8 and 12. Nested clump still has its separately counted loop. The enclosing span remains 138 lines against a 60-line mark. The old baseline still allows 23 outer branches, so the gain is not locked in. No cache execution, pixels, gameplay, suites or formal clearance.
