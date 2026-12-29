# Direct bead callback review

Stance: adversarial.

**The revised arrow resolves the earlier coverage concern.** I found no new blocker in this revision. Use the second patch alone. It includes the same segment change.

## Callback and cost

The top-level two-argument arrow keeps its binding, inferred name and identity. Both cache paths still return before drawing on a hit. Guide pictures use the same callback, including twice on a new cut icon. The callback returns no value.

On a miss the original callback created one disc helper closing over the target. The revised spots and dots do the same. Stars and diamonds create neither helper. Other marks, including empty guide marks, create and call one stroke helper even when there is nothing to stroke. It accepts all four local values as parameters and only refers outside them to the shared angle constant. The disc still captures the target on its branch. No helper escapes. The event-only segment helper still closes over the subject, look and wildcard flag for each generated bead. These are source-level counts. They establish neither heap allocation nor timing.

The inline rim now calculates its radius after starting the path and looking up the arc method. The original computed it before starting the path. Both operands are primitive numbers derived from the constant in `render/core.js:76`, so that arithmetic cannot trigger another observable read. The order of target operations, angle reads, outline, markings, dash reset and gloss stands.

## Checks and limits

- At `tools/markup-test.js:46–50,59–63`, both top-level arrows enter the function index. The new probe uses the tracked selector definitions, separately checks registration and the resulting diagnostic, and exercises an unregistered control. Its simulated source is parsed only. It would also pass if both inputs were the original file. Pair it with the source comparison and independently verify the candidate input.
- On Node 24.22.3 I verified the streamed patch against its stated file identity, the unchanged surrounding source, the direct signature and all seven unique control anchors from the earlier behavior probe. Its unchanged extraction and controls still apply to this patch alone. The previous wrapper is no longer the candidate.
- The unchanged independent `challenge.mjs` passed on both texts. It checked three callback identities at simulated misses, four explicit span strings and an exception after mixed straps had already formed. The revised declaration ranges are 180–201 and 740–793. The unused-name scanner can still distinguish outside uses from internal references.
- The revised file has 46,280 bytes. The 54-line callback remains under the 60-line mark. The selector probe and writer’s command traces were reviewed as source. I ran no markup probe, integrated check, browser, drawing, timing or simulation. Full project verification and baseline reconciliation remain open. No project file changed.
