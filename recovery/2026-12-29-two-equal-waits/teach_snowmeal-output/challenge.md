# Entry 4, step 3 · The warning through a meal in snow

**Blocking, 7/10 for this question.** On the bitewide candidate the guest kept “I need a snack soon.” while the local snake explained its bank. A dash on the very next move spent that bank. The guest missed both the explanation and its credit. A warning still waiting for space could first show on the bite itself, even earning a receipt the local player never got.

Stance: adversarial.

## Why it happens

In game/lessons.js 514–541 the ordinary warning checks ateTick and the same warning object. The engine changes ateTick on the bite. The guest gets the eat event but has no updated ateTick or pending grow. Where engine/core.js 199–202 stays under 1 across that bite, the warning object stays the same on both screens. At four in normal snow even a fresh meal gives at most (12000 + 1500) / (9000 × 1.75), under 1. Lean meals give less.

The guest meal check at game/lessons.js 45–48 and 1280–1298 prevents a new offer on the eating move. It does nothing to retire the old one. In chatter/talk.js 305–326 and 443–447 an active, visible line holds off the ordinary bank lesson. A blocked line can give way when that lesson is due. If already learned, there is nothing to replace the pending offer. During the next two moves of golden growth the guest can also offer hunger too soon. Retiring the old offer alone would leave this second gap. Keep the single warning episode and its earned receipts. Retire the pre-meal line on the learner’s own bite and delay any still-due ordinary offer until growth is spent, as in local play.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long
Job: asked

## Evidence

Node 24.22.3 with main 626653aed2edf3842c4e19ae5f5fdf1189582b7c and bitewide whole.patch indexed as 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. From the candidate root, node ../teach_snowmeal-output/check.mjs verified 26 divergent pairs out of 36. Add --fixed to require the local result for both seats. It failed as expected on the first guest bite at 404. Syntax passed.

The feedcopy adapter provides memory-only records, human key and swipe listeners, real Chatter with inert recipients and ordinary offline Online.tick and Online.apply. The paired scripted boards use seed 7 and two human snakes. A clear spell ends after 45 seconds with snow next. Both apple types are present before the weather changes in their respective cases. Winter prevents a new golden spawn but leaves an existing one in place. Each board starts outside warning range at length four. Turn Right from (8,10), enter snow on 401, eat at (12,10) on 404 and turn Down on 405. A synthetic full-board exclusion where specified keeps the lesson from fitting through 403. The script checks actual engine meals, heads, growth, bank, warning identity, live status, logs, round and device credit and one alarm through 408, always before starvation.

| Before the bite | Bank lesson | Local | Guest |
| --- | --- | --- | --- |
| Seen | Due | Bank on 404 | Snack remains. Normal golden releases it for bank on 406. Otherwise still snack at 408. |
| Seen | Learned twice | Quiet from 404 | Same stale snack until release or through 408. |
| Blocked | Due | Bank on 404 | Same. No hunger credit. |
| Blocked | Learned twice | Snack on 405 for plain, 407 for lean golden, never for normal golden in this passage | First snack on 404 for all four, including a guest-only receipt for normal golden. |

The table covers both controls, both seasons and both fruits with refill and shield already learned. Each ordinary apple grows one segment on 405. A golden apple grows one on each move through 407. Normal golden leaves warning range on 406 at six. The other routes remain inside through 408. Two more pairs with shield still due correctly give it priority on both screens. In the two dash pairs, press Right again for 405, reach (14,10) with bank zero, then turn Down. Only the local log adds “I save extra stamina from food.” on 404 and “My jump and dash share stamina.” on 405. The guest still has the single snack entry on 408.

## Readings taken

Read AGENTS and imports, other builders, reviewer and review guides, security and input, bugs, game design, tests and code shape. Checked the teaching queue and handoff, designs 04, 09, 30 and 40, relevant meal, weather, hunger, input, guest and Chatter logic, growcopy and feedcopy checks, bitewide and snowread2 reports. This proves a scripted mid-round route and placement decisions only. No gameplay edits, real play, device, browser, rendering, emitted sound, real storage, connection, AI decisions, timing tests, studies, dependencies, suites, gates, commits or publication. All holds remain.
