# First Go, first action

Stance: adversarial.

10/10 for the standalone correction to the initial status write. No blocker in the changed lines. Two existing ways to lose pending lessons remain. I would block a broader claim that every interrupted opening preserves them. All holds remain.

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Applied teach_startwords fix.patch with git apply --index, tree 588d5b61cb23d9440ffadaeb6b153a00e972dfcd.

## What changed

On the first eligible touch Go, the general status on main receives “Tap jumps. Swipe ahead dashes.” followed by “Go.” inside the same call. The latter is all that remains there. The candidate writes “Go. Tap jumps. Swipe ahead dashes.” once. The banner still has the two control sentences, kind you and level lesson. The banner is aria-hidden in index.html at line 153. The polite status at line 188 is the accessible recipient for this cue. Neither Chatter log nor lesson receipt carries it.

I read “Go.” as the separate countdown cue. The two instruction sentences keep their existing wording. The assembled status has three sentence endings, which matters if design 09's two-sentence limit is applied to a composite status as a whole. It adds no new instruction. This addresses the initial cue only. Design 30's future coach and snake voice remain separate work.

In game/lessons.js lines 8–14 the same help comparison and once-per-visit condition still select the lesson. The local quiet flag covers only the synchronous toast call. It is reset on the object the queue retains. The replay in game/round.js line 139 consequently writes the controls again without another Go. Lines 153–159 use the selected text as plain text through say. No new setting, data input, global, saved field, transfer or changed rule. Ordinary Go still sets the general status to “Go.” and its banner to the first existing choice “Slither!” with the harness picker.

## Playable routes

Use a normal opening, seed 12, four scripted human seats. Green faces right at (5,3). With touch selection and help absent, tap Play, tap Go!, swipe right and take the first move. Green dashes to (7,3). Swipe right again and take the next move. Green reaches (8,3) with a refused dash. Both moves leave the initial status and banner intact. The next two queued lines write “One stamina: jump or dash, your choice.” and “Your dash needs a moment.” in that order. A regular pause and wake restores the controls before those two lines. Enter, Enter, Right, Right reaches the same cells and feedback on keyboard. A pause before Go consumes no lesson. The steering hint is active until the first steer.

- Six local dash routes cross touch and keyboard with absent help and bottoms of 100.5 and 100.51 against synthetic innerHeight 100. The latter qualifies on touch. Exactly 100.5 does not. Six more starts using forward input from countdown advance one cell without a dash. Visible help leaves the visit eligible, the first hidden start uses it, the next keeps ordinary Go.
- Two taps or Space twice on open ground give a first-move plain jump, stamina step 1 and no tired lesson. My first expectation of a tired lesson failed. The rule in game/lessons.js checks for step 0. The test now checks that jump and its distinct state. The builder's seed 552 gave an extra eat event on a forward dash. I left that path out and used seed 12 with an empty lane, without editing the board.
- Three host and guest openings use opposite input preferences with guest Chatter disabled. The first host tick while the guest is in countdown calls go and then applies the host's dash via game/friends.js lines 400–415. Each side keeps its own Go selection. Only seat 0 queues stamina. A fresh down input for seat 1 is replayed independently on the host and moves that guest to (20,8) on tick two. Each side now has exactly its own single stamina lesson. No shared Chatter line or personal receipt was generated.

## Counterexamples on both trees

**Inherited, outside this narrow correction.** After Green's first dash, P pauses, P wakes, P pauses again during “Ready…”, P wakes again. Finish the wake beat. In game/round.js line 167 the second pause replaces the saved opening and waiting list with the quiet beat's empty state. An independent route is R during play then P to keep going. Lines 207–212 resume immediately without replaying the saved list. These are candidate line numbers. In the inert card model a card clears banners via hideToast, as design 30 specifies. Both routes leave “Awake.” as status, no active lesson and no waiting lines even after another move. The stamina lesson is still marked told. The powers lesson is still spent on touch. Keyboard selection loses the queued stamina lesson too. These cases use physical key listeners for the interruptions even under touch selection. No new mute caused by the patch was found.

Rule: docs/design/30-teaching-by-showing.md, The banner, Queue.
Job: unforeseen.

## Replay

From the review checkout, using Node 24.22.3 and the named sibling outputs, with the candidate staged, run the following.

```sh
node --check ../teach_startread-output/check.mjs
node --check game/lessons.js
node --check game/round.js
git diff --cached --check -- game/lessons.js game/round.js
git diff --quiet -- game/lessons.js game/round.js
git write-tree
node ../teach_startread-output/check.mjs
node ../teach_startread-output/check.mjs --fixed
```

Default passes and reproduces the inherited losses. The extra --fixed invocation intentionally fails until both interruption paths return the pending lessons. To compare against pinned main and restore the exact candidate, run these separately.

```sh
git apply --reverse --index ../teach_startwords-output/fix.patch
git write-tree
node ../teach_startread-output/check.mjs --before
git apply --index ../teach_startwords-output/fix.patch
git write-tree
node ../teach_startread-output/check.mjs
```

Syntax and scoped whitespace passed. The default failed on main on the two writes as expected. The --before run passed on main. Reversal and reapplication restored the exact trees and the corresponding checks passed.

## Readings and limits

Read the brief, AGENTS and imports, other builders, reviewer and both review guides, security and input, bugs, code shape, tests, game design and screen guidance, teaching entry 4 and queue lines 249–275, designs 09, 30 and relevant season, warning and power rules in 04, 38 and 40. Reviewed the named proposal, report and harness. Adapted its inert recipients and engine loading. Added independent routes through the real input buttons, steering hint selection, tick, afterTick and guest hostTick. Used the actual Chatter and banner code with in-memory recipients and manual queue transitions. The local controller uses four humans to avoid AI decisions. Cards, layout, controls display and audiovisual effects are inert substitutes. No inference about rendered visibility, elapsed time, delivery by assistive technology or comprehension. No live or network play, suites, gates, product edits beyond applying and reversing the proposal, commits or publication.
