# What a checksum list can miss

Seven [pinned manifests](manifests.tsv) name 226 files. Each omits itself, so the expected recovery inventory has 233 entries and 1,131,428 bytes. Four of seven deliberately changed inventories still pass all 226 named content checks. Only the reference passes the [full comparison](integrity.tsv).

## What was compared

The model uses the seven recovery folders from tree 016df2bae49bf6ea55ccb33b9144adfe81f19235. The supplied mode for all 233 entries is 100644, an ordinary file without the executable bit. The seventh folder's previous.tsv agrees with every name and digest from the earlier six sets, including the six manifests. Its SHA-256 is 04e25ce5bf87056a08b1ca76e5061e3265162defde94dd3ca802cc63593f3560. Sizes come from that register and the seventh set's file metadata. All 233 recorded digests are distinct.

Each case starts with that inventory. Listed failures count missing names and content mismatches against the lists in the copy. Manifest failures compare the seven lists themselves against independently held digests. Missing and extra compare the full sets of paths. Size and digest differences compare common regular files, including manifests. Mode differences compare types and executable bits at common paths. Exact requires agreement on every path, mode, size and digest.

## Cases

- **Extra copy.** Duplicate the entry for changes/lesson-test.patch in the boundaries folder as changes/copy-test.patch. Every listed file still matches. Only a complete inventory exposes the extra name.
- **Rename.** Use the same new name and omit the original. The file count stays constant. The named check fails once and the full comparison shows both paths.
- **Larger file.** Substitute the 2,022-byte lesson entry for award/cards-check.patch in the isolation folder. Both size and digest change.
- **Same-size swap.** Exchange that original cards entry and award/labels-check.patch. Both are 521 bytes. Names, sizes and the unordered set of digests survive. Both named checks fail.
- **Executable.** Give the original cards entry mode 100755. The byte checks still agree.
- **Link with the same read.** Give the cards entry mode 120000 and assume a follower reads the expected bytes from a target. This is an explicit hypothetical. An exact check rejects the link by type before opening it.
- **Manifest order.** Exchange the first two complete lines of the isolation manifest. Each named check still agrees. The independently pinned manifest digest changes.

In these controls only in-memory metadata and manifest strings were compared. No links were created or followed in the cases. No files were restored, modified or executed. This checks the comparison logic for the seven folders. It does not verify incoming file contents, the original project or tree identity. Keep the independent manifest digests and expected modes separate from the copy being checked.
