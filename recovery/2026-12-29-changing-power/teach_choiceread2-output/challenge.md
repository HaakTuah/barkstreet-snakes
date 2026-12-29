# Dash follow-up

Stance: adversarial.
Score 8/10. All seven earlier cases pass. One new blocking defect remains in the revised ring check. All holds remain.

## A charge that vanishes before landing still earns the key

Blocking. In game/lessons.js 660–677, dashOnRing treats a visible leaf or spilled dash as available on landing regardless of its expiry. This grants the example a second layer it cannot actually cut. The behaviour affects a reminder first appearing in the air and one already displayed before takeoff.

At length three with 3900 banked, head right from (6,9) at tick 120. A rival's long bend crosses columns 11 and 12 and its head retreats up column 11. Double tap or press Space twice. At tick 121 the ring at (10,9) is three moves away. The game names E or the swipe with a charge on the ring that expires at tick 122. Use that control. The charge disappears, the player lands without it, then the queued plain dash hits the double layer and kills at three. Turning down after landing instead reaches (10,10) safely. An expiry of 121 also kills. At 123 the player eats the charge, cuts through both layers and reaches (13,9) alive. A spill containing one dash behaves like the leaf. No rival decision is required.

Check whether the charge lasts through the landing move before relying on a golden cut. For the post-step view that move is game.tick + ring.n - 1. An expiry equal to that move still works because collection precedes removal in fillFood and the tick increment (engine/food.js 10–19 and engine/step.js 383–387). Recheck both entry and continued display. Keep the valid last-tick cut and the warning.
Rule: docs/design/40-powers-and-moves.md, Two powers, two presses and A failed flash.
Job: unforeseen.

## Verification

On Node 24.22.3 the initial difference from the original check was exactly the two pure distance definitions from the landing fixture. They allow the ordinary ring warning to run after withdrawal of the key. No lesson flags or acceptance criteria changed. On b70c70987b6547d424043ecd183b8074fc182be4, observation passed and --fixed failed on all seven original prompts. Applied the supplied choices2 fix.patch in the same isolated checkout. The staged tree was 7552debc4de525fe1b7aef1e6858bd26f49a9b9d. Whitespace passed.

On the revision, check.mjs --fixed passed. The earlier ring edge, hole and body failures and all three pickup label and banner failures are resolved. The thin cut, surviving turn and relocated opposing head controls passed. The unchanged choices check also passed, including the sole golden escape, warning priorities and contested turn.

The optional expiry cases are appended separately. With --fixed --expiry the revision reproduced the defect. With --fixed --expiry --expiry-fixed it exited 1 on the new expectations. No further repair tested. Fixed keyboard and touch actions, synthetic warnings and time, seeded bare boards, real Chatter and inert recipients only. No device, live game, rendering, AI decisions, studies, suites, gates, publication or helpers. The earlier readings stand. Rechecked the revised lesson patch, report, nearby controls, initial challenge, food removal and step order.
