# #898 · A crossing can disappear while another takes its place

On `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, compare the **names and locations**. Both readers report 19 bare cross-part triples.

| Consumer → owner · name | Installed | Parsed | Evidence (one-based line and column) |
| --- | --- | --- | --- |
| root → game · `state` | absent | present | `game/core.js:214:14` supplies `update.js` at 43:20, 43:41, 72:33, 115:16, 121:85. All five were already free in the installed reader. It missed their declaration. |
| chatter → engine · `key` | present | absent | `chatter/impressions.js` at 7:7, 7:31, 8:40, 9:26 and 9:40 binds to the loop at 6:12. The separate `engine/core.js:51` declaration does not supply these references. |

The installed matrix comes directly from `tools/dev/audit/uses.js`. Reconstructing its owner selection for these inputs matches all seven part totals and 1,781 file/name pairs. Changing only the owners yields 20 triples. Changing only lexical resolution yields 18. The latter removes just one of those pairs. Resolving `game/screen.js:272:98` to the named expression at 270:11 also removes an erroneous free use, without affecting the matrix.

## Why earlier numbers differ

* The six local scripts changed since `79f39979` have the same top-level names and grouping in both revisions. In `update.js`, #891 replaced the three reads on lines 112–114 with one at 115. Two reads at 46 moved to 43, one at 80 moved to 72, and the last stayed at 121. That takes seven to five.
* **632 missed bindings in grouped statements** can be reproduced as 631 after a comma plus `PERCH_MIN_PX`, first in the second statement on `render/bird-perch.js:68`. Its companion `PERCH_FLOOR_PX` already counts among the 631. Another missed name, `pitAreaN` at `render/shadows.js:107`, starts a second, single-name statement. Of 2,367 top-level bindings, these 633 and nine namespace aliases or picks at `game/core.js:23–30` account for the difference from 1,725 installed shared names. Of the 631 later names, 309 have another file as a user, across 693 name/file pairs.

## Offline reproduction

From a clean LF checkout of the stated main commit with both historical Git objects available, use Node 24.22.3 and the existing `core/.packages/parser` lock's MIT packages `web-tree-sitter` 0.27.2 and `tree-sitter-javascript` 0.25.0. Set `proof` to this folder and `packages` to that preinstalled parser directory's `node_modules`. Both may be relative paths to sibling checkouts. No installation or game execution occurs.

~~~sh
proof=../boundaries-output
packages=core/.packages/parser/node_modules
git show cbf51b18:recovery/2026-12-27-readers/cases.tsv \
  79f39979:update.js 79f39979:game/book.js 79f39979:game/cards.js \
  79f39979:game/friends.js 79f39979:game/round.js 79f39979:version.js |
node --permission --allow-fs-read=. --allow-fs-read="$proof" --allow-fs-read="$packages" \
  --disallow-code-generation-from-strings "$proof/compare.mjs" "$packages"
~~~

The proof checks input hashes before comparing the frozen 43 Peer decisions and reference columns. The installed reader gives five extra and eleven missed decisions. The independent parse matches all 24 positives and 19 negatives. Other controls cover malformed input, grouped destructuring, an unbraced loop and genuine before/after uses around braces in regular expressions. The four direct Peer selections seen on the page were in `net.js`. The earlier stopped harness was not used.

## Limits and next step

Tree-sitter supplies syntax. The local resolver covers the tested classic-script forms. It does not infer dynamic or escaped keys, alias flow, browser globals, legacy block-function semantics, timing or execution. The same 132 named local scripts are read. The three inline bodies at `index.html:241–252` and `385–388` and changes in HTML tag syntax remain outside this proof. Keep the installed reader, startup contract, checks and allowances. First isolate declaration discovery with a failing two-file fixture for a later declarator and a second statement on one line. Retain the positive reads before and after a shadowing loop when separately testing scope resolution. A count alone cannot validate either change.
