# Ordinary hunger warning review

Stance: adversarial.
Score: 7/10 for this narrow local review. No clearance. Keep the sampled recovery fix. Resolve the continuous warning gap.

From the checkout with the supplied voice and three-segment patches applied in order, use Node 24.22.3 to run `node ../teach_waiting-output/check.mjs`. The combined candidate produced 13 passes, 4 failures and 0 unrun. Exit 1 is intentional evidence of unmet expectations. Three failures share a player-facing cause. The fourth is a synthetic lifecycle difference.

## Blocking · continuous warning loses its banner

`game/lessons.js:52–70,82–83` keeps the warning object alive until the ratio recovers, yet invalidates the ordinary banner on every meal. A second ordinary offer requires a new warning object. When the warning remains true, these tests disagree.

* Put a five-word round banner ahead of a five-segment snake in lean snow at 51,000 game ms. Begin with 5,900 hunger ms left. The ordinary warning queues at +0. An apple at +200 sets 8,400 ms left. The ratio is 0.8. At +400 apply growth to six, with 8,050 ms left. The ratio is still below one. At +3,740 the queue skips its sole warning. There is no announcement or replacement. The only cue request was at +0. No capacity, priority or expiry limit applied.
* With a free banner, the ordinary line starts leaving at +200 and is hidden at +440 despite continuing hunger. Its earlier announcer write remains.
* With three segments, refuse the initial voice placement, then take the same meal and grow to four. The three-segment words correctly expire. No ordinary words take their place, even though the player has received neither form of the lesson. In clear weather, growth to four after the same meal restores the ratio above one and later recurrence works.

Keep an ordinary warning valid while its original warning, player, round, life and ordinary length class still hold. Retain the meal guard for the three-segment words. Give a still-unshown warning one ordinary offer when it moves from three to four without recovery. Avoid repeating the cue or bypassing the existing wait and capacity limits. Retain the identity check, since a ratio check alone revives an old warning after genuine recovery. If every meal should instead end the warning, define what re-arms it in continuous snow before retiring the still-applicable ordinary text.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round and Waiting
Job: asked

## Nonblocking · own death skips reset

`game/lessons.js:21–25,79–83` returns before updating the warning on the local death tick. The existing life guard hides or skips the words while dead. Synthetic revival of the same snake before another observed tick revives the original pending line and misses the new cue. The earlier independent proposal reset at announcement entry, so passed this control. No real same-round revival is established. Moving the reset ahead of the death return would restore that property without adding a death announcement.

Job: unforeseen

## Controls and limits

* On the earlier lean, clear five-segment recurrence, the observed ratio equalled one at +2,600. The old item skipped, the fresh one wrote once at +3,740, with no second write at +7,480. The two cue requests were at +0 and +2,700. A wrap warning winning the only recovery observation also worked. A hidden seat reappearing got a fresh warning. A completely unobserved recovery remains uncertain.
* Recovery while visible began the ordinary 240 ms fade. The announcer received no new write. Its prior text stays until another announcement (`game/toasts.js:221–243`). No speech behavior was inferred. An asked note or a normal nap followed by a meal did not replay a stale item. A normal nap with continuing hunger restored the banner and repeated the announcement once without a new hunger cue. The separate quick resume branch in `game/round.js:205–211` bypasses the waking restoration by inspection and predates this change.
* The queue still drops a fourth waiting lesson and expires one older than six seconds of round time. It only checks pending validity at dequeue. A stale item can occupy a slot meanwhile. A synthetic mushroom shrink above three without a meal clock change kept the warning. Shrink to three retired the ordinary words and offered the urgent line.
* Checked the supplied patches, teaching entry, queue spec and design 30 under the project and core reviewer, privacy, bug, game, testing and shape guidance. Compared only the supplied earlier hunger notes, script and patch, without applying or running them. The local probe uses production tuning, hunger and meal duration, player lookup, lesson routing, pause/wake and banner queue with invented snapshots, a virtual clock, inert recorders and unrelated actions stubbed. Meal, growth and weather snapshots are explicit. No actual eating routine, audio, storage, layout, game run, browser or project checks were exercised.
