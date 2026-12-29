# Independent review of the result-card test

**The proposed block reproduces the badge defect and distinguishes the actual correction.** On main its first failed assertion was 7, the quiet wake value. The revised detached hunk passed all 22. This is valid evidence at the card boundary. It supplies an earned result and reset transition, so it cannot establish whether the controller awards a record or whether a browser user can reach the transition.

## Sensitivity

I ran the isolated insertion against targeted in-memory changes. It rejected a hard-coded 18 on assertion 13, rereading saved Best on 7, correcting only wake on 8, writing Best back on 9 and repeating effects on 11. Four incorrect variants still passed all 22. I would tighten three parts of the test before relying on it for those cases.

- **Final records.** test.patch lines 49–53 keep the book empty. In solo play after this early clear, game/round.js 260 and 306–313 write three rival rows before the final card. A fix using the result only when the book is empty therefore passed, yet could still announce zero. Seed those three rows with distinct synthetic ids before the final card. Check that only rival rows remain, Best and played are zero, and the name row stays hidden. This was the most consequential gap.
- **Stale text.** Lines 9–16 start each score with a fresh element. Reusing the previous badge text whenever present passed both scores. Initialize the same element with the previous hidden text for 17 before the first card. This adds no extra transition.
- **First card.** Line 35 counts one status without checking its award or the initial name offer. Omitting the award from that status or suppressing every name offer passed. Check the marker in the first status and the initial visible row. The manufactured two survivors put the stored player at projected rank three (game/cards.js 46–57, 83–89).

The hand variant in check.mjs made these changes only in memory. It kept the main failure at 7 and the detached correction green, and rejected the four additional changes on 8, 2, 2 and 2 respectively. No defect in the correction was found. No finding here requires changing the product.

## Limits

Node 24.22.3 against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Reviewed the detached test, runner and report, the revised one-hunk correction, and the named current sources. The sensitivity probe uses the isolated block, actual player helper and document double from tools/records-test.js, records.js and game/cards.js. It records the first failed assertion with a local counter instead of stopping the process. The probe supplies time, randomness, inert controls and synthetic storage. The full file, other suites, real storage, rendering, audio, browser and gates were outside scope. All prior evidence remains unchanged.
