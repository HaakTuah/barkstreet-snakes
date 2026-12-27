# Which browser dependencies are visible

The project at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` already assigns sources to systems in `checks/shape.json`. The installed core's import reader and the project's shared-script checks answer different questions. Keep both.

## Where a dependency can hide

- The 132 local scripts in `index.html` span 11 of the 12 declared systems. Tools form the twelfth. The page loads classic scripts in document order. The import count on those scripts is zero. A script can still use a name or property created by another script.
- The project crossing check uses seven parts. Its root group combines five of those systems. For example, `online.js` uses `SnakeRecords.cleanName` at line 125. The shape file separates online from records. A within-root reference never crosses a part boundary there.
- The engine may use `SnakeAI.decide`. It may not take `SnakeAI.PERSONAS` through that namespace. The 19 listed bare-name exceptions are a different permission. Bare uses such as `PERSONAS` in `engine/core.js` cannot be evaluated just by looking for `SnakeAI.`. An entry in the exceptions does not establish the intended owner of a particular read.
- A name can also look shared when it is local. For example, `key` in the loop in `chatter/impressions.js` lines 6–9 refers to a loop binding. The shallow name reader can associate the same spelling with `engine/core.js` line 51. Inspect the scope before treating an allowance as a necessary dependency.
- PeerJS is loaded outside the import graph. A package declaration can document the intended wrapper. A rule based on imports alone will not recognize `window.Peer`. Use the existing net entrance to check these direct references.

## One bounded comparison

On 27 December the unchanged crossing checker and a separate companion were each run once on the same 132 source blobs, provided as text with the index. The companion used the existing free-name maps and the entrance from `checks/shape.json`. It exempted the exact net entrance. It did not grant all root scripts access to the constructor.

| Input | Exit | Output | Error output |
| --- | ---: | --- | --- |
| Original reader | 0 | 11 lines, 494 bytes | empty |
| Reader with the direct Peer check | 0 | 16 lines, 741 bytes | empty |
| Companion and two forbidden uses | 1 as expected | empty | two findings, 225 bytes |

The last case added separate script tags for a conditional Peer read in a root sibling and the restricted engine member. Both source strings began with an unconditional numeric throw. The reader reported both dependencies without executing the scripts. It stopped before its built-in cases. The five extra companion checks include shadowing and comment controls. No game code, page visit, network or package loader ran.

SHA-256 of the nonempty stream for each row in order

    d6a0bf42fde01cf5589834c5d609217d268af76aff34c91a688dbaa2f2e3d1db
    35005bdad0e0382f5e08c67ea2350df8e290bfc686c3799a4569b68c3c2806a0
    ac10bc000bca3562aaf7719bb728f9304e677cf70b4ede2554aa09c90eef51ea

The earlier isolated synthetic comparison stopped during its supposed permitted case, before the predicted output was obtained. The producer exited 0 and the consumer exited 1. It remains unresolved. Its result supplies no positive or negative verdict. The table is a separate direct reader comparison using the page list. It did not repeat that harness.

## How the comparison was isolated

Keep [the supplied extra tags and text](canary.json) as inert data. [The stream table](streams.tsv) gives the exact expected and observed lengths and digests. The synthetic case appends the indicated text to a separate copy of the index. Its two additional files belong only to that data directory. No source from that directory is ever loaded as a module.

Each reader runs in its own tools directory. On main the inputs are `tools/crossings-test.js`, `tools/crossings.json`, `tools/dev/audit/uses.js`, `tools/dev/audit/free-names.js`, `scripts/js-text.js` and `tools/ok.js`. The [companion](options/peer-use.patch) changes two of them and also reads `checks/shape.json`. The page input is the original `index.html` and the 132 local scripts it names. No other files are needed. The separate data root is given to `tools/crossings-test.js` with its `--root` option.

The checks used local Node 24.22.3 with string code generation disabled, permission mode and individual file read grants only. The main, companion and synthetic cases respectively used 139, 140 and 142 grants. All three used empty standard input, no preload, no application entry, no browser, and a 15-second cap. A generic nonzero exit is insufficient for the last case. Both specific findings and the complete stream must match.

## Decision

Keep the current baseline, system assignments and runnable test selection. The small companion tests direct references at the existing entry. Aliases of the window, bracket reads, destructuring, inline or unlisted scripts and actual runtime behavior remain outside this result. Its two new require expressions would affect the reader's import count. Measure the exact candidate again under the existing gates before using new counts. There is no change to main or recommendation to convert the project to modules.
