# A failed flash can erase another snake’s bridge

Challenged 2026-12-29 on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Adversarial local review. **Blocking for adoption.** The proposal fixes one third-body interaction but makes another depend on seat order even when the incoming rider always moves last. The shorter rider can die with an independent bridge still under its target.

## One step, three humans, normal IDs

A heads east from (9,3), with three cells behind it. B points north in (10,1) through (10,4). C points east from (12,3), followed by (11,3) and (10,3). Only (10,3) is pit. C has one growth pending. B uses a plain flash, advances to (10,0) and hits the edge. B loses one and ends at length three. C reaches (13,3) at length four and its tip remains at (10,3). Letters below are seat order.

For the survival case shorten A to three, give C one remaining tick of stun instead of growth and place a second pit in front of C at (13,3). C stays at (12,3) length three. In every flash row B no longer covers the target and C still does. No jump, landing state, cut, shield or other power is needed.

| Setup | Base | Candidate |
| --- | --- | --- |
| Growing C, BCA | A crosses | A crosses |
| Growing C, CBA | A crosses | A hits rim, loses one |
| Stunned C, BCA | A crosses | A crosses |
| Stunned C, CBA | A crosses | A dies at rim |
| Growing C, ABC | A crosses | A crosses |
| Growing C, ACB | A hits rim, loses one | Same |

Crossing puts A at (10,3) alive at full length. Rim leaves A at (9,3), length three, impact credited to wall with no killer ID. The death class is `tiny`. The ACB discrepancy predates this patch. The CBA losses are new, and BCA versus CBA holds the incoming rider’s seat fixed.

## Why

1. Both B’s penultimate cell and C’s held tail mark (10,3) in `engine/step.js:137–145`. Only the last owner is stored.
2. B advances one cell before its crash. The old penultimate cell becomes B’s new moving tip. In CBA, `engine/powers.js:325–328,355–370` clears the entire mark since B owned it. In BCA the owner is C, so the mark remains.
3. On the base, B crashing before A re-marks the cell (`engine/step.js:229–238`). B cannot support A after losing one, but the mark lets `engine/pits.js:12–23` find eligible C. The patch skips the write on a pit. Its early occupancy check now rejects C in CBA before inspecting any bodies. Where A is first the old crash write was already too late.
4. The support rule in design 40, lines 190–211, requires C’s retained body to count. This finding holds even if B’s departing tip is categorically excluded. Preserve independent occupancy at the point a mark is removed, or establish pit eligibility from actual remaining occupants before using the stamp as proof of absence. Reinstating B as owner would again risk crediting the wrong snake. Neither alternative was implemented.

Job: unforeseen

## Other interactions

- **Third mark without a usable bridge.** A goes east from (9,2), B heads north from (10,0) with length three, and C is on B at (10,1) with its neck at (10,2), turning west. Both shared cells are pit. C marks A’s target but cannot offer a new crossing because its own head is over pit. ABC hits C. On base BAC, B’s fatal edge crash makes its tip eligible and A crosses, then survives on C’s retained body. With the patch both orders hit C, losing one with C’s correct ID. The new eligibility bound addresses a genuine gap. A head directly on the target would veto entry before this test, and a sole other eligible body would support A on its own. Neither isolates the bound.
- **Walking controls.** Replace B’s flash by a northbound body from (10,0) through (10,3). B loses one at the edge. Both held-tail cases cross in BCA and CBA in both versions. The moving tip is omitted from initial marks, so C’s mark remains.
- **Shield.** Remove C. B crashes shielded, spends the shield and loses zero. In AB and BA a stunned rider already on the tip lives there on both versions. A new approach hits the rim in AB on both and in BA on the patch. BA originally credits B. Denying entry here while supporting the stationary rider remains a design choice.
- **Bark.** AB and BA both enter the ordinary departing tip and hit B’s crashing tip, losing one on impact. A follower going east from (5,3) hits A’s restored bark tail and loses one in CAB and BAC in both versions. Only A’s impact attribution changes in BAC, from B to wall.

## Evidence limits and replay

Overlapping bodies on a pit are consistent with walking over a bridge. For the stunned example B could crawl from row four over C’s held tip to row one during three moves of a four-tick stun (`tuning.js:101`). This is a local geometry argument. No setup proves generation, preceding growth, stun or a full playable history. The fixtures use plain one-step inputs on hand-built boards. No inference about frequency, full order independence, airborne collisions or landing selection.

From a disposable checkout at the pin, run `node ../bridge_overlap-output/check.mjs` under Node 24.22.3, then apply `git apply ../bridge_policy-output/fix.patch` and run the same check again. Both return 1 by design when expectations differ. The base reports earlier rider ACB, other rider BAC, solo shield BA and follow BAC. The candidate reports grow flash CBA, stun flash CBA and earlier rider ACB. Each mismatch is A only. The check compares head, length, life or fatal class, cause, killer, role-normalized killer ID, loss, shield and failed flash. The saved patch was reversed after verification.

Read project instructions and imports, other-builders, reviewer and both review guides, privacy and security, tools, bugs, cleaning, tests and test writing, relevant test strength and run guidance, the design index and current bridge section, the policy report and patch, the order challenge, relevant pit, step, power, crash and tuning passages, rule setup and bridge tests, game-files and seeded. Only the focused offline check ran through the normal loader, with human seats and no autopilot. No suite, gate or project proposal changes. All holds remain.
