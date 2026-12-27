# Which uses of a shared name really cross a boundary?

The earlier [direct Peer proposal](../2026-12-27-isolation/options/peer-use.patch) exempts the configured entrance and looks at free names in every other page script. It passed [the page and two deliberate violations](../2026-12-27-isolation/CROSSINGS.md). It can still miss an external read or flag a local variable. Keep the check experimental.

## Thirteen separate decisions

The small comparison takes a string as data and asks the predicate whether it contains a direct use of Peer outside the entrance. It does not run the string or discover scripts. A use includes a check for presence. A local binding of the same name takes precedence.

| Input group | Instances | Current reader | With the [loop proposal](changes/loops.patch) |
| --- | ---: | --- | --- |
| Bare read, optional member, shorthand and a read after a block-scoped let | 4 | Correctly reported | Correctly reported |
| Ordinary key and member, shadowing parameters for the name and the receiver, local block constant | 4 | Correctly clear | Correctly clear |
| The loop body reads its own constant at script scope | 1 | False alarm | Correctly clear |
| After a loop inside a function, the name or receiver is external again | 2 | Both missed | Both reported |
| Function-local var declared in a nested block | 1 | False alarm | False alarm |
| Direct member of a parenthesized global receiver | 1 | Missed | Missed |

The original identified four real uses and cleared four legitimate local cases. The candidate identified six and cleared five. **Both comparisons exited 1** because both still made errors. These are selected examples. They cannot estimate the error rate in the project.

## Narrowest change tested

The draft uses an existing bracket map and interval check. It bounds a simple let or const name in a braced for-in or for-of loop. The binding covers the iterable expression too. Referring to the new name there may encounter its temporal dead zone. That reference does not resolve to an external declaration.

Seven additional checks on the candidate compared mention locations, which mentions were free, and whether the predicate fired. They covered the local name, surrounding free reads, nested loops, receiver shadowing, a surrounding parameter, a free index and the same name used in its own iterable. All seven matched. The previous reader was left at its recorded result. See [the measured streams](results.tsv).

The change adds a small test per declaration and an interval per matching loop. It makes an already long function longer. It does not extend coverage to unbraced loops, destructuring, for-await or three-clause loops. The block var and grouped receiver cases require separate checks. The available parser entry points do not supply the same free-use map. A replacement would need binding analysis as well as parsing. The standalone crossing check can run without installing the tools package set. Preserve that startup contract when evaluating a different reader.

## Why one real crossing can hide five false ones

On the original reader, a separate two-script comparison used one supplied declaration and the loop from `chatter/impressions.js` lines 6–15. Its five reads on lines 7, 7, 8, 9 and 9 belong to the variable declared in the loop header. A surrounding lexical block was a control, with the loop left intact. It is unnecessary in the product.

| Consumer | Reported free reads of key | Distinct names crossing |
| --- | ---: | ---: |
| Loop alone | 5 | 1 |
| Loop inside a block | 0 | 0 |
| One genuine external read | 1 | 1 |
| One genuine read before and one after the loop | 7 | 1 |
| Same two reads around the block | 2 | 1 |

Line numbers distinguish the two mixed cases. The set of names is identical. Keep a positive control before and after the loop whenever investigating this count.

A separate static inventory of the 22 page scripts under `chatter/` found 19 standalone spellings. Three were in comments, four were bindings and twelve were local reads. The other seven reads are in `voices.js` line 46, `talk.js` lines 225, 227 and 233, and `moments.js` line 58. Their parameters are declared at lines 45, 223 and 55 respectively. Line 225 has three reads. No bare external read or unresolved case remained in that set. The engine declaration is in `engine/core.js` line 51.

Correcting this overcount alone could surface a stale entry in `tools/crossings.json` line 19. Keep the original allowance and checker intact while reviewing its actual users. Do not suppress a name across a file. A real external read after the loop must remain visible.
