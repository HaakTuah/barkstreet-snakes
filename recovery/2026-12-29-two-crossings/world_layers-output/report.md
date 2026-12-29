# Frame order at 626653aed2edf3842c4e19ae5f5fdf1189582b7c

**Keep the frame intact.** No product change or patch. In `render/world.js:45–91` the call list gives the painter’s order in one place. Splitting at the snake would separate the underlays from the overlays a reader must compare. A new shared helper, wrapper or per-frame closure would add cost to that reading. Compressing the list would make it harder to spot an insertion in the wrong place. I found no demonstrated fault in this scope.

## What a later drawing can cover

- Lines 26–45 prepare holes, update any deaths or corpses, cover the exposed bark during shake, place the static image in device pixels and switch to world scale at the same offset.
- Lines 50–65 put the cut and falling pieces before food and fire. The sky tint precedes the strike warning. Rainbow and any corpses follow the warning, so a change to their coverage could hide part of it. The bolt comes much later.
- Lines 66–76 put wrap edges, streaks, landing and spit guides beneath the snakes. Cheeks, flying mushrooms, portals and bent flags come afterward. The bridge design calls for the floor shadow under a span and a rider’s shadow on the span under the rider. The frame has **no separate shadow, span or rider calls**. The recorder can check how the single snake call sits among those cues. It cannot prove the internal drawing order or visibility.
- Lines 77–91 leave the player marker above weather, bolt and particles. Floaters, press cue, flash and woodpecker still come after it. These are overlap risks where pixels coincide. No occlusion is established by call order alone.

## Evidence

Run `node ../world_layers-output/check.mjs` from the pinned checkout with Node 24. The check reads only the frame function and runs its orchestration with inert stand-ins, synthetic time and fixed shake inputs. It asserts calls and arguments against a separately written list. It checks the canvas operations, shake offsets and random draws, and freezes the context against extra state writes including compositing. Callees do no drawing. There is no claim about pixels or state inside callees.

Node 24 passed the ordinary case, all cues with and without reduced motion and a muted flag in each combination, and the individual optional inputs including deaths without preexisting corpses and vice versa. Muting has no branch in this function. Reduced motion suppresses shake. Four in-memory negative controls failed as expected when swapping tint and strike, swapping marker and floaters, transposing shake offsets at world scale, or drawing corpses on the deaths condition.

Read the entry instructions and imports, other-builder guidance, security and privacy rules, core tools, bugs, cleaning, code shape, test and test-writing guides, the frame and its baseline entry, and the bridge and pit sections in design chapters 03 and 40. No game, renderer implementation, suite or gate ran. All holds remain.
