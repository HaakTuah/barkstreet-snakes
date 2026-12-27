# A target file can fit more than one project

**Keep the input tree ID, the chosen route and the output tree ID together.** A patch can find the right file in the wrong project. Two sequences can also produce the same project, with different predecessors. The [eight examples](pairs.tsv) show why saving only the final ID loses useful information.

## Reading a route

1. Start with main commit `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Its project tree is `540abe9b561eacc56774fbebe7224e378109a5d1`. Work from the original project content alone. The recovery commit includes additional files and has a different tree.
2. Find the desired row in [trees.tsv](trees.tsv) and follow source labels back to main. Each row has a single parent state. The input and output columns are computed Git tree IDs for comparison. Some exist only as calculated values. A file count includes all file entries, excluding directories.
3. Read the matching file rows in [ordered](../2026-12-27-routes/ordered.tsv), [options](../2026-12-27-routes/options.tsv) or [chains](../2026-12-27-routes/chains.tsv). For test-warnings and test-combined use [the two appends](../2026-12-27-routes/routes.tsv) on board-deferred-loss. The [five anchors](anchors.tsv) resolve all 13 alternatives with tree IDs as sources. Anchor file paths start in the first dated folder. Row numbers include the header.
4. Treat all target rows for an application together. Match every original digest or required absence, hunk position and result. A dash denotes absence. Check the full project ID after each step. In reverse, use the same recorded path in reverse order and compare every predecessor. Keep any additional combinations separate. In particular [the lesson groups](LESSONS.md) also need companion files.

In the sixth folder's three larger registers, `lines` is the output line count. The two-row routes.tsv calls that column `output_lines`. The [five direct inputs](direct.tsv) also include tools/ok.js and tuning.js from the original project.

For dated paths starting with 2026-12-27, use the recovery directory as the root. For a bare patch path in a dated table use the root of its dated folder, even for the first folder’s nested tree tables. Keep the [file-level instructions](../2026-12-27-routes/INPUTS.md) with the [version correction](VERSIONS.md).

## How much does matching the target prove?

We compared each route's complete target input, including absent files, with the other project states restored from the tables. These are comparisons of file contents. No unlisted combination was run as a project.

| Matching input sets | Among 47 distinct source trees | Among 153 distinct trees including main |
| --- | ---: | ---: |
| Exactly one match | 47 | 42 |
| More than one match | 113 | 118 |
| Total matches for the 160 routes | 3,895 | 13,466 |

The two rightmost columns in trees.tsv count matching states, including the intended one. Each distinct tree counts once. Twenty-four applications match all 47 sources on the paths they touch. The earlier [504 cases](VERSIONS.md) asked a different question about changing the target bytes themselves.

**Example.** [Six paths](difference.tsv) differ between s12 and s18. Seventeen of the 19 [individual choices](../2026-12-27/choices/trees.tsv) have identical target inputs and outputs at both. Only request and placement target game/toasts.js, which changed at s16. Even placement has zero offsets in both versions. Any of those six paths distinguishes just the two stages.

Among the 47 sources, the s12 digest of tools/online-tick-test.js singles that stage out. For s18, [14 other projects](required.tsv) each differ on just one path. These 14 different comparisons are necessary and sufficient in that closed set. Ten check a digest and four check absence. The conclusion relies on that exact pool of alternatives. Use the full project tree to validate an unknown copy.

## Which predecessor?

Six [pairs](pairs.tsv) use two labels for a single identical application on s18. Two pairs use different sequences.

- In game/book.js, follow-book-whole reaches the same final state as follow-book-clear, follow-book-hidden, follow-book-default in that order. Reversing the one-step change goes straight to s18. Undoing only the final step in the chain returns the hidden variant. The immediate predecessor must follow the selected sequence.
- In game/round.js, follow-guest then follow-end-last and follow-end-base then follow-focus-last agree at the end. Their immediate predecessors differ. The two last patches are not interchangeable instructions.

The [reverse paths](predecessors.tsv) retain every intermediate label for these eight pairs. Find each label in [the full register](trees.tsv) to check its tree. A matching file size alone is particularly weak here. The book clear and default steps both add 106 bytes.
