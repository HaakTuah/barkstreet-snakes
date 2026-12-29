Challenged 2026-12-29 — #843, revision 626653aed2edf3842c4e19ae5f5fdf1189582b7c

The name discrepancy is reproducible at the records API. I found no ordinary local route from either field to a saved name longer than 16 UTF-16 units. Both declare maxlength 16 (index.html:121,127), and prefill uses getName. This conclusion comes from reading callers. Browser behavior was outside scope.

Both counts: 2 shipped callers, 2 traced below. Count with `git grep -nE 'Records\.(setName|rename)\(' -- '*.js' ':!tools/' ':!core/' | wc -l`.

- game/input.js:503 passes the field directly to rename, which calls setName (records.js:219).
- game/friends.js:98–99 passes the field through the same cleaner (online.js:125) to setName. Neither cleaner pass increases length.

Run compare.mjs with Node 24.22.3 from that revision’s root. Each line shows [getter, local row] for current, code-point slice, guarded local rowName and naive cleanName with empty fallback. The 44 comparisons passed against their distinct expected behaviors, including hasName. Each uses synthetic storage and fresh VMs. The blocked case checks same-tab memory and a fresh tab default.

- Current getName and the next row (records.js:115,172) split the final emoji after 15 x’s, lose the final retained x when the emoji leads, and keep eight of sixteen emoji. All three alternatives preserve the setter result. The 16-unit control, empty, absent and spaces-only defaults agree.
- Naive cleaning returns You for the legacy default, setting hasName true while the row says Green. Keep the string guard too, since cleanName coerces its argument.
- Reusing rowName for a string with no AI or friend flag matches Design 43 and preserves exact You → Green. It also normalizes hypothetical padded strings on read, e.g. " You " becomes Green and " Moss  Leaf " becomes "Moss Leaf". The code-point slice alone keeps those raw reads but duplicates the length rule. Neither rewrites the stored name. Treat a correction as a separate behavior change before cleanup.

I read the earlier README, proof and result. Its four failed name checks agree with this comparison. The separate stats test gap follows from tools/records-test.js:16–18,98–101 using empty storage. I did not rerun that case. No project changes, suites or formal clearance.
