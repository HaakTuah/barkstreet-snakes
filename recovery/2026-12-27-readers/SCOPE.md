# Which Peer reads count?

[The table](cases.tsv) contains 43 distinct one-line text samples. The lexical question is whether a sample uses an external Peer binding or directly selects the Peer property of an external window. A presence check counts. The code that would use the name need never run. The samples were data only.

The reported decision takes the reader's free mentions and checks for Peer or the Peer member of window, globalThis or self. Of those three receiver names only window appears here. In the expected lexical answer, a local named Peer or window does not count. Neither does a property selected on a separate object or on a call result.

| Cohort | Samples | Expected external | Reported | Correct positives | Correct negatives | Extras | Misses |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| scope | 13 | 7 | 6 | 4 | 4 | 2 | 3 |
| member | 12 | 8 | 3 | 3 | 4 | 0 | 5 |
| binding | 18 | 9 | 9 | 6 | 6 | 3 | 3 |
| All | 43 | 24 | 18 | 13 | 14 | 5 | 11 |

Rows restart at one in each cohort. The source field is the exact input. Split on tabs and retain quotes. Columns count from one within that line. ref_col marks the relevant Peer or window identifier use, excluding declarations. key_col marks the first letter of the selected property, including inside a quoted key. In member row 12, window is the argument and the key belongs to the result. A dash marks absence.

Role and basis explain the lexical decision. External and reported use 1 for yes and 0 for no. TP and TN denote agreement. FP marks an extra and FN a miss. The final two fields preserve the recorded mentions and free mentions, including the member cohort's @1 line suffixes.

The five extras concern one loop binding and four function-scoped variables. The eleven misses concern two reads after loops, four grouped receivers, two literal keys and three reads outside named expressions. In the binding cohort, three extras cancel three misses in the count.

The named expressions here occur inside a function. Their inner names do not escape. A [separate observation](CALLBACK.md) covers a named expression at script level. A computed key with unknown value cannot establish a static Peer selection. A bare identifier used to compute a key is a separate read. These results neither establish project frequency nor test file exemptions.

## Sources for comparison

The installed reader is `tools/dev/audit/free-names.js` on main. It passes text to `scripts/js-text.js`. [Source identities](sources.tsv) cover the relevant lines. In the original file, 115–125 selects where to bind a declaration, 128–129 handles named functions and classes, 133–150 builds the two use maps. The expression check is the previously proposed diagnostic for files outside the entrance. Its [earlier limits](../2026-12-27-checks/READER.md) still apply. The observed disagreement statuses and byte counts are in [the results](results.tsv). No sample was evaluated as application code.

## Which object was selected?

[Sixteen syntax inputs](keys.tsv) include the same twelve member rows and four additional negatives. [The parser](members.tsv) found 18 member nodes. Eight samples directly select a static Peer key from an identifier spelled window. Grouping a receiver, wrapping the whole read, a literal key and an optional read all count. A field of the result of a call does not. An identifier in brackets denotes a computed key of unknown value. Reading that identifier can separately matter to the free-name test.

These are syntax results from the Acorn bundled with Node 24.22.3. Parentheses were retained. Columns start at one, with literal keys located at their opening quote. The case table instead locates the first letter. The parser does not decide what the identifier refers to or whether an optional branch will be taken. Multiple nodes in a single input have separate ordinal numbers.

The member cases that pass a grouped read and that read from a returned object have the same reported names and members in both use maps. They need different answers. A change that simply skips closing parentheses can turn a miss into a false alarm. Keep the original reader and configured list until a separate change can be verified.
