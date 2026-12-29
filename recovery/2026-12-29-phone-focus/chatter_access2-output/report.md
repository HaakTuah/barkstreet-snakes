# Chatter button after the final layout

The first proposal loses focus when hiding the help restores the panel. The revised proposal waits for the final measurement before changing the button role, tab stop or focus. It is a separate, unapplied proposal against main 626653aed2edf3842c4e19ae5f5fdf1189582b7c.

## Reproduction and evidence

At 375 × 630, a 2 px bottom inset, foot top of 532 and wrapped height of 88.32 leave 7.68 px for a 24.6 px strip. The foot ends at 620.32. Wrapping alone does **not** pass the off-screen check of 630.5. The test gives the help 132 px of content in 130 px, enough to trigger the other condition. With the help gone, the 30 px row leaves 66 px and the panel returns. A 131 px control case keeps the help and finishes at none. A second positive case uses 99 px of help, pushing the foot past the bottom.

The first 234 synthetic cases ran before this revision. Main failed 108 and the earlier proposal failed 12, all premature blur and tabindex removal on none → strip. After adding the 99 px case, the results were

| Source | Passed | Failed | Skipped |
|---|---:|---:|---:|
| Main | 138 | 108 | 0 |
| First proposal | 222 | 24 | 0 |
| Revised proposal | 246 | 0 | 0 |

From the pinned clone root using Node 24, with this output folder beside the clone, run

```sh
node ../chatter_access2-output/check.mjs
git apply --check ../chatter_access2-output/fix.patch
node ../chatter_access2-output/check.mjs --proposal
```

The helper runs only the chatter and column sizing block with fake DOM, styles, observers, font events and focus. It exercises empty and single-line logs, automatic and saved states, standalone callbacks receiving arguments, both reasons for yielding help, a second pass still too short, zero and small positive heights, switching off, changing width and reopening. It records every blur request and detects temporary tabindex removal on a focused panel that should remain. Node 24.22.3 and the patch applicability check ran successfully on the revision.

## Source and limits

- In `game/screen.js:176–220,239–253`, retain the early aria-expanded assignment because `style/phones.css:187–194` reserves caret width. `fitChatter` returns whether the enabled layout folds. `fitColumn` keeps the same conditions and order for yielding the help, then applies button state once. `refitChatter` handles independent resize, mutation and font-ready callbacks, taking no arguments. A resolved FontFaceSet cannot be misread as a provisional flag.
- Only the active section with a final enabled phone fit of none receives a blur request. No focus destination, selector, player setting or keyboard event policy changes. The separate switch and non-phone branches still clear the button attributes. The event routing in `game/input.js:178–232` and `game/screen.js:149–156` remains outside this proposal.
- By source count following `core/tasks/code-shape.md:127–136`, fitChatter stays at 42 physical lines and 28 branch points. fitColumn drops from 13 to 11 lines with 8 branch points. The two helpers have 7 and 1 lines, 4 and 0 branch points. File size grows from 27,298 to 27,572 bytes. No gate or baseline was used to verify acceptance.
- This is synthetic evidence. Browser focus, the visual result, real observer ordering and behavior across separate callbacks remain unverified. No existing tests, game, browser, engine, suites, repository edits or delivery. Prior instruction, design and accessibility readings still apply.
