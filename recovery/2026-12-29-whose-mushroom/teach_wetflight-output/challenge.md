# Wet mushroom after the bird strikes

Stance: adversarial.

The two offline seats agree about the owner, destination, reading and count on the proposed tree. The lesson can teach a real decision. It can also first appear when the owner cannot get there before drying. The latter is a limit of the local teaching rule, now shared by both seats. All holds remain.

## Reproduction

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Applying wakeread whole.patch to main gave 9fca69512e97296b7845c73aa40d435a530e60f2. Applying wetguest whole.patch to main gave a7b97444f6ce10e74251b26aae9833ba2a8eb052. Both reversed to the main tree and reapplied. Scoped whitespace, working copy agreement and syntax passed.

Run from the corresponding checkout with Node 24.22.3.

- Parent `node ../teach_wetflight-output/check.mjs --parent` reproduced the missing guest reading and missing protection on 30 paired routes. With `--fixed` instead, the first failure was seat 1, move 19. The learner had dashed and its mushroom had just flown off the mark. The live line, log and bubble were empty.
- Candidate `node ../teach_wetflight-output/check.mjs` and `node ../teach_wetflight-output/check.mjs --fixed` pass 30 pairs, keyboard and touch. Each uses real listeners for the learner, two human snakes, a normal offline tick and apply on seat 1, real Chatter with inert recipients and memory-only records. The host supplies the ground truth for ownership. Checks include all eligible positions, adjacent food, visible words, address, log, round mark and device count.
- `node ../teach_wetflight-output/check.mjs --fixed --actionable` asks for the stricter reading below. It deliberately fails on the candidate.

## Objection and controls

Two simultaneous shots with identical strength and deadline could be mistaken for each other. A mark becoming a hole also makes the original landing useless as a persistent identifier. Engine step resolves flying shots before movement, eating before the bird, and increments the tick after the strike. The bird can knock a mushroom that has just landed. The old tile becomes a permanent hole, so no later shot can lie on that same tile. A same-tile return needs a separate, unstruck board.

- Seeded fixture 3, supported act pins 0, 0.1 and 10 seconds. The engine itself watches and picks (17,13) and (17,15) on move 2. Starting at (23,8) going up, turn left for 4, down for 12, right for 13 and down for 15. Eat on 8, spit on 17. Press down again for 19. This dash ends at (17,12), forcing the bird to knock the landing at (17,13) to (16,13). Both seats speak on 19. Left then down crosses it on 21, empty cheek, still eight segments, mushroom left in place. Turn right instead and loop to it on 27. The same mushroom dried at 24 and now costs four.
- In the parallel lane, the rival also eats on 8 and lands a strength-four shot on (16,12) on 19. Both dry at 24. Left for 20 swallows the rival’s, before going over the learner’s on 21. That second crossing alone would prove little since a full cheek passes over food too. The empty-cheek route isolates ownership. Without the dash the knock goes to (17,12) instead. Straight on 20 passes over the owner’s wet mushroom with no loss. The rival’s shot alone earns nothing.
- Eat one move earlier and dash left on 10. The mushroom lies on 18 and moves on 19 to (16,12) when its promised spot is occupied. Clear on 18 or blocked until 19, each reading earns one credit. Left for 20 crosses safely. With a new stamina lesson instead, stamina gets the slot and wet earns nothing. Two prior wet credits suppress speech and still protect the tile.
- On the unstruck return, the learner’s landing on (14,11) on 12 is eaten by the rival on 13 as the slot opens. The rival fires it back, rolling off an apple at (14,10) to (14,11) on 24, strength five. The learner takes it on 26 and pays for it. Neither seat credits wet.

## Findings

Blocking on shape, 8/10 overall for the scoped change. The lead reports the immutable check found 19 branch points in game/lessons.js guestMushroom at 512 against 15. The repeated coordinate conditions and separate fallbacks are in the changed helper. I did not run that gate. Recheck the same routes after the split.

Rule: core/tasks/code-shape.md, A function is held to three marks.

Job: unchecked rule.

Nonblocking design question at game/lessons.js 532–555. A synthetic obstruction first clears on 23 with the learner at (18,9) and the displaced mushroom six cells away at (16,13). One wet move remains. No available move can cover six cells then. Both seats nevertheless teach and credit the line. First clear on 24 earns nothing. This is genuine wet ownership but no immediate crossing choice. Design 40 asks for the first spit that lies. The general rule is true, makes no request for a press and lets the reader finish. If every first offer must lead to an immediate possible crossing, this case fails that stronger criterion.

Job: asked.

## Readings and limits

Read AGENTS and imports, other builders, reviewer and review guides, security and input, bugs, game design, tests, code shape and voice, teaching queue, handoff 249–275 and design 30, relevant rules in 04, 38 and 40. Followed the changed lesson path, controls, Chatter placement, board copies, food, step, outline and bird rules. Used the named aimreply and pressjoin2 fixture sections and wetguest evidence. No edits to game or checks, no decisions by computer players, no network play, storage, live UI, study, suites, gate, commits or publication.

Initial fixture extraction matched a string instead of the setup declaration. An early parallel route ran the rival into a tail. A first unboosted approach let the bird land on the original line. The final boards use the actual mark and a plain dash. A first expectation of immediate speech missed stamina priority. A different bend on 23 leaves no safe slot in the synthetic geometry, hiding a reading begun on 22 and preserving its log and credit. The separate distant route stays clear on 23. These are 360 square boards with 182 by 40 test boxes. They cannot establish real fit, readability, reaction time or missed updates.
