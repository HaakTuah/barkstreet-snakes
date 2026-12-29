# Local records proof for #843

Run `proof.mjs` with Node 24.22.3 from the root of revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The script checks the source digest and loads only the inspected `records.js` into fresh VM contexts with synthetic in-memory storage, a fixed time and explicit IDs. Exit 1 reproduced four failed assertions and ten passes in `result.txt`.

## Name round trip

Design 43, “Names and carving”, and the existing assertion at `tools/records-test.js:96` support a 16-code-point limit with no split surrogate pair. With 15 x characters followed by 🐍, the cleaner and setter preserve all 17 UTF-16 units. The getter and the next local score each end with an unpaired surrogate. With 🐍 first and 15 x characters followed by an excess z, both reads lose the last retained x. The 14 x plus 🐍 control passes.

`records.js:113–116` slices by UTF-16 unit. The setter at 210–215 uses the code-point cleaner at 39–41. The local result at 172 takes the getter's value. A separate bug fix could share the setter's clean-and-default logic with the getter, retaining the getter's string type check, empty-name fallback and legacy default mapping. Assert exact equality after reading and recording. Avoid treating the broken output as a cleanup invariant.

This is a records API finding. Both fields at `index.html:121,127` declare maxlength 16 in UTF-16 units. No browser path or broader grapheme rule was established.

## Truncated JSON

The “Corrupt stored stats” case at `tools/records-test.js:98–101` uses the empty map at 16–18. It only checks the first count. Supplying a truncated synthetic object gave an empty result, then a fresh VM read the correct one-result totals. Add this distinct recovery assertion before cleanup, retaining the empty-start case. No production recovery change is indicated here.

No repository files changed. Project suites and gameplay were outside scope. This is limited evidence for the two cases.
