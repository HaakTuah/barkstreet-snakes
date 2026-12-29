# Bead generation and drawing · #843

Local candidate for `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Only `beadOf` and `drawBead` in `render/food.js` differ. The original baseline records 21 branch points apiece.

- A local helper selects each segment’s mark. The event still combines marks in order and reads the endpoint fills last. The helper lives for one bead generation, outside the frame loop.
- A private helper handles stroked marks. It initializes once with the drawing callback. The callback keeps its name, arity, lexical visibility, local disc helper, filled marks and final gloss. There are no new shared names or frame allocations. The enclosing initializer spans 56 lines, close to the 60-line mark.
- The rest of the file, including caching, callers and `drawFood`, is byte-identical. No test, selector, baseline or rule changes.

## Local evidence

With this patch alone applied to the base, pipe the prior file to the supplied script from the project root.

```sh
git show HEAD:render/food.js | node bead_pair.mjs
```

Node 24.22.3 matched 173 generation cases and 208 command traces at two sizes. Synthetic inputs covered defaults, empty and reversed spans, missing fills, changing persona keys, priority, merged marks, every drawing mark, unknown marks and malformed strings. The comparisons include ordered reads, exact strings, calls, arguments and written state. Seven in-memory changes were detected, covering crossed straps, endpoint selection, repeated reads, dash reset, alpha, arc angle and star scale. Syntax, whitespace, patch application and reversal passed. The scratch copy was restored.

## Integration limits

Only the two declarations ran against local stand-ins. Pixel output, timing, caching and game integration remain unverified. Independent project and structural checks and baseline reconciliation remain outstanding. The script checks all other source bytes, so use matching surrounding source for a combined comparison.

Readings covered the builder brief, required project and core instructions, cleaning and shape rules, issue #843, shared script scope, art and remains design, sprite costs, technical choices, tracked selectors and relevant render assertions.
