# When a callback’s local call looks external

In `game/screen.js` on [the original main tree](RESTORE.md), the identifier at line 272, column 98 calls the function named at 270, column 11. This is a named function expression invoked at script level. Its own name is visible to the callback inside it. The outer script does not acquire a declaration from that expression.

The parser found exactly two identifiers spelled watchDensity in the 27,298-byte file. The caller is in a parameterless arrow inside the named expression. The installed reader placed the line 272 call in both the all-uses and free-uses maps. **That free entry is an error on a real input.** The file was read as data. Nothing on the page ran.

| Input | Lines with uses | Free lines reported | Free lines expected |
| --- | --- | --- | --- |
| Complete original script | 272 | 272 | None |
| Separate invented example | 4, 6 | None | 6 |

The invented example encloses the exact four lines 270–273 in a function and adds a separate read afterwards, still inside that outer function. The original recursive call remains in place relative to the excerpt. The outer use exists only in this example. The name handler at lines 128–129 of the reader skips binding at the script root. In a function it instead gives the surrounding scope a name that belongs to the expression.

## Why the existing check can still pass

An exact, case-sensitive search for the ASCII spelling `watchDensity` in the 132 frozen local page scripts found two occurrences, both in this file. Those scripts total 1,641,055 bytes. There is no other file that supplies this spelling as a shared name. The original `tools/dev/audit/uses.js` first looks for declarations, then for other files that refer to them. A bare crossing requires a different part. The name is absent from the 19 configured crossings. An extra free mention does not itself add a crossing.

[The earlier check](../2026-12-27-handover/READS.md) measured list membership. [The result register](results.tsv) distinguishes the original file from the separate source examples. No exemption, baseline or policy was changed.

## Two different selections

[The 73-script inspection](page.tsv) used six root scripts and the game, chatter and render folders. Among 655 function spellings it identified 609 root declarations, 45 nested declarations and this one named expression. Six async declarations are already included. The ten apparent class keywords were string or template text.

In this smaller selection, all 14 standalone Peer spellings were in the designated entrance, `net.js`. [Positions](entry.tsv) include four direct dot occurrences. No literal candidate was present in the other 72 scripts. For that specific scan, 59 scripts were outside scope, as were escaped or constructed names and indirect references. The separate 132-file check counted only the spelling watchDensity. Neither finding generalizes to the other question.
