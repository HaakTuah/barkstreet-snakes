# #843 placement, source only

At `be6fbc95ab053e0eecc34080ae73540c7a83a5b3`, step 15 adds a tenth top-level binding to `tools/input/04-banner-places-and-squashing.js`. The test globs in `checks/shape.json` match the runner but miss its numbered parts. Thus `core/scripts/shape-survey.mjs` (307–316) counts each binding as shared. Step 16 does not touch this file.

The uninstalled `15-turn-credit-scope.patch` adds only braces around the new declaration and its check after the viewport settles. All original bytes, selector strings, waits and checks stay in order. The new binding has no other reader. Its lexical scope now ends with the check.

## Reproduction

Read the pinned files with `git show`. In Node 24.22.3, compare `shared(file, {lang:'javascript', toks:tokens(text)}, {modules:new Map()})` from the core shape reader and lexer. Removing the nine step 15 additions gives nine names, including `at`. Restoring them gives ten. Adding the two braces returns exactly the nine listed names. The hunk matched once in both the cumulative file and the isolated step 15 text on `626653ae`. Their scoped Git blob IDs begin `fbdb469a57fa` and `dd6777c1de08`, respectively.

Compile the seven sorted, newline-terminated input parts as one async arrow with the scope from `tools/input-test.js`, as in `tools/parts.js`. Both forms compiled. A synthetic outer parameter named `turnCredit` collided only before scoping. Stub `ev`, `b.viewport` and `check` for lines 47–57 and the scoped equivalent. Five identical traces passed only `above true true` and rejected a wrong slot, either false flag and empty text. No page script, browser, game or suite ran.

## Remaining blocker

Step 12 moved `shiftAlone` into the block in `game/input.js` (183–301). Both listeners retain one persistent flag. The keydown handler now waits for `theGame`, while keyup still checks an unaccompanied Shift and resets the flag. Restoring a shared binding would widen scope needlessly.

The single missing listed name for this file is `global: game/input.js: shiftAlone`. Steps 01, 02 and 07–10 already change `checks/shape-baseline.json` against the cumulative base. Hence `core/scripts/shape-verdict.mjs` (168, 239–244) treats the stale entry as a failure. With an unchanged baseline it would be advisory. A future authorized baseline reduction should retire this obsolete entry with the scope change and verify the resulting baseline. No baseline or gate changes proposed here. No clearance.
