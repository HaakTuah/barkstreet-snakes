# Independent bead review

Stance: adversarial.

**Disposition** — No discrepancy found in the two functions’ current outputs or callers. One prospective check gap merits a revision before integration. This is a local assessment of the two-hunk patch, with no decision on release.

## Check coverage

**Prospective gap, no current markup flow.** At proposed `render/food.js:740`, the initializer becomes a call. `tools/markup-test.js:46–50,59–63` registers direct function declarations and function-valued initializers. It would follow the original arrow’s returns through a direct call used as markup. It cannot follow the new initializer that way. It still visits writes and the call’s arguments. No current markup expression consumes this callback, and neither version returns text. Prefer keeping the direct top-level arrow and placing the private stroke helper inside it if the extra creation on sprite misses and guide drawing is acceptable. Leave the check intact.
Job: unforeseen

The unused-name scan still works. `scripts/unused.js:33–76` identifies the unindented outer declarations. Its bracket counts include the inner name and the return inside the declaration. The opening line names the variable only once. Removing all outside uses would still expose a dead declaration. Neither version would diagnose an unused nested helper. Local range checks using the project’s comment stripper gave these inclusive lines.

| Name | Original | Proposed | Remaining uses |
| --- | --- | --- | --- |
| beadOf | 180–198 | 180–201 | remains, crash and cut |
| drawBead | 737–785 | 740–795 | bead sprite and four guide call sites |

The page loads classic scripts in order. The earlier guide callbacks look up the drawing function when called. The initializer reads no later page state. The scope check and crossings reader still see the same two outer names. The type project excludes this file. The service worker test checks file inclusion. The render tests sample colours, including samples deliberately clear of stars, and cache keys. They cannot establish crossed straps or rose priority by themselves.

## Behaviour and independent challenge

- Death uses stretches ending at the next surviving bead. Crash and cut use single segments. A segment helper is created per generated bead on these events. There is no new recurring creation on ordinary frame draws. The wrapper creates the drawing callback and stroke helper once. Cache hits return before either runs.
- The animation lookup still precedes coat and wildcard reads. Ghost and wildcard decisions precede the head exclusion. Later persona, colour and key reads stay conditional and inside the segment loop. The loop keeps scanning even after a decisive mark. Both endpoint reads still follow it.
- Mark comparisons are strict against distinct strings. Reordering the groups introduces no getter or coercion. Both halves, restored full outline path, alpha, caps, dashes and reset, star target and final gloss keep their order. The original sprite cache and guide state boundaries stand.
- Node 24.22.3 checked both versions with `challenge.mjs` from the unedited project root, passing the candidate file on standard input. Four explicit expected strings cover an interior rose vein, later mixed straps, plain marble and a head followed by a strap. A throwing third persona read after the cross formed propagated the same exception. Three simulated misses returned the identical callback within each version. The callback was never invoked. No pixels, timings or actual cache integration were measured.

## Gates and limits

The project’s shape reader measures nested block functions individually. Manual branch counts are eight for each revised function and thirteen for each new helper. The 56-line initializer stays within the 60-line mark. The proposed file is 46,252 bytes against a 51,200-byte split mark. The shape check reads the working files selected by Git, including tracked files with unstaged changes. Copies and unused scans select tracked names and read disk contents. A separate patch file does not exercise any of those checks against the candidate. Reconcile the two function entries in the cleaning baseline after full verification, keeping the shared-name entries. Stale entries are advisory on an unchanged baseline and fail when it is rewritten.

Reviewed the project instructions and imports, builder and reviewer guidance, security, cleanup and shape rules, character, remains and performance notes, source and callers, selectors, supplied patch and evidence. No project suite, parser package, integrated rendering or simulation ran here. No source, test, baseline or gate changed.
