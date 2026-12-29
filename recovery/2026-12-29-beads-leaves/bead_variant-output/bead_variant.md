# Direct bead callback · #843

Prefer this local alternative on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Use it alone. It includes the prior `beadOf` cleanup. Only the two named declarations change, leaving `drawFood`, cache access, callers, selectors and baselines intact.

## Coverage and cost

- The top-level `const drawBead = (g, v) => {` declaration remains directly visible to the markup selector. The helper is private. No new shared name or callback property is needed.
- The rim and base now spell out their three drawing calls each. This trades two uses of the local disc helper for a direct callback with no extra function creation. Spots and dots create the original disc helper. Stars and diamonds create neither helper. Only the remaining branch creates and calls the stroke helper, including for empty, ghost and unknown marks. Its parameters carry the drawing state, so it captures no per-call values.
- The original made one helper per callback. This version makes at most one, with no persistent helper or new frame work. Sprite and guide cache hits still bypass the callback. Each newly generated bead also uses the prior event-only segment helper. No runtime or allocation measurements were made.

## Focused checks

Node 24.22.3 matched 173 generation cases and 208 command traces with local stand-ins, and detected all seven deliberate changes. With the tracked markup selector definitions, both base and candidate registered the direct arrow and caught a synthetic name returned into markup. A wrapper control hid each return as expected. The synthetic source was only parsed. Syntax, whitespace, clean patch application and reversal passed. The scratch copy was restored.

From the base checkout with only this patch applied, supply the scripts by their location.

```sh
git show HEAD:render/food.js | node bead_pair.mjs
git show HEAD:render/food.js | node --expose-internals bead_variant.mjs
```

The first command reuses the existing behavior probe. Independent project checks and baseline reconciliation remain outstanding. No image, frame, game or integrated cache test ran.
