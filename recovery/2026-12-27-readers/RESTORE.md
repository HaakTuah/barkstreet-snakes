# Restore the source and keep the evidence separate

**Start from main commit `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with project tree `540abe9b561eacc56774fbebe7224e378109a5d1`.** That tree has 2,566 files. The recovery folders are additional evidence. Their presence changes file discovery. Keep the retrieval copy intact. Use a distinct, clean project directory for any future approved comparison. Never merge the recovery branch as an implementation.

## Why separation matters

The third configured test pattern is `:(glob)**/*-test.*`. It also matches 21 patch names in the first recovery folder and one in the fourth. [Each of these 22 names](patch-names.tsv) matches just that pattern. They total 152,705 bytes. [The two Git versions](index.tsv) reported the same ordered selections in separate isolated indexes.

| Tracked tree | File entries | Original test names | Additional matches | Total selected |
| --- | ---: | ---: | ---: | ---: |
| Original main | 2,566 | 20 | 0 | 20 |
| Through the seventh save | 2,799 | 20 | 22 | 42 |

Both indexes were reconstructed with the exact names, modes and Git object IDs. Each tree was independently recalculated from its index. Only the names were selected. The selection digest covers UTF-8 paths in Git order with a NUL after every path, excluding the installed core copy. Neither isolated index needed its own checked-out files. Setup used the pinned configuration, source identities, main revision and tree listing. No project tests or hosted jobs ran.

The installed code filters by final extension. A patch contributes no code or package text. The test set is built separately. In a complete working copy, the survey can count all 42 names with no extra code to parse. An unignored, changed non-code file can also cause the change selector to return all because it cannot bound the effect. This is possible without a test name match. A selector result does not establish workflow activity, suite coverage or a test outcome. [Source ranges](sources.tsv) identify the relevant interfaces. Keep the existing configuration.

## Verify more than listed content

The seven earlier manifests list 226 files and omit themselves. [The seven manifest pins](manifests.tsv) are independent of those lists. [Eight metadata cases](integrity.tsv) compare a reference with seven altered inventories. Four alterations passed every listed checksum. These were an extra copy, an executable bit, a modeled link returning the same bytes and reordered manifest lines. The link is a hypothetical read. The [comparison rules](INTEGRITY.md) explain all seven controls. No link was made or followed. The two swapped 521-byte patches had distinct digests and failed the two corresponding named content checks.

For the complete recovery copy, check each parent, directory tree, and every relative path, regular-file mode, length and object ID. Compare the externally recorded manifest digest before checking each listed payload as exact bytes. Reject missing or unlisted entries. Keep separate copies of the original project and the evidence. For a proposed implementation, follow [the route table](../2026-12-27-handover/TREES.md) and verify the whole resulting tree and its input. A matching file is insufficient.
