# Golden pickup before the first dash prompt

Entry 4, step 3, replacement for the first combined proposal. Apply fix.patch alone over staged tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab. The only change is game/lessons.js, blob d4cacd119913c3a49b7f35a203c6a397a50c84fe. All holds remain.

## The escape

At tick 54, 6,210 ms into the scripted round, the exhausted snake of three eats the golden apple at (23,0). Neither plain power was affordable. The refill makes both available. Queue down and press jump. The plain jump crosses the rival body or hole immediately below and lands at (23,2) with the shield still active. Crawling and dashing both end the run at three on each board.

I reproduced the lost lesson. The dash prompt took the free banner as soon as the apple unlocked the move. The queued turn and the other head blocked speech. The first combined fixtures had assumed the player already dashed. The new positive check failed before the revision.

The pickup now reserves the free banner ahead of routine prompts. The same priority lasts for a still-relevant unseen refill delayed by shared news. The dash prompt can come back later. Shared news, immediate feedback on an attempted leap, a threatened landing and urgent hunger keep their own decisions. No change to how powers work.

## Evidence

Node 24.22.3 passed the supplied adversarial check in its fixed mode, the prior combined check and the replacement check.mjs. Syntax, whitespace and incremental patch applicability passed.

- On both boards the new positive check saw “Golden apples refill my stamina.” before the turn, one refill count, an unspent dash prompt and the conditional shield line still blocked. It checked the six action outcomes and that a previously used dash leaves the same pickup explanation.
- With shared news already present and the bubble blocked, the refill took the next free banner. A stale receipt did nothing. Simultaneous last-apples news still spoke first. After a successful jump the dash lesson remained available. A mushroom shrink to three while hungry retired the blocked pickup and gave the urgent line first fit.
- The combined checks retained the two-round limits, ordinary hunger after snow and growth, urgent food each round, separate banking, expiry, replacement, queue and card behavior, delayed fake receipts and denied writes in tab memory.

Tests use fixed human turns, a synthetic clock and geometry, inert receivers and real Chatter selection, placement, banner queue and record adapter decisions. They verify words delivered and the moves taken. No evidence of readability or reaction speed. The refill can still use a free banner alongside shield speech. Such a banner has no personal voice log entry. With both channels blocked until the opportunity ends, an unseen line can be lost without spending its count. No guide or post-crash work. No real game, rendering, audio, network play, storage, AI decisions, measurements, suites or gates.

Readings taken follow the first combined assignment, including AGENTS and imports, privacy and security, bugs, game design, test and shape guidance, entry 4, the teaching handoff, design 30 and food rules. For this revision I used the adversarial pickup challenge and check and compared the lesson, banner and placement decisions against the earlier synthetic cases. No delegated helpers.
