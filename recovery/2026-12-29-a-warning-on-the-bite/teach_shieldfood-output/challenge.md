# A bite while burning

Stance: adversarial.

Score 7/10 for this slice. One blocking guest discrepancy. The separate forced-stillness case is a judgment about explaining an outcome already decided. All holds remain.

## Blocking — a fire instruction can first appear on the guest’s saving meal

In game/lessons.js 587–595, fireLine captures ateTick but omits eaten. The ordinary guest copy updates the score, while ateTick stays at its initial value. Feeding stops *new* offers in urgent at 1332. It does nothing to cancel the old offer Chatter checks at placement. An already visible urgent request can also refuse the bank line. See chatter/talk.js 305–316, game/lessons.js 56–60, 424–432, 533–541 and 598–602. The other food warnings already capture both fields. Use the same change-of-meal test in fireLine, for the danger-only wording too. No change to gameplay or online copying is needed.

- On a fresh device, start at three in lean snow, dash Up to (8,10) on move 0 and turn Right into fire on 1. Leave no room for the lesson until 4. The ordinary apple at (12,10) on 4 has already been eaten. No stamina banks after that dash. The local voice is quiet. The guest first says “At 3, a burn ends me. Eat early!” now, logs it, marks bite 405 taught and spends the uninterrupted hunger warning.
- On 5 growth brings both to four. Both explain the fire. On 6 the one burn takes that segment. The local player hears “At 3, I need food now.” The guest hears “At 3, a crash knocks me out.” One alarm each. The stale offer took the place of a real warning later in the same episode. Clearing room on 5 instead gives both screens the hunger line. Lean rain clears hunger on 5 and warns afresh on 6, so even a guest who saw the stale line gets that second warning and alarm.
- With a full bar and room since 1, the local meal teaches the bank immediately. The guest keeps the old fire instruction through the meal, without that bank receipt. At length four the same fault holds the ordinary fire wording through 5. With a blocked offer and a new bank lesson due on 4, both actually get the bank line.
- An earlier offer *is* useful. Put the apple at (12,11) instead. When the line first fits on 4 a Down turn before 5 eats it and growth absorbs the burn on 6. Straight dies on 6. Meeting an apple straight ahead on 6 produces an eat event and death with growth pending. With first room on 5 the losing path gets only the danger. The line gives no prescribed route. I found no explicit unsafe steering instruction.

Rule: docs/design/30-teaching-by-showing.md — Your snake’s voice, How long.
Job: asked

## Separate decision — the cut during a shielded stun

At four in lean snow enter fire on 2, eat a golden apple on 4. With room on 4 both say “At 4+ I may shield my tail once.” With room from 1 both have also heard ordinary hunger and fire. With first room on 6 neither has heard either lesson.

- Down before 5 avoids a collision at (13,10). The dash on 6 takes a segment, both explain the cut and the fire on 7 leaves five. When ordinary hunger already showed on 1 it does not repeat on 7. Otherwise it gets that turn.
- Straight on 5 spends the shield and leaves four at (12,10) with all three segments still to grow. Down before 6 queues but cannot take effect until 10. The same dash cuts off one at (9,10) on 6. Now at three, still with three to grow, both are silent. The burn kills on 7. Without that cut both survive at three.
- The saving choice was before 5. By 6 the lesson can only explain the danger. The shield line states the conditional benefit truthfully. It promises no protection from fire. At 6 urgent exits on feeding and cutLine declines because of fireDanger. A danger-only line could explain the imminent burn without claiming another meal can help. The existing “Fire bites my tail. Fatal at 3.” is accurate there. I would not reverse pickup priority at 4 or offer eating during the stun. See game/lessons.js 192–202, 561–595 and 1327–1335, engine/step.js 46–51 and 324–353, engine/crashes.js 166–174 and 225–241. This optional explanation is independent of the guest fix.

## Reproduction

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with blizzard whole.patch gave 6e267d964f0ce34a078041285f14d8472e00f895. Node 24.22.3, from that checkout beside the unchanged snowmeal fixture.

- node ../teach_shieldfood-output/check.mjs reproduced 16 guest differences across 42 paired routes, and 12 silent screens in the forced case. Syntax passed.
- Add --fixed to require the guest and local observations to agree with the local meal, credit and warning expectations. This failed on the first fresh dash route on the staged candidate.
- Add --danger separately to require the danger-only explanation on 6 during the stun, leaving the hunger episode unspent. This failed on 6 as expected. The switches can be combined. An initial test expectation incorrectly asked for an ordinary reminder to repeat on 7 after it already showed on 1. Corrected that expectation.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, game design, teaching entry and handoff, designs 09 and 30 and relevant rules in 04, 38 and 40. Checked the supplied growth, meal, fire, shield and edge evidence, the lesson, Chatter and input paths, gameplay copying, tuning, engine movement, hunger, food, weather, cuts, shield, damage and rules setup. Adapted the snowmeal inert recipients, normal gameplay tick and apply, keyboard and swipe listeners and memory-only records. Fixed human actions, no real connections. Assertions stop at the engine outcome on fatal moves. Synthetic space establishes placement behavior only. No claims about actual readability, human reactions, delivery or frequency. No game edits, browser, renderer, AI decisions, audio output, real storage, network play, studies, timing measurements, dependencies, project suites, gates or commit.
