# One file for 35 checks

The two options in [this table](routes.tsv) both start at the 100-line tools/lesson-news-test.js. Use one. [The original 19 steps](../2026-12-27/sequence/trees.tsv) reach tree `f4f525102196ac99ebc64e1ecf3f7a56341b2896`. Then select the [nested lesson controller and test](../2026-12-27-boundaries/LESSONS.md), with the companion reference changes for any later integration. The 67-line test plus [deferred loss](../2026-12-27-checks/changes/deferred-loss.patch) gives the starting 100 lines, SHA-256 `6911db53c8e2542b5ee76deb9ddcc3ee2159b1f94a65e921931c192b5e447325`.

## Two alternatives

[The warning-only append](changes/warnings.patch) results in 138 lines. Its seven new checks distinguish a skipped hunger reading from a healthy one. A separate comparison ran the new selection with two deliberate errors and the intended pair of resets. It did not run this entire 138-line option.

[The combined append](changes/combined.patch) gives 224 lines, 12,004 bytes. It replaces the separate land, storm and warning appends. Applying one on top of another would reuse the ending of the original file. Storm and warning also declare two of the same names, repeat and again. Giving them distinct scopes still leaves shared state to consider.

The first 100 lines are unchanged. The 40-line land addition is identical to [the separate proposal](../2026-12-27-checks/changes/previous-land.patch). The new helper sets up a separate lesson view for each of the next two groups. Each gets a fresh dictionary, board registry, mutable engine double, player selection and output recorders. Each keeps the common tuning and simple formatters. The two extra contexts cost setup time that has not been measured. Their separation prevents checking interaction within a single shared world.

## Direct result

[These five exact files](direct.tsv) were present in isolation. The test ran once on the previously verified local 24.22.3 runtime. Every one of the 35 expected lines printed in order. Exit 0, 1,847 output bytes, empty diagnostics. Compare the [output identities](results.tsv). Keeping an exact list of printed assertions matters because importing the same module twice in one process can use a cached copy.

| Checks | Cases | Result |
| --- | --- | --- |
| 1–12 | Earlier ownership and routine notices | First claim, busy banner, repetition, watcher and second-board cases passed. |
| 13–17 | Death and a waiting loss | The flag waited through the local death and the two-survivor notice. |
| 18–22 | Actual land detector | The original map and queue survived switching between two boards. |
| 23–28 | Separate weather reports | Strike flashes could repeat. A new storm reset notification eligibility. |
| 29–35 | Wrap and hunger | Wrap won before hunger was sampled. The actual healthy reading later rearmed hunger. |

The [previous failed assertion](../2026-12-27-boundaries/LESSONS.md), [wrong land comparison and controller controls](../2026-12-27-checks/BOARD.md) stand. The weather reports here represent supplied observations. In particular, the bolt comment applies to bolts reached by the dispatcher. Earlier notices can stop the scan. See [the paired comparison](NEWS.md).

The [earlier loss check](../2026-12-27-followup/changes/loss-check.patch) uses the same five assertions as checks 18–22 but a different setup. The [earlier cue check](../2026-12-27-followup/changes/cue-check.patch) asks a distinct question about minimum length and a ready hint. Keep it separate. Its original context belongs to the 53-line input. Copying its body onto the combined test would edit one game while a different board remains selected and would bypass the registry. This 35-line output makes no claim on those two assertions.

## What the direct test leaves open

Sequence 02 adds a require of this file to tools/scope-test.js. By step 18 the call is at line 56. The earlier Field guide result for tools/lessons-test.js is a different check. The default driver has other gates before the require. It did not run here. Main alone lacks this registration. The static selector review found no new file-size or loader barrier for this option on its intended base.

The longest line remains 134 characters. The longest addition is 115. The 51,200-byte reading mark is advisory for this kind of file. The separate caps on the fixed reading list do not apply. A bounded text screen compared 178 qualifying eight-line windows with 12,005 positions in 82 other selected controller and test files. After substituting the nested lesson controller and three adjacent input parts there were 12,007 such positions. Neither comparison found matching text. This excludes other paths and whole-project checks. No baseline, parser, mutation, coverage, performance, browser, full-suite or delivery decision follows.
