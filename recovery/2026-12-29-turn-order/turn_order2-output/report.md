# Turn order comment correction

Only the proposed comment at game/input.js:56 changed, apart from the patch index hash. The helper attempts a held reversal when pressed in the same tick or less than CHORD_MS ago. Compatibility and available space still matter. Executable code and tests are unchanged from the first proposal.

Reused the original turn_order-output/check.mjs under Node 24.22.3 on the base and corrected proposal. Both passed 49 turn transitions and 3 swipe probes, catching all 4 source mutations and all behavior mutations (25 on the base, 26 on the proposal). Patch application and whitespace checks passed. The scratch checkout was restored. No broader validation ran.
