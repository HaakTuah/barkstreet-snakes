# The dash after a mushroom hits

Stance: adversarial.
Score 8/10. One blocking P1. Teaching entry 4, step 3 only. All holds remain.

## A charge that the player cannot collect still earns a dash reminder

At game/lessons.js 696–715 and 744–750, the reminder relies on a charge at the ring lasting through landing to clear two layers. A mushroom already flying at the player can make that charge impossible to eat. The guard at 223–224 takes the key away only after the hit. A press made on the preceding view stays armed. This affects both the initial offer and a reminder still showing at 803–806.

At tick 120 head right from (6,9) at length seven with 3600 banked. A leaf or a spill with one of each charge at (10,9) lasts through tick 124. A long bend crosses columns 11 and 12, its head moving away. Jump twice. At tick 122 the fixed ring is two moves away. The player at (8,9) sees “E or Shift dashes. So does a fresh press ahead.” or “A fresh swipe ahead dashes.” A mushroom is already one or two cells below the head, flying up with clear space between them. At 3900 banked the reminder appears a move earlier and remains.

Press E or swipe ahead now. Before anyone moves the mushroom hits, taking four segments. On landing the voice says “Hit! I turn to aim my spit back.” The charge stays under the player. The queued plain dash fails against both layers and kills at three. The relevant order is engine/step.js 42, 162 and 346, engine/food.js 126 and 212–252. No new rival choice is needed. The key describes a real binding. The defect is choosing a fatal example despite the visible loss of the required charge.

Withhold or retire this example when a visible shot already makes the required collection impossible. Preserve an available reminder on a clean miss. This need not predict a future shot or change movement.
Rule: docs/design/40-powers-and-moves.md, Two powers, two presses, Mushrooms come back up and The spit flies along the line.
Job: unforeseen.

## Controls

- One initial jump instead waits for the bend and lands safely at (13,9). Pressing jump again at (8,9) sends it early to (10,9), then straight ahead is fatal. After the initial double jump, Down on landing lives at (10,10). Even after arming the dash, Down redirects it safely to (10,11).
- With the shot three cells away, it misses. The charge is eaten and the queued golden dash cuts both layers to (13,9).
- On that miss with a mixed spill, a wrap ending, shared news and a hole above the landing, the voice warns of returning edges then adds the dash danger on landing. No control is offered. Up then E explodes. A straight dash cuts through to a golden apple and the refill speaks over the shared news.

## Verification and limits

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus the supplied crossplay3 whole patch yielded 0c48eb41a41944ed94827305e7e8c93455f22b1e. Run check.mjs from the checkout with Node 24.22.3. Syntax and observation passed. Adding --fixed failed with eight distinct cases across both inputs, by pickup, first or retained and distance. No repair tested.

Read the project imports, other builders, reviewer and both guidelines, input and security, tests, shape, bugs, game design, teaching entry and handoff, designs 09, 30 and relevant moves in 40. Checked the assigned prior reports and challenge, crossplay3, expire and choiceread2 fixture paths, lesson, input, banner, Chatter, engine order and food, movement, weather, tuning and setup. Adapted the expire harness with seeded fixed human moves, real Chatter and inert recipients. No game edits, other helpers, device, rendering, live play, network play, audio, AI decisions, real storage, studies, timing measurements, suites, gates, commits or publication. Physical visibility, reading speed, guest delivery and more complex projectile paths remain unverified.
