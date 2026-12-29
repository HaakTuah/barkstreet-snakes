# Edge recovery test revision

The test patch adds one block to `tools/rules/23-portals.js` on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Both helpers are block-local. The setup still checks for two head-on crashes at (0,10). The separate outcome helper checks that both heads live, each paid one crash cost, one returns to the meeting cell and the other turns aside. The test keeps the original five calls, the focused driver's opening marker and a single closing brace at the left margin.

Node 24.22.3 ran the inspected focused driver with scripted seats. On the base engine the tied live wrap and both live portal seat orders failed, and both expiry cases passed. With the unchanged engine patch, all five passed. The extra examples of an actual portal crossing, a vertical wrap and the dash response also went from failing to passing. Flat priority, explicit steering, reverse-only access, stunned and absent rivals, and the early-return checks held on both runs.

The diff passed whitespace inspection. The rehearsed engine diff matched the supplied fix byte for byte. Only the test diff is included here. The helper split reduces the number of branches in each function. The shape check and suites were outside this rehearsal and remain unverified here.
