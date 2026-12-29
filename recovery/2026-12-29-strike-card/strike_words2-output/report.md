# A peck beside the mark

Base is main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The lead reported that the installed shape check rejected the original card test's top-level names `peck` and `fall` when combined with the wording patch. The UI parts share one async function (tools/parts.js). The replacement puts those bindings inside one block. Its assertion is unchanged. The previous files and the separate wording proposal remain intact.

## Candidate order and expected observations

1. Against the base, use this directory's test.patch in place of the previous test.patch. It adds one check in tools/ui/02-desktop-death-and-round-cards.js. The existing page evaluator calls howYouDied for a peck and a fall. Expect the peck wording comparison to fail on the base. The fall should still say “You fell into a woodpecker hole”.
2. Apply adjacent.patch to tools/rules/30-outline-floor-fight.js. It adds a defaulted head position to strike. The existing strikes of lengths six and three remain centred with every expectation intact. The extra call uses seededWhile to preserve the suite's shared random stream. It places the minimum-length head at (8, 9), its body extending left and the marked tile at (9, 9). This keeps the mark clear of both head and body. The existing fixture holds the heads still, sets a plus, feeds both snakes and resolves one tick. Expect a dead snake with fatal value pecked and the woodpecker cause. Of the initially intact board, only (9, 9) should become a hole. This rule check should pass before and after the wording change.
3. The separate, original feedback.patch should make the first check pass with “The woodpecker’s strike caught your head”. No change to the fight rules is proposed.

## Verification

- Confirmed the clone's HEAD and compared the initial and restored source diffs with the original card and feedback patches using cmp.
- Ran git diff --check against main. Checked both new patches together with the original feedback.patch using git apply --cached --check against the base index. Also checked both new patches against the working tree with only the feedback edit present. All passed.
- With Node 24, used node --check on the modified rules file. Piped the UI part wrapped in an async function to node --check --input-type=commonjs and checked its embedded evaluator expression separately the same way. All parsed. No game or test code executed.

Read the shared runner, UI test and rules setup, line, feed, quiet, island, cutBoard and strike definitions, and the strike resolution. The extra case uses the existing hand-set zone and does not exercise aiming. The formatter test asserts the shared fact line, separate from a full card render. Actual runtime outputs, the installed shape check, suite interactions, and browser behaviour remain unverified. No project gate ran.
