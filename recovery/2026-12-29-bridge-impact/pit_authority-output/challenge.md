# Failed flash creates a false crossing

**Block adoption of the second patch.** It changes a surviving walk into a fatal fall and changes a follower’s collision on bark. A separate cut leaves the removed head deciding whether a crossing is open. These findings concern the candidate’s own rule that a crashing bridge offers only what it keeps. Neither requires a decision about shields, landing credit or new entry on a scheduled tip.

Adversarial local review at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Letters indicate normal seat order. Each case takes one step with three humans.

## Blocking — a failed flash loses five

A walks east from (9,3) through (6,3) toward (10,3). Pits are (10,3) and (10,4). B flashes east from (12,3), followed by (11,3), (10,3), (10,4). C flashes north from (10,1), with a straight body south. B ends at (14,3) clear of both pits. C reaches row zero, hits the edge, loses five and survives. At length eight it retains rows 0–2. At nine it retains 0–3.

| Setup | Base | Second patch |
| --- | --- | --- |
| CBA, eight | A bounces, alive | A falls, dead |
| CBA, nine | A bounces, alive | A crosses, alive |
| BCA, eight | A falls, dead | A falls, dead |
| CBA, eight, follower | A bounces, B hits A on bark | A falls, B passes unharmed |

A bounce leaves A at (9,3) length three. A fall leaves A dead at (10,3) length four, fatal class `hole`. Crossing keeps all four at (10,3). These checks leave the attribution of a refused entry open.

In CBA the initial mark belongs to B. Its advance removes the mark as (10,3) becomes its departing tip (`engine/step.js:137–145`, `engine/powers.js:325–328,355–370`). C is already in the crash map when A is evaluated. The candidate correctly rediscovers C, but `engine/pits.js:31–34` applies a fixed loss of three. Segment index 3 passes 3 < 8 − 3 and fails 3 < 8 − 5. The real cost comes from `engine/crashes.js:161–171`. A enters without support and falls after movement (`engine/step.js:334–356`). BCA shows the estimate was already wrong when the mark survived. The patch extends that failure to CBA. Length nine shows why simply discarding every failed bridge also fails.

For the follower, add pit (10,2), bend A’s tip to (7,4) and flash B west from (9,4), (10,4), (10,3), (10,2). On base A’s crash restores its tail before the next collision pass (`engine/step.js:229–238`). B hits it and stays at (8,4), length three, killer ID 2. On the patch A’s tail leaves before the fall. B reaches (7,4) at length four. The bark branch itself still reads the original mark.

Use the actual loss rule for known crashes with a separate treatment of fatal crashes. A shield can still be relinquished in the room check. Reusing `lossOf` alone does not settle that timing. Design 40, “A failed flash” and “A snake across a pit is a bridge”, and design 41, “Crashes, not deaths”, explain the expected loss, retained support and propagation.

Job: unforeseen

## Blocking — a removed head still vetoes support

Only (10,3) is pit. A heads north from (10,4). B faces south on (10,3) over C. C turns east from (9,2), flashing through B’s neck at (10,2) to (11,2). C keeps the segment at (10,3). B dies by cut before crashes. A should cross on C. Instead A stays at (10,4), losing one in both versions. Base credits the wall, while the patch credits C, ID 0.

The new occupant filter excludes B, but the following head check uses every live snake (`engine/pits.js:20–30`). B is in `gone` and absent from movers, yet remains alive until after crashes (`engine/powers.js:340–345`, `engine/step.js:191,343`). B still vetoes the recovered bridge. Check heads among the same valid ground occupants. The same unrestricted check can see a lifted head over a bridge, even though a ground snake passes underneath. That flight concern is by inspection only.

Job: asked

## Scope and replay

The named caller destructures the new result and passes `gone`. The public exports at `engine/step.js:394–397` omit the helper. No claim about unexamined callers. Booms still bypass body hits as entrants. A doomed bridge cannot support entry, though its body may still be blamed. Moving tips normally drop out while growth and stun hold them. Bumped snakes retain a ground mark including the tip (`engine/crashes.js:218–220`), so the exception matches the stamp but still needs the correct crash loss. Multiple valid blockers can retain seat-dependent attribution. By inspection each in-bounds check now returns an object. Pit checks allocate an occupant array and may scan each body twice per pass, even for an unmarked pit. Capturing the matching segment once would avoid a second search. No performance measurement.

From a disposable checkout at the pin run `node ../pit_authority-output/check.mjs` with Node 24.22.3. Apply `git apply ../bridge_policy2-output/fix.patch` and repeat. Both exit 1 for failed expectations as recorded above. No setup assertions failed. Reversed the exact patch and verified both engine files match the pin. These are hand-built local inputs. No generated history, frequency or general order-independence claim.

Read project instructions and imports, other-builders, reviewer and review guidelines, security and privacy, bugs, tests, test writing, relevant strength, run, tools and cleaning guidance, current design 40 and 41 passages, the supplied second report, patch and overlap challenge, named engine, tuning and fixture passages, game-files and seeded. Only the focused offline script ran via the normal loader. No suite, gate or project change. All holds remain.
