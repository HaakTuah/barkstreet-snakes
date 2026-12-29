# Keep the fold helpers private

Third standalone proposal against main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The second review correctly identified two new bindings at classic-script scope. This version keeps both helpers and their registrations inside the initializer of the existing fitColumn binding. Script scope still has fitChatter and fitColumn. No new script bindings, selectors, settings, timing mechanism or keyboard handling.

## What changes and what stays

- In `game/screen.js:176–220,239–253`, fitChatter sizes the panel and returns the fold eligibility it already calculated. The initializer follows the private closure pattern used by perf at line 310. It registers the same box, child-list and font-ready callbacks in the same order before the window resize and font-loading-done handlers. The standalone callback ignores its arguments, including the resolved font set. The HUD, input and fold callers still use fitColumn.
- Column fitting retains both reasons for a second pass and only updates button eligibility and focus once the last measurement returns. It leaves the caret padding active while measuring (`style/phones.css:187–194`). A focused phone section keeps tabindex through a provisional none → strip. An enabled phone section with a final none requests blur only if active. Wider layouts and off remove all three button attributes without requesting blur, as on main. The previous attributes can persist during the synchronous measurement on those transitions. Desktop CSS does not use the phone caret padding. A fake blur check says nothing about what a browser does when tabindex is removed.
- **Remaining callback risk.** The diagnostic starts with a focused strip. A child-list callback sees 7.68 px with help still present and requests blur. A later resize handler fits the same column, the help yields and a 66 px strip area returns. In all six synthetic cases using this order across choices and log contents, focus stayed lost in the mock. The observations establish what these calls do in this supplied order. Real delivery order, paint, Tab navigation, assistive output and dialog return focus remain unverified. The proposal adds no timer or automatic refocus. Either could affect an unrelated subsequent interaction. The next useful evidence is actual event order around the two callbacks.

## Test-first evidence

The added scope and transition cases ran before the revision. Using Node 24.22.3, from the pinned clone root with this output directory beside it, run

```sh
node ../chatter_access3-output/check.mjs
git apply --check ../chatter_access3-output/fix.patch
node ../chatter_access3-output/check.mjs --proposal
```

| Source | Passed | Failed | Skipped | Separate callback losses |
|---|---:|---:|---:|---:|
| Main | 336 | 114 | 0 | 0 |
| Second proposal | 444 | 6 | 0 | 6 |
| Third proposal | 450 | 0 | 0 | 6 |

The six failures on the second proposal are the exposed helper names. The loss count is a diagnostic separate from assertion failures. Main keeps the blank button and requests no blur. Only the sizing block runs in a fake DOM with captured callbacks, source patches in memory and simulated active elements. The check includes automatic, saved open and saved folded preferences, empty and single-line logs, zero and positive heights, a provisional pass restored by horizontal or vertical overflow, final none, and active phone to wide or off and back for each callback. No real focus moved.

The patch applies cleanly and adds 342 bytes to the 27,298-byte source. fitChatter retains its 42 physical lines and 28 branch points by source count. No shape or other project gate ran. Previous rule and design readings apply. Rechecked the independent challenge, classic-script binding reader, caller sites and sizing logic. No game, browser, existing suites or source edits.
