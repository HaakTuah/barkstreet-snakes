# A real bridge after an air bump, and a jump that both proposals hold back

**Blocking for both proposals.** In the replacement for `render/lead.js:105–110`, the sole flier's current head over a pit rules out a bridge. A rider can still *jump* there. When another flier hides a legal landing from `hopsTo`, `predict` falls through to that bridge check. Both proposals now suppress a real first step. Main advances incidentally, without correctly predicting lift. The jump and turn were already queued. This concerns the raw advance in design 42, Controls that keep up. No frame or final pose was measured.

Job: unforeseen

## Fixed move-three checks

Main is `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. First and second are the exact bridge replacements in `lead_plain-output` and `lead_plain2-output`, respectively. Advance means east by 0.25 and 0.5 cell at those fractions after meetings. Hold means zero. All give zero at centre.

| Third human | Rider input | Main | First | Second | Rider after step |
| --- | --- | --- | --- | --- | --- |
| Adjacent, jumps | East | Advance | Advance | Advance | Crosses on the restored bridge |
| Adjacent, crawls | East | Advance | Advance | Advance | Crashes into hole |
| One cell farther, crawls | East | Advance | Hold | Advance | Crashes into hole |
| Flying north | East and jump | Advance | Hold | Hold | Flies into (10,3) |
| Flying north | East | Advance | Hold | Hold | Crashes |
| Flying south | East and jump | Advance | Hold | Hold | Flies into (10,3) |
| Flying south | East | Advance | Hold | Hold | Crashes |

The rider starts north from (9,5), crawls straight twice and queues east at (9,3) before the preview. The first jumper starts north from (10,4), jumps once before move one and has its neck at (10,3) at the preview. Only that snake covers the target. All boards have three humans.

**Ground crossing.** Pits at (10,3) and (10,1). A folded tail makes (10,2) a hurdle on bark at takeoff. The third human starts east from (7,1), presses jump once at (9,1) on move three, and bumps the jumper at (10,1). The engine clears both flights and marks their bodies on the ground before `bridgeAt` (`engine/crashes.js:202–221`, `engine/step.js:192–211`). The jumper stays at (10,2) and its retained neck supports the crossing. All survive. Omitting the third player's press loses that support. Moving the third start to (6,1) makes a new jump into (10,1) impossible this turn. I found no incorrectly suppressed grounded crossing here. A blanket rejection for a continuing plain flight over bark would lose the first crossing.

**Jump takeoff.** Pits at (10,2), (10,3), (11,3), (12,3). A straight third snake double-presses from (13,4) north on move one. Alternatively it single-presses south from (13,1) over an extra pit at (13,2) and its folded body. Both routes leave (13,3) in the third snake's lifted path as it flies on. The first jumper lands that move. The rider's single jump over the three holes finds (13,3) free in ground marks (`engine/step.js:135–144`, `engine/powers.js:129–147`). Preview occupancy includes the lifted cell (`render/lead.js:19–37`), so it sees no free landing. The engine accepts the rider's jump, advances to (10,3) and plans to land at (13,3). Only the takeoff was tested. There is no claim about eventual landing. With the first jumper still airborne over one more pit, an attempted jump can bump its lifted neck instead. Landing on this move matters.

**Smallest limit.** Leave the old guess intact when the rider has asked for a jump, including one the preview thinks fails. For plain flights over bark, the second proposal's restriction to no other living snake is easier to justify than a new global helper. It leaves a false advance with a distant third player. The present head over a pit independently disqualifies the sole bridge for a grounded rider. These are review recommendations only.

## Verification

Run `node ../lead_bump-output/check.mjs` from the pinned checkout on Node 24.22.3. Seven three-step boards passed the characterization assertions. The checker uses the rules setup, game file loader and seeded randomness, and evaluates only the isolated preview arithmetic with each supplied hunk substituted in memory. The initial cross-context array assertion needed a local array. A first jump attempt into a continuing flier did not move, so the landing case removed the extra pit. No repository edits, suites, gates or renderer. All holds remain.

Read project and imported guidance, builder, review, security and privacy, bug, cleaning, test and shape guidance, design 03, 40 and 42 sections on bridges, jumps, bumps and preview, the supplied lead investigation and challenge, both replacements, and the relevant passages in lead, step, powers, pits, crashes, landings, tuning and the three replay tools.
