# The warning at the far edge

Teaching entry 4, step 3. All holds remain. fix.patch takes 654bf6245785604d081c90ae047095f2b39c0273 to 0c48eb41a41944ed94827305e7e8c93455f22b1e. whole.patch takes pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to the same tree. Verified both round trips with the normal index, syntax, whitespace and reverse applicability. Only game/lessons.js changes in this increment. Both previous outputs are intact.

## Readings taken

The unchanged gains check stopped at 217 on the previous tree. Shared round news occupied the banner. The combined wrap and dash warning had no space at pickup. Nothing in the log, status or banner had warned the player about the lethal dash. The refill took the voice on the jump and kept it on landing. There was no false binding. On the same board pressing Up then E on landing blew up. Straight E survived. This is a missed danger warning.

The earlier change had given a refill waiting for its first chance the same priority as one that had held the voice and lost it to a warning. An older refill now gets that priority only if it has its own hold callback. The current offer still owns its receipt. A genuinely displaced refill can still come back before an earlier wrap duration. The turn that takes the apple still has the original priority over old counts.

## Fixed moves and limits

The new check failed on the same missing warning before the change. After the change it passed, as did unchanged gains, crossplay, crossplay2, expire and choiceread2 --fixed --expiry --expiry-fixed on Node 24.22.3. Other earlier fixtures were outside this follow-up. No change to their expectations.

The check uses the expire harness with the mixed board from gains. In both pickup orders with keyboard and touch, a plain dash from (20,0) eats a leaf and a golden apple, leaving the player at (22,0). Shared news has the banner. Two holes and the nearby head block the warning at pickup. A jump clears the hole at (23,0) just before the wrap ends. In the synthetic placement the warning remains unread in flight. It speaks on landing at (0,0) without a key. Down reaches (0,1) with both charges and the warning intact. Dashing ahead reaches (3,0), leaves one charge and lets the refill speak and count once. On keyboard, Up followed by E from (0,0) blows up.

A warning can still have no place before a press. There is no guarantee a player has read it by landing. No changes to input, rules, placement, receipt accounting, storage keys or first crash. Actual fit, comprehension and guest delivery remain unverified.

Read gains 160–226, relevant lesson, Chatter and banner paths and the permitted fixed-move harness, with the earlier project, security, privacy, shape, test and design readings. Real engine moves and Chatter, inert receivers, synthetic boxes and time, in-memory receipts. No live game, device, rendering, audio, AI choices, real storage, network play, studies, measurements, suites, gates, helpers, commits or publication.
