# A rival takes the saving turn

Stance: adversarial.
Score: 7/10 on combined clearance.
P1 for the stated outcome of a clear pressed turn during an active urgent lesson. All holds remain.

## Finding

The guest and local learner both read the food warning. The lesson itself clears the pressed turn and the rival leaves the lesson rectangle alone. Yet on both views an undimmed rival bubble occupies the entire apple cell the warning just vacated, as well as the next cell beyond it.

In chatter/talk.js 471–485, placement sets taken.length back to the count before reserve. That releases the learner’s protected path before the rival picks its side. Lines 509–516 check overlap with the lesson rectangle and hint. Lines 605–614 dim near the head, which misses a meal two cells away. This is a gap in the combined result. Design 30, Your snake’s voice, Where, explicitly protects the pressed turn from the learner’s bubble and asks rivals to make way for it. The narrow reading that rivals need only avoid its rectangle passes. The example challenges that reading while the food warning is up. It does not establish a general requirement for silent learners, distant food, or times without a lesson.

Keep the visible lesson’s path available for rival placement and check the actual final box as well, since a previously speaking rival can still cross that path. Let the nearby line move or hide when needed. Preserve speech elsewhere and leave the guest’s directions private.

Job: unforeseen.

## Fixed legal moves

Two human tracks. The learner starts at (10,20) heading up. Hunger takes it from four to three. The other snake starts at (18,20) heading up toward its own apple at (18,6). At tick 112 the learner at (10,8) presses Right to eat at (12,8). Both views log the warning once and hold the learner’s own words in the live region.

- New speech on that placement covers cells two and three to the right. The 80 by 20 rival box begins at (180,118). The 15 by 15 apple cell begins at (180,120). The box misses the near flag. One move later the box dims and overlaps only the top three units.
- For speech already visible, start the other snake at (12,2) heading right and turn down at (18,2) toward a separate apple at (18,10). Start the line one move before the learner presses, with the other head at (18,7). On the next board the press precedes layout. The rival covers the same two cells, then hides on the following move.
- Without the line, or with the other snake going up at column 20, the whole turn is clear. At column 19 only the third cell is covered. The learner’s head, three straight cells and own words remain clear at the press.
- Hunger falls due before the bite. In each case the learner eats on that step and survives with growth pending. No lost life or missed press was observed.

## Evidence and limits

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with clearturn2 whole.patch produced e81e548f1e74a1d210707ebca395fc45863a20e7. With Node 24.22.3 from the candidate root, check.mjs passed syntax and all five cases on keyboard and touch, each with the actual local and guest listeners and normal in-memory tick and apply. Its --fixed mode fails at busy seat one with cells two and three covered.

Adapted nextsquare’s inert recipients and say2’s passive Chatter.replay. Chatter is on. The short reply is from chatter/talk.js, staged on the other human’s track. The game’s bubble logic positions it. No persona selected that line or move. This tests what happens when speech is present, without establishing when a rival would speak. Synthetic centered heads and logical boxes only. No device fit, real play, browser, rendering, audio, AI decisions, real storage, network, delivery, timing measurement, studies, suites, dependencies, gates, game edits, commits or publication.

Read the project instructions and imports, other builders, reviewer and both review guides, privacy, project and input security, bugs, game design, tests and code shape, the teaching queue and handoff, designs 09 and 30, nextsquare, clearturn2 and say2 materials, and relevant chatter, lessons, steering, hunger, board setup and copy paths.
