# Git version correction and recovery checks

The [earlier account](../2026-12-27-routes/INPUTS.md) attributed the alternative-input comparison to Git 2.56.1. That number was taken from the shell default. The two original programs used a different explicit binary. It reported **2.47.3** when checked later. No contemporaneous version capture for the earlier invocation was located. The original results remain as recorded.

## Separate version checks

| Version verified | Binary SHA-256 | What this check covered |
| --- | --- | --- |
| 2.47.3 | `356db14e102d68a1a37d8a1ac577dfd678d45d46e92f468bef8b7154e7bfdc60` | Named file inputs and the three lesson sequences |
| 2.56.1 | `64873200c15dcbcdfa54d9831b8b336bb57da7e661141b7f9ea04b6fe7f14515` | The same 504 alternative patch, target and input combinations as the earlier screen |

**Every one of the 504 decisions agreed.** These combinations use 151 distinct pairs of file path and input digest. On 2.56.1, all 185 accepted combinations produced their predicted bytes, passed the inverse check and returned the exact original. The other 319 failed the forward check. Each comparison started with the declared target bytes in an empty temporary folder. The operations used no index and suppressed whitespace warnings. They did not consult a project or global configuration.

Across the [85 affected patches](../2026-12-27-routes/screen.tsv), 200 combinations had a unique full-line match in both directions under the earlier text search. Of those, 15 were rejected by Git even with no line shift. All 15 ended their last hunk with an addition whose old span stopped short of the file end. Seven addition-ending matches at the file end passed, as did the other 178 with trailing context. This describes these inputs only. It does not attribute a cause to Git's internal implementation. [The separate decision counts](versions.tsv) retain the grouping.

## Checking complete projects

For the [160 routes](trees.tsv), the first reconstruction followed the text tables from the 55 existing targets and 26 absent ones. It matched all 70 output IDs already supplied in the first set. A second calculation using inherited file digests confirmed all match counts. A separate Git check then restored the target contents, kept the other entries and modes from the main directory listing and recalculated changed directories up to the root. All 160 output tree IDs and the [18 additional steps](recipe.tsv) agreed.

Where both the patch bytes and the complete vector of target inputs were identical, one materialization served all such rows. There were 137 distinct operations on the named routes. The new cue made 138 across 178 rows. Each had a forward check, application, inverse check and reversal. All input bytes and absences were recovered.

Two preparations stopped before any patch. The first found the version discrepancy. In the second, a separate Git tree hashing process ended with signal 11 while checking the original root. It was not repeated. The completed comparison used Git for the file changes and standard Git object headers and bytes in memory for the tree IDs. No checkout, project index, workflow or baseline was changed.
