# Room for a warning before a jump

Stance: adversarial.

**8/10. P1 for the remaining admission problem.** I found an inherited loss, no new loss from reclaiming hunger. No change to holds.

## An expired dash refusal costs the first “Too early”

At game/toasts.js 215–225 only a lesson with obsolete can make room. A refusal never has it. On 154 it is already beyond the six-second game limit at 229 and cannot be renewed. The other two waiting lessons are aim and wet. Yet “Too early” is dropped and marked told at game/lessons.js 221–226. This happens on both controls and both seats with normal fixture callbacks, before any manual advance. The parent loses wet too.

At 154 the player faces right at (17,16), with Peach at (19,16). The buffered jump just ran out. Press again on 155 to slide over the mushroom at (18,16), jump over Peach on 156 and land safely at (21,16) on 158. Do nothing and Peach's body ends the round on 156. The advice matters here. Even if admitted, it would wait behind two shared headlines and two lessons. No evidence the player could read it before choosing. Advancing the queue by hand on 154 demonstrates eligibility alone.

Consider expired entries without a future start alongside permanently obsolete hunger. Preserve the strict age bound and the delayed start of a lesson following news. Preserve hunger while a first urgent placement is pending. At three alone the warning is temporarily ineligible and growth in a continuous warning can restore it. This last judgment follows the predicate in game/lessons.js 152–165, without staging snow or altering a board.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Waiting and Your snake’s voice, How long
Job: unforeseen

## Replay and boundaries

Use nextmeal's seed 7 normal four-human route from Go through the saving turn on 102. Fresh arrows or swipes, Space or tap to jump. Green starts Right 1, Down 10, Left 18. Orange in guest seat 2 starts Left 1, Up 2, Right 5, Up 8, Left 14. Continue Up 28, Right 36, Down 44, Left 52, Up 60, Right 76, Down 82, Right 91, Down 92. Jump 93, Down 96, Down then Right 99, Up 102. Left 108, Down 114, Right 125, Up 130, Up then Left 140, Down 144, Right 148, jump 149. Peach follows nextmeal through Up 122 then Right 125, Down 142, Right 155, Down 156. Jump again 155 or omit.

* “Nothing to jump” on 98 comes up on 118 touch or 124 keys. The refusal on 99 still waits. Alarms 37 and 140. Hunger queues 140, aim queues and the urgent line appears 142. Wet replaces obsolete hunger 153. A drain on 154 confirms the refusal stale. Moving the refusal to just before Up 102 leaves it valid on 153 but expired on 154. Moving it to Up 105 keeps it valid on both, a genuinely full queue.
* Denying placement until 153 in the refusal 99 path costs wet despite the expired refusal. Placement on 153 follows admission. The ordinary warning then gives way to “Too early” on 154. With normal callbacks that admitted advice still has not come up by landing.
* Omit jump 93 and the extra Down 99. The fresh refusal is now on 140. Jump 147 expires on 152 and takes the released place, leaving no space for wet. Jump 148 expires exactly on landing of the spit. Wet takes that move before the jump selector, leaving the jump lesson untold. With first placement also on 153 the warning still counts then, so wet drops. Jump 149 expires after wet and genuinely finds three fresh entries.

## Evidence

From the checkout, node ../teach_wetread-output/check.mjs reproduces 40 paths. Add --before for the 40 parent paths, --trace for logs. Both observed checks passed. --fixed requires room for both lessons and fails here on the missing jump admission at 154. Drafting exposed the fatal 156 branch, a missing default for that check, a cross-context array comparison and first-warning entries in the second-warning observations. The check retains both alarms and checks second-warning skips separately.

Node 24.22.3. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Indexed firstreturn c69c3dd39d44b8637be2e7184c9f86d486a066bb, wetslot 02b44eba2102bb304c05696c2c1f68669c1fdbbb. Checked patch reversal and reapplication, scoped whitespace and index agreement, lesson, toast and replay syntax.

Read AGENTS and imports, other builders, reviewer and guides, security and input, bugs, tests, shape, game design, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Compared the named patches, nextmeal and redline playback and neighbouring snow and jump evidence against the queue, input and movement. Real listeners and Chatter, memory-only records, inert recipients and offline Online.tick and Online.apply. No product edits, live game, real devices, rendering, storage, emitted sound, transport, AI decisions, timing checks, suites, gates, commits or publication.
