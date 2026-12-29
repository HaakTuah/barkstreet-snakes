# Offline Hall rank regression

`rank_regression.patch` adds five checks at the end of `tools/records-test.js` on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It preserves all 49 existing checks. No configuration, discovery, selection, gate or baseline changes.

## What let it through

The records suite checked saved rankings without asking the death card for its estimate.
The card counted survivors and missed rivals whose results were waiting to be saved.
The new cases compare the real `yourRank` with the completed Hall and pin both the expected overall rank and personal rank 1.

The player ate five and lasted 62 seconds. With two snakes alive, another snake fell on the same tick. With four, five or six food, that rival puts the player at overall rank 3, 3 or 4 respectively. An equal score leaves the older row ahead. The fourth case models a card revisited after a later loss. The player placed fourth, and the rival placed third with less food. The player must still rank fourth.

The fifth case covers the opposite order. A rival ate six but went out fourth at 61 seconds. The player must stay third despite eating less. The four earlier cases allowed a comparison that counted more food even at a worse place.

## Local results

| Tree | Passed | Failed | Not run | Exit |
| --- | ---: | ---: | ---: | ---: |
| Clean base | 49 | 0 | 0 | 0 |
| Test patch alone | 51 | 1 | 2 | 1 |
| Test and supplied fix | 54 | 0 | 0 | 0 |
| Temporary faulty comparison | 53 | 1 | 0 | 1 |

On main the six-food shared third gave overall 3 early and 4 in the completed Hall, personal 1 both times. The harness stops on the first failure, so the two different-place cases did not run there. The earlier four-case proposal had 53 passes with the fix and one unrun case on main. Adding one case accounts for both changes.

For the control, the test temporarily changed the single expression `r.place === mine.place && r.eaten > mine.eaten` to `r.eaten > mine.eaten` in the fixed script string before VM compilation. The first four cases passed. Only the fifth failed, with 4 early and 3 final, personal 1 both times. The control left product files alone and is absent from the saved test patch.

Reproduce in a disposable clean checkout at the revision above with Node v24.22.3. Keep the two output directories beside it. Run each line separately. The middle Node command should fail.

```sh
node --permission --allow-fs-read=. tools/records-test.js
git apply --whitespace=error ../rank_regression-output/rank_regression.patch
node --permission --allow-fs-read=. tools/records-test.js
git apply --whitespace=error ../earlyrank-output/earlyrank.patch
node --permission --allow-fs-read=. tools/records-test.js
git diff --check
```

The test patch passed an apply check against the clean index. The supplied fix applied unchanged for verification and was reversed afterward. Whitespace and final test diff comparisons passed.

## Scope and limits

The existing in-memory player fixture supplies the genuine records API. A Node VM loads the entire local card script with inert event targets. Synthetic results, fixed row IDs and dates drive the reads and writes. Placement, the watch transition and delayed inserts are scripted. The check does not exercise the engine, real storage, card display, focus, carving, browser, online play or a complete round. No other suites, simulations or project gates ran. All integration and delivery holds remain.

Read the project instructions and imports, other-builder and tool guidance, test-writing, bugs, code shape, security, input and user data rules, relevant design 43 and 42 sections, the supplied proposal, the records test and its dependencies, card code, placement and save paths. No additional issues identified in this scope.
