# Shared stamina, teaching entry 4 step 3

Stance: adversarial.
Score 9/10 for this slice on 83cb5e5390cbd1c42d1825dadfb1ce32316043b6, based on 626653aed2edf3842c4e19ae5f5fdf1189582b7c.

## One guest discrepancy, nonblocking

Game/lessons.js 867–879, 923–929 and 974–985. An open-ground jump can expire having received both presses. A guest gets the same lesson, log entry, live status and leapNothing credit as if they had pressed once. The local double earns none. The engine accepted both presses and was short of stamina for the whole window. A fresh player gets no reason for that failed attempt.

Reproduce from Go with seed 7, normal season, the rules setup’s pinned acts and four humans. Use guest seat 2, fresh memory, moves numbered from 1. Press left while going left to dash on 1, then E on 2. On touch swipe ahead each time. The shared line appears, then “I needed more stamina to dash.” replaces it. Turn up on 9 and right on 13. Eating at (15,16) on 18 clears that line. Turn up on 19. Use fresh Space presses or taps on 23 and 24. Changing the presses alone gives these results.

| Presses | Move 29 | Next action |
| --- | --- | --- |
| 24 alone | Both give the bare bark hint. | A fresh pair on 31 and 32 jumps. |
| 23 and 24 | Only the guest gets “I need two presses on bare bark.” or the tap equivalent, plus the binding. | A fresh pair on 31 and 32 jumps. |
| 24 and 25 | Neither gives the hint. | The existing request jumps on 30. |

The local seat takes a different route to its own apple on 26, with the same expenditure, refill and availability. On both routes the jump is about 52 ms of stamina short going into 29 and ready after that move. The second press on 24 sets leapNow and arms through tick 28, the start of move 29. Open ground generates no fizzle here (engine/powers.js 9–13, 87–101). The guest observes the armed window but lacks the host's leapNow distinction at the lesson check. A second run adding a double on 3 and 4 yielded the same difference on 29. That earlier double expired while still tired and gave no jump explanation on either side.

The difference in credit is concrete. I would prefer consistent treatment of the same failed double. The guest's words remain accurate about what to do next, since design 40 “The plain jump hops islands” describes two fresh presses after expiry. They do not claim that a press was missed. I found no false invitation or lost explicit refusal on this path. No change to gameplay or online data proposed.
Job: unforeseen

## Explicit refusals and recovery

- From Go, same seed. Double jump on 1, ask for a dash in the air on 2. A full bar after the jump already affords another jump by the next move, so the tired line is absent. The queued dash fails on 5. Both players get “I needed more stamina to dash.” Turn up on 6. Green eats at (10,1) on 7. Orange turns right on 10 and eats at (15,16) on 11. The meal retires the explanation. Dash becomes affordable after 29. A dash on 32 takes the other apple on both paths and teaches the shared cost.
- A scripted crossing isolates a jump refusal without damage. A second human really jumps the first hole on the setup move. The body forms a bridge for the otherwise dangerous step. The player dashes on 2, then presses jump into that crossing on 3. “My jump and dash share stamina.” gives way to “I needed more stamina to jump.” Turn up on 4 for the apple on 5. The jump becomes affordable after 30. One press on 31 clears (10,14) and lands on food at (10,15) on 32. This board supplies the holes and apples, with no injected stamina or fabricated refusal.
- Both routes used fresh, second and third rounds sharing the in-memory Records fallback. Chatter was off in round two. Each eligible line showed and counted on the first two rounds only. Forced obstruction during the offer left no status, log or credit for that refusal. A blocked shared lesson could still show at the next qualifying spend. No personal line reached the banner or rival speech channel.
- A player can tell which power lacked stamina on an explicit refusal. The lines give no countdown. The Field guide assigns the sky and ember notches to jump and dash and explains food. Retries above use actual availability. Human recognition of the notches remains untested.

## Evidence and limits

Run check.mjs from the staged tree under Node 24.22.3. All 48 short paths completed, including assertions documenting the discrepancy. It reuses the openmeal adapter for listeners and inert recipients, drives the actual rules, Lessons, Chatter and Records fallback, and applies ordinary host ticks offline with Online.tick and Online.apply. Turn, swipe and power callbacks run synchronously for the guest. It checks delivered words, synthetic placement and credit, without testing real screens or readers. The final paths stop at landing. An exploratory extension past landing reached the edge and tripped the harness's no-collision guard. No live play, rendering, audio, network, persistent storage, computer decisions, studies, suites, gates or delegation. No candidate edits. All holds remain.

Read AGENTS and imports, other-builder, reviewer and both review guides, security and input floor, SECURITY, bugs, game design, tests, code shape, the teaching entry and queue section, designs 09 and 30 and relevant 04 and 40 passages. Used the supplied patch and refusal, openmeal and bitewide materials, plus the relevant input, controller, banners, lesson, Chatter, Records, gameplay tick, engine, tuning and rules setup sections.
