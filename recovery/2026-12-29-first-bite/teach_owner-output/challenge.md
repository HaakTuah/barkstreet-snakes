# Teaching step 3, local starvation cue

Independent source challenge of the paired hunger and speech patches at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Line numbers below use that local combination. Scope is the warning at three only. The wider conversion of lessons, browser evidence and release checks remain open.

## Findings

1. **Blocking. A later warning at three can lose all its words.** In game/lessons.js lines 31–59, warnedHunger resets between episodes, but told.youStarvingSmall never does. Two distinct warning intervals in one round yield two warning calls to the inert recorder and one line. Previously the hunger edge offered a warning each time. Keep the ability to warn on a fresh episode while deduplicating within each episode. I read the last-life exception as retaining eligibility across rounds and the explicit repeat rule as governing separate episodes within one round.

   Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round, lines 38–40 and Your snake's voice, How often.

   Job: asked

2. **Blocking. A shrink can erase the separate crash warning.** In game/lessons.js lines 98–109, when hunger already warned at four and the player shrinks to three without the first crash event, the added !theGame.warnedHunger condition blocks the prior atThree lesson indefinitely while that warning holds. The new words concern food only. The two lessons are distinct. Give starvation priority and keep the crash warning eligible when the voice frees and the condition still holds. A first crash itself still wins its tick and includes the crash rule.

   Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How often, last-life lines.

   Job: asked

3. **Blocking. An active warning can vanish on pause after one frame.** game/round.js lines 161–168 saves only banners and calls clearBubbles. chatter/talk.js lines 200–203 and 319–323 remove the lesson and clear the status. On ordinary waking, game/round.js lines 133–140 restores the banners alone. The shown callback already spent the lesson in game/lessons.js lines 49 and 58. A still-valid warning never returns. Preserve unread duration through a nap without double logging. Before first placement the cue remains eligible.

   Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long.

   Job: unforeseen

4. **Blocking. The banner can move onto a placed lesson.** game/core.js lines 335–341 places the bubbles before toastFade. game/toasts.js lines 30–74 can then flip the banner. The observer in chatter/talk.js lines 182–184 only invalidates a cache for a future layout. The isolated example uses a 480 px board, a head at (12,3), another at (12,23), a 180 by 34 banner at the foot, and reduced motion. The lesson occupies x 189–311 and y 23–49. The banner changes to x 150–330 and y 12–46 in the same frame. Resolve both positions before display, including synchronous invalidation when the banner changes slots.

   Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, Where.

   Job: unforeseen

## What worked and what the replay covers

- game/core.js lines 241–247 selects seat zero alone or the local online seat, requiring isPlayer. Lines 290–296, 335–341 and 451–459 give the player to layout on visible running frames, including the guest frame path. There is no chatter-enabled gate there. The shared afterTick invokes Lessons.announce. No transport or guest ingestion was inspected. Online results are conditional on supplied seat, identity and state.
- Replayed solo, seats zero and one with two players, watch seat minus one, solo watching, dead and autopilot. Only the live locally controlled seat received a line. During autopilot the existing hunger warning call remains possible even though the local teaching line is withheld. A first crash, wrap ending and priority news can defer the warning until a later eligible tick, as before. Death exits announce early. Round end and new-game reset clear the voice.
- chatter/talk.js lines 150–170, 205–209, 282–297 and 369–395 use text-only delivery to the log and a dedicated polite status outside the hidden chatter container. The hidden visual copy bypasses rival callbacks. The log itself has no live attribute. Disabling chatter preserves the lesson. style/panels.css and style/access.css suppress the spring. The side change is opacity only. This is source evidence, without visual or assistive-technology verification.
- check.mjs ran with Node 24.22.3 from the paired checkout. It extracts the local player selector, hunger math, announcement, lesson bubble and banner placement functions. The examples use synthetic snapshots, a constant clock, fixed element boxes, inert recorders and a cell-centre stand-in. Seven ownership assertions passed. Other outputs report the four counterexamples. Pause uses the actual clear call and a subsequent announcement, with the controller restoration path checked by reading. No browser, full game, live data, sound, storage or suite ran.
- Readings included AGENTS.md and imports, the other-builder and reviewer guidance, SECURITY.md, applicable bug, game-design, tests and code-shape rules, the teaching entry, queue spec and design 30. Source readings were confined to the named teaching, player, round, toast, hunger, chatter, style and chatter markup sections. No project edits beyond applying the two local patches.
