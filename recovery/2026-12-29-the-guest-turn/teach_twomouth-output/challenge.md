# The guest can take the last apple

Stance: adversarial.
Score: 10/10 on the narrow question of the full-mouth warning and the saving turn, for each proposal. No blocking or other new finding on that path. All holds remain. This is a focused scratch result only.

I would advance tinyfeed first when permitted. Both proposals solve this decision equally well. The smaller change is enough for that claim. Bitewide additionally puts ordinary hunger and stamina in the log and tracks those lessons on the device. That fits more of design 30 and deserves separate consideration if choosing the complete voice system. Tinyfeed still uses banners for those lessons. Neither proposal gets a verdict here on the rest of step 3.

## The move that matters

In a normal season from Go, seed 7, four fresh human seats, use Green locally or Orange as the guest in seat index 2. Both begin with a forward dash. For Green press Right 1, Down 10 and Left 18. For Orange press Left 1, Up 2, Right 5, Up 8 and Left 14. Both reach (15,11) on move 17. The people in the other three seats steer along the outside through the game's turn function.

Continue with Up 28, Right 36, Down 44, Left 52, Up 60. The engine takes a segment at the top on 71. Press Right 76, Down 82. Swallow at (11,12) on 93. In both continuations press Right 98 and Up 102. Vary just the forward Down press on 96.

- Press it. The dash puts you at (15,17) on 101. Your cheek is still full when you ask to turn up. The spit goes right before you move. The apple at (15,16) feeds you on 102, the very move hunger is due. Score one, next segment pending in the engine.
- Coast. You cross (15,16) on 101 with your mouth full. The apple stays there. You spit and move up to (15,15) on 102 and starve.

This follows design 04 on hunger and 40 on swallowing, steering and spitting. See engine/step.js 28–42 and 345–351 and engine/food.js 126 and 217–222. Waiting to decide until the spit is already visible would miss the save. A first opening on move 101 can still precede Up but cannot inform the earlier dash.

## What reached each player

Both proposals passed 40 paths each. Node 24.22.3, two seats, keyboard arrows or touch swipes, both continuations and five first openings. All checks use the same check.mjs, run from the respective candidate root. Pass --wide for bitewide.

- Open throughout or first open on 92. “At 3, I need food now.” gives way to “At 3, I must eat once I’ve spat.” on 93. Each appears once under the right snake in the log, newest first. Only the current line remains in live status. One hunger alarm request throughout.
- First open on 93 or 101. Only the full-mouth line enters the log and status. No earlier hidden line gets credit. Hold through 101 and open after the move on 102 and neither warning is recorded.
- Before the final step, Up is in the actual engine queue and in the guest’s local teaching queue where applicable. A visible warning leaves the apple, the head, the next three forward cells and three cells up clear in the synthetic boxes. It and its live status clear after eating or starving. The log keeps what was shown.
- In bitewide with no blocking, both players also saw “My jump and dash share stamina.” and then “I need a snack soon.” Each earned one device credit. In all other cases there was no device credit. The last-life warnings themselves never spent a device lesson.

## Proof limits and readings

Real Go, human listeners, rules, Chatter and lesson announcements. On each press an inert recipient checks the direction the listener heard. Local input runs directly. Guest input calls an inert sink once, keeping the guest engine queue empty. The harness supplies the same direction independently to the real swipeTo on the authoritative board, with no delay. Online.tick and Online.apply copy ordinary gameplay before Go and after each step. Guest announcements follow that copy, without the local chatter update. No connection, message handling, transport, delivery or latency claim. No gameplay state was arranged after creation.

The supplied inert recipient pattern uses a 360-unit square, a 140 by 30 lesson box, fixed cell centres, synthetic whole-board blocking and a clock driven by the engine. Actual display fit, comprehension, screen-reader playback and device input are untested. Records ran in memory. No browser, live game, output audio, AI decisions, suites, gates, dependency work, commits or game edits.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, code shape, game design, teaching entry and handoff, designs 04, 09, 30 and 40. Checked the control, announcement, placement, hunger, engine and guest gameplay paths. Reused the afterspit inert adapter and the local mealjudge route. Checked existing tinyfeed and bitewide evidence. No other helpers. Main 626653ae yielded the expected indexed trees 453379e8 and 83cb5e53. Scoped whitespace, working copies against the index for the named teaching scripts and check.mjs syntax passed.
