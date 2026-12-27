# What a list of 132 files leaves out

An independent reading of the original `index.html` found **135 script elements**. The 132 local source names appear in the same order in the manifest, literal matches and HTML tokens. The two page readings also agree on the start position of every named tag. There was no evidence of a missing source file on that page. Three additional elements contain their own script text.

| Tag lines | Complete interior lines with LF | Bytes between the tag delimiters |
| --- | ---: | ---: |
| 241–244 | 183 | 186 |
| 245–252 | 446 | 449 |
| 385–388 | 269 | 272 |
| Total | 898 | 907 |

[The three body digests](inline.tsv) match the three declared script hashes in order. Each body includes an opening LF and two spaces just before the closing tag. Keep those bytes. The three bodies add no filenames.

The first script writes the compatibility flag `window.snakeBrowserOk` and the next tests it. [Positions](property.tsv) identify the two uses. The file-only inventory omits both. Even adding the body text would not by itself create an owner. The write is in the middle of a line and the namespace recognizer expects a line-start assignment. A dependence between two elements on one page need not be a configured crossing between parts.

## One changed source, exactly the same reported list

[Independent start-tag records](tags.tsv) describe the original and an in-memory diagnostic copy. At line 253 the original tag for tuning.js was placed in a comment. A new tag with a single-quoted source named sample-local.js took its place. The invented path is absent from the original inventory. Both inputs have 132 distinct local source references. The first actual tag changes from column 3 to 45. The remaining 131 names keep their order.

[The original selector](reported.tsv) returned the identical 132-name list for both inputs. It matched the commented tag and missed the new one. The unchanged result is correct for the original and wrong for the copy. Only the comparison copy has this discrepancy. The selected line is `tools/dev/audit/uses.js` line 27. Ordered hashes cover names in UTF-8, each followed by a zero byte including the last.

[Four separate static examples](examples.tsv) distinguish count, ordered names, locations and relative targets. Identical matching text may be at a different position. A local base can affect resolution even with the same written path. The original has no such base. For a future inventory, distinguish actual tags and comments, preserve order and positions, resolve local paths, and record inline bodies separately. See [the source ranges](sources.tsv).

All markup was inert text. Python's HTMLParser supplied an independent tokenization. No file fetch, page execution, browser decision or real delivery was tested.
