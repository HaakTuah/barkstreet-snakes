# Reading a name after a loop

**Keep the installed reader and crossing list.** The [braced-loop proposal](../2026-12-27-boundaries/CROSSINGS.md) fixed three small examples. A new text comparison found two additional misses. All of these findings concern the checker. They establish no change in the game.

## The unchanged page list failed

Using the same index and 132 scripts as inert text, the unchanged crossing test with only the proposed free-name reader substituted exited 1. The sole diagnostic said chatter no longer uses the engine name key. The 19 in the message counts configured entries. The process stopped before the next ten controls. Zero output bytes and 189 diagnostic bytes matched the forecast. No page code ran.

The static check found 239 braced single-name loop candidates, including the one at chatter/impressions.js. Among the other 238, eight possible same-name overlaps with another part resolved locally. This is not permission to change the allowance. A real read can disappear from the measurement as well as a false one.

## How the proposal can hide a real use

In the following five lines the only outside use of the loop name is on line 4. Treat these lines as text.

~~~text
for (const key of items) {
  if (flag) /\{/.test(text);
}
key(value);
if (flag) /\}/.test(text);
~~~

The helper leaves two braces from the regular expressions visible after the condition. Matching brackets then gives the loop a false end on line 5. The proposed local interval includes line 4. A matching bracket type is insufficient to rule that out.

For the member case, replace the loop name with SnakeDemo and the fourth line with `SnakeDemo.mark(value);`. For each control, parenthesize the two entire regular expression literals. Both readers saw a mention on line 4 in every case. The following table shows the remaining free references.

| Case | Original | Proposal |
| --- | --- | --- |
| Bare key | Line 4 | Missed |
| SnakeDemo.mark | Line 4, member mark | Missed |
| Bare key with parenthesized patterns | Line 4 | Line 4 |
| Member with parenthesized patterns | Line 4, member mark | Line 4, member mark |

The comparison exited 1, with 217 output bytes and empty diagnostics. See [stream identities](results.tsv). The supplied strings were never executed. The grouped global receiver and block var errors in the earlier set are separate. A text search of the 132 page scripts did not demonstrate a live crossing from those two earlier errors. All four literal var matches were CSS in strings. Of 83 possible grouped receivers, 27 began in comments, 50 read a call result, four a constructed value and two a compound expression. A source search has limits. Dynamic accesses and other source forms can escape it.

## Ten different names with direct witnesses

[The witness table](witnesses.tsv) locates direct reads of all four configured game names and all six render names in main. Seven are shorthand exports and two are bindings of window.TUNING. For eight names, the matching namespace accepts the caller. The two exceptions have different causes.

- The render part takes PERSONAS directly. SnakeAI exposes it. The current allowed namespace callers omit render.
- The game calls inRingReach in the shared script scope. There is no identically named member in the inspected SnakeRender object.

A permitted spelling alone does not establish the same value, receiver or initialization time. No substitution or configuration change follows.
