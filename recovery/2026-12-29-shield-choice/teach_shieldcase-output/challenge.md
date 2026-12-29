# First golden apple, entry 4 step 3

Stance: adversarial.
Score: 7/10 for the increment. Hold for the lost refill lesson.

## Findings

**Blocking.** game/lessons.js 104, 198–201, 268–269. An exhausted player who just ate gold can immediately jump. Neither replacement line teaches the full refill. The early return also skips the banking banner on this pickup. Even a later banking lesson says meals top up stamina, which does not tell the player that gold can restore a completely empty bar. The guide and stamina cues retain information, but the one-time explanation is gone.

In the fixed rules case, a length-three snake ate a golden apple with a hole ahead and one on either flank. It had been unable to afford either plain power. All three crawl choices killed it. A plain jump straight ahead landed safely two cells on with the shield intact. That press after ordinary food killed it. The earlier staged lessons offered the explicit full-stamina banner on the same gold board and the jump worked there too. The proposed voice correctly warned against trusting the shield, but omitted the resource that could get the player out. This is a plausible missed escape, not evidence anyone would have read either line before moving. Keep a one-time explanation of gold's refill, separately from the one-idea shield line.
Rule: core/kinds/game/game-design.md, No rule untaught.
Job: asked.

**Nonblocking.** game/lessons.js 100–104 and 269. A player who first gets room to read at five learns only “My shield won’t save me at 3.” In the corner fixture a queued escape and the other head kept the first offer out. The first successful placement was at length five. It spent the round's only shield lesson. At six a wall crash saved all tail and stunned the snake. The warning remains literally true, but omits what the shield can now do. The earlier banner named one bump but wrongly suggested protection at three. Consider “I can shield my tail once at 4+.” (32 characters) for a line that works across growth without promising survival.
Job: unforeseen.

## What held

A crash at four with the only escape under the tail cost one segment, kept the shield and invalidated the still-unplaced positive line at three. A shielded crash consumed protection and cleared the line. At exact expiry pending and visible lessons dropped. Only an actual first fit spent the round flag. No rules change or further blocker found in the increment. The held crash text and guide were left alone.

## Evidence and limits

Node 24.22.3 passed check.mjs with --compare and the earlier staged game/lessons.js supplied on standard input from tree c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. The candidate tree was 66186388b307c85be83e30f8ad0b2b4b7fea2cb1. The script asserts observed behavior including the teaching gaps. It uses fixed human actions and Chatter's teach, current, reserve, spot, hide, display and drop logic with inert records, supplied coordinates and a 140 by 30 box on 360. The expiry checks advance a synthetic clock. No actual display, sound, storage, AI decisions, full suites or measurement. Frequency, readability, actual fit and reaction are untested. All holds remain.

Readings taken include AGENTS and imports, other-builders, reviewer and both review guides, SECURITY and wording guidance, bugs, game design, test and shape guidance, the teaching entry and handoff lines 249–275, design 30 and the golden apple and stamina passages. I read the proposed patch, report and check, the lessons and Chatter paths, player selector, rules setup and relevant food, stamina, crash and step passages. No helpers delegated.
