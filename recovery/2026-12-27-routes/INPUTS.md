# A clean patch can omit an earlier test

The follow-up [four-cards change](../2026-12-27-followup/changes/four-cards.patch) starts at line 43 of tools/cards-test.js. On the step-18 file, Git accepts it right there. It adds the label test. The resulting file has 173 lines and misses the prior checks for finishing a name with Enter and handling a booked result.

The recorded path takes [three-cards](../2026-12-27-followup/changes/three-cards.patch) first. That edit changes the fixture and moves the point of insertion to line 48. The same four-cards hunk now gives 251 lines and 12,510 bytes. The later [labels-check](../2026-12-27-isolation/award/labels-check.patch) gives 12,514 bytes. Keep the [five verified file identities](card-example.tsv) and follow the [five-file card recipe](../2026-12-27-isolation/FIXTURES.md). These observations concern the presence of test code. No card test ran during this comparison.

## Using the tables

The first five folders at the fifth commit contain 183 recovery files, 919,494 bytes. Use their folder names relative to recovery for the patch column in the next three tables. Project file names are relative to the root of the original project. SHA-256 covers the entire LF file. A dash in an input digest means the file must be absent.

| Table | Rows | How to use it |
| --- | ---: | --- |
| [Ordered sequence](ordered.tsv) | 93 | Start at main. Group rows by s00 to s18. Each step applies the single patch once across its listed files. Check all [19 complete output tree IDs](../2026-12-27/sequence/trees.tsv). |
| [Separate choices](options.tsv) | 72 | Each alt starts at its named tree. The [alternatives](../2026-12-27/alternatives/trees.tsv) include warning-base before warning-fade. Each choice starts separately after 12 or 18. A test row starts after 18 except the reuse change following the first HUD test. The four tests also listed in alternatives appear just once here. |
| [Later chains](chains.tsv) | 80 | Use the named source or trace it back to main or s18. The source gives a file state. Join all rows with the same route. Never apply every alternative in sequence. |

For the later chains, follow means [a follow-up row](../2026-12-27-followup/inputs.tsv), award means [a reward row](../2026-12-27-isolation/award-inputs.tsv), card means [an ordered input edit](../2026-12-27-isolation/card-input.tsv), option means [a main option](../2026-12-27-isolation/options.tsv), boundary means [a fourth-set row](../2026-12-27-boundaries/routes.tsv) and board means [a fifth-set row](../2026-12-27-checks/routes.tsv). Use the separate [current test table](routes.tsv) only after that selection.

For each hunk, read offsets in source order. Add the signed shift to the old header position for the forward start and to the new header position for the reverse start. The two sides keep their own line counts. Check the input digest, every context line, resulting length and digest and the exact inverse. Compare complete trees where recorded. Do this in isolation.

## Results on the named inputs

Starting at the 2,566-file main tree, a separate reader reconstructed all 19 sequence trees, 13 alternative trees and both sets of 19 individual choice trees. It checked all 122 patches across 81 target paths. The 209 distinct patch and target pairs produce 245 file rows in 158 applications when a change has more than one route. There are [12 pairs with several named input digests](multiple.tsv).

The 391 distinct hunks account for 452 placements. Each matched one complete context in each direction, counting an absent file as one starting position. [24 shifts](shifts.tsv) affect 14 different hunks in 11 file rows. For example, the same four touch hunks need −26 when applied alone on 12 or 18, and +5 at the third step in the card input chain. Offsets describe these specific versions.

The first draft of the verifier stopped on an intermediate Hall version. Following the final book-options and labels-check rows brought the five-file selection into agreement. A separate preparation check stopped when its top-level temporary directory already existed. The complete static comparison below uses the corrected setup.

## Testing other starting points

For each single-target edit of an existing file, collect distinct nonempty versions of that file from main and the named input and output rows. Exclude every input already listed for the edit. Keep the first label for identical bytes. This narrow test omits new and multi-file patches. It is a check of the alternatives in hand, with no estimate of an error rate elsewhere.

- [85 patches on 38 paths](screen.tsv) had a total of 504 other starting versions to try. Complete old and new hunk lines matched uniquely in both directions for 200 cases. This simple line search did not enforce end-of-file anchors.
- Git 2.56.1 rejected all 304 remaining checks and 15 of the 200 line matches. This includes trying the storm and prior-land appends on each other's results. Use their common 100-line input or the separate combined choice.
- Git accepted 185 across 52 patches, including 101 without any line shift. Each accepted change produced the predicted text and reversed to the original. None produced an output registered for the patch being tried. [Fourteen](other-outputs.tsv) reached an output named for a different patch on the same file. The other 171 reached none of the named outputs for that file.

An unlisted pairing can be reasonable for another purpose. The file digest tells you whether it reproduces the result you intended.
