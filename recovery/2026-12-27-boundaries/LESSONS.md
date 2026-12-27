# Which memories belong to one board?

The sequence through step 18 puts controller state in a registry keyed by board. The banner handlers still receive the entire record, including the result, selection and room fields. The [small lesson option](changes/lesson.patch) passes those handlers only the seven fields they use. The call to `Lessons.memory(game)` gets the existing registered board's record and initializes its lesson section on first use. The change introduces no other registry or global variable. The lesson module still knows how to find the registered record.

| Lifetime | Keep together |
| --- | --- |
| Per-board comparisons | `landWas` is a map, `lostLand` an ordered queue and `told` the keyed history. |
| Per-board notifications | `firstBlood`, `warnedHunger`, `toldWrapEnd` and `struck` are flags. Some are cleared when the warning or weather changes. |
| Outside that section | `toldField` stays with the parent for the separate crossing sound. Visit state such as `powersTold`, `seasonsTold` and `flashedEver` keeps its original lifetime. |

In particular, `announce` records lost land before the local-death return. A loss that waits must be available when the next call can show news. The first-out sound also uses the same flag on both paths. Moving only the later handlers to another object would split that history.

## Try the assertion before the change

Use the recorded sequence-18 files, then the [test difference](changes/lesson-test.patch). The [four-file register](lesson-inputs.tsv) gives the full identity and length of each file in each input. The isolated entry is `tools/lesson-news-test.js`. This record describes finished local comparisons on the existing 24.22.3 runtime and gives no authority to run them again.

1. With only the test difference, the watcher heard a lost flag before the beetle could flash. The new ownership assertion failed next. The runner exited 1 with 61 output bytes and 58 diagnostic bytes. That was the intended first failure. It identifies a difference in storage.
2. Add the lesson option alone. The same test exited 0, with 730 output bytes and no diagnostics. All twelve messages matched. This includes the ten earlier checks of banner order, repeated events, quiet intervals, watcher and player cases. The second board could teach the same player again without clearing the first board's history.

The new positive assertion precedes the negatives about lessons that were never spent. A negative check on the old path alone could pass because that path no longer exists. Keep both the positive and negative cases. The [output table](results.tsv) includes both inputs and their stream digests.

## Keep the references together

[The remaining differences](changes/lesson-references.patch) update the design term and six setup sites in the three input test fragments. Check the setup that also suppresses the crossing sound. It still writes `toldField` on the parent. The setup for the banner test has a later nine-line shift in step 15. Use the [exact route hashes](routes.tsv).

These are proposed changes to the published reconstruction, separate from the [award grouping](../2026-12-27-isolation/AWARD.md). No application, browser, live room, visual, full-suite or delivery check follows from the two isolated results. Creating one section per board using lessons also costs one small object. No shape or speed improvement was measured.
