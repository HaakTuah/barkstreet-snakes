# The first turn on a phone

**Decision.** Teach one turn before the clock starts. Keep the green Play button and the three actual rivals. Let a new person holding a familiar phone see why to eat and how to win, even when a notice is due. No new step, tutorial, easier deal or tracking.

## Proposed opening

Keep the personal greeting. Use these words below it on a normal start.

> Eat apples to grow. Outlast the other three on the log.

Keep the seats, Play, Watch rivals, How to play and Play with friends in place. On the solo ready card, use this first pair where it fits.

> Swipe down to turn · Tap to jump

Caption the still “Try it during the countdown.” Retain dash and nap where shown. Without room for that caption, use “Play, then swipe down · Tap to jump” if the pair fits, else “Swipe to turn · Tap to jump” and put the example in the Field guide’s Steering row. The guide can say “You start facing right. Swipe down during the countdown to turn.” Keep the general YOU hint and full in-play help. Retain keyboard help and use “Press the down arrow to turn.” for its example.

A still example beside the two sentences, only where it fits their existing height, could show the apple the player is looking for and one legal bend. The drawing here is a layout idea, not a map or an input target.

```text
   o—o—o—(••)╮     Eat apples to grow.
             ↓     Outlast the other three on the log.
           apple
```

Use the cream-edged head and neck on bark from guideSnake and the ink-and-cream curve of GUIDE['basic-steer'] in render/sprites.js:250–262,294–309. Its current curve turns **up**. Reflect just the curve for this example, leave the face and light upright, place GUIDE.apple (fresh, line 90) below its tip. Reuse the small cached guideSprite/guidePic path (render/sprites.js:71–85, game/book.js:72–118). A pair of unmodified square tiles side by side would put the apple to the right of an up arrow. If space is too small for one legible bend, omit the art. Show no invented food, route, preview overlay or extra rival on the live log. Keep the S, bark, moss, parchment, Fredoka fallback, face art, focus rings and Leaf Play. The seat controls themselves have dots and names, not portrait tiles. No new sound or motion.

**When a notice is due**, keep the exact existing New line in its current slot, with its existing readout and count. Keep the short goal visible too. A compact reading for the ready-only space beside the Voices and Bark chatter switches is

```text
Eat apples.         [Voices] [Bark chatter]
Outlast all three.
```

Here the brackets stand for the existing icon switches. Use the same wording on the card instead where the goal and notice together fit without costing any seat, hint, link or tap area. Prefer the goal first. A plain ready-only paragraph is enough. Do not use the flavor slot (hidden at 300 and below), the expendable swap tip, a toast (showCard clears it), or #help (explicitly hidden at ready and subject to help-yields). In the narrow case leave the card's notice block and its dimensions alone. Place the paragraph in the unused flex space of .foot, with min-inline-size zero, normal wrapping and no extra row of controls. Keep intact the switches' labels, state and targets. Hide this paragraph on leaving ready, including Watch. Neither placement calls started or stores a new flag.

**Fit contract, unverified.** Base decisions on the actual board and available space, not the handset width or string length. At a 260 px square the default 12 px overlay and 14 px card insets on each side leave 208 px for text. At 253 the touch overlay's 4 px side insets leave 217. Two wrapped rows of seats alone need 88 px. At 260 the usable height after vertical insets is 244 px. Allow zero new rows there. At 320 px upright the footer has 296 px before subtracting the two actual switches and gaps. A landscape column can be only 244 px wide. Its remaining width must be measured, not assumed. The shortest upright row has 30 px height, so a two-line goal at 16 px cannot be assumed to fit either. Prefer a single line “Outlast all three.” there, with “Eat apples.” adjoining the first hint only if that fits. If full words do not fit in either place, keep the goal in the card and let the existing card scroll vertically over the whole news line with a non-overlapping scroll region above the actions. Never clip the notice, put a seat under a sticky button or shrink text or controls to force it. This last case trades an internal scroll for lost content. No horizontal scrolling.

For a build, extend fitStartCard beyond its opponent-text and window signature. Check the text, actual board and footer boxes, font change, safe-area resize, note open/close, pinned seats, long greeting and forced-colour borders. Start with the compact text-only layout, add the still only with measured spare room and no new wrap. Check scrollWidth and scrollHeight and the last seat's lower edge against the button row. Keep the existing snug steps, links and pin reservations. If the wider hint would add a line, use the compact pair. Do not let the extra item change first-two/three CSS indexing. Check 253, 260, 266, 280, 300/301, 330/331, 375, 380/381, 490/491 px boards and enlarged text. Sources are style/panels.css:6–48,101–148,403–409,454–455,519–520, style/small-boards.css:15–82,124–149, style/access.css:4–61, style/phones.css:160,215–221, style/beside.css:85–105 and game/hud.js:104–123. Those numbers are arithmetic and risk cases, not visual verification.

**Access.** Put the meaning in text, as one ordered reading with the title, goal, notice if due and first control. Use textContent and setHint, keep a single visible instance and the existing polite card announcement. Include the goal and first action in announcement even if the goal is in the footer. Leave the first dialog focus and keyboard shortcuts, seat names and unpin actions, guide close/return and note substitution intact. Make the redundant still aria-hidden, inert and optional in forced colours. Neither colour, the tiny diagram, optional sound nor a disappearing arrow should carry essential information. Align docs/design 09, 30, 33, 36, 42 and 43 with any change. The proposed 55-character full intro allows room by character count for the 50-character news maximum plus prefix (version.js:5–9). Width still needs checking.

## What the current opening establishes

- game/screen.js:362–378,405–412, game/core.js:50,71–78,127,157,248 and game/cards.js:8–28,61–74,94–100. The prompt uses the saved name or Green. The ordinary line states three rivals and last one wriggling wins. It gives no food target, reason to grow, automatic motion, starting direction or timing. Score and Best are prominent but neither decides the round. A notice replaces that whole line, including the sole explicit ready-card win rule. The pinned notice concerns replacement of notices (version.js:13). The polite announcement includes the title and text, not the hints or seat controls. The focusable dialog is labelled by its title. The canvas label just describes four snakes on a log (index.html:105–109,141–155,188).
- game/cards.js:112–169,183–220,236–245 and game/hud.js:7–32. The seats let you change the dealt rivals and unpin choices for this visit. A rival tag opens a note instead. The small board drops blurbs and can drop the explanatory tip. A note can temporarily replace text and names. The player tag says You. The large YOU mark and steering hint arrive after Play, not on ready (game/round.js:27,126,150 and game/hud.js:312–328). Watch adds a fourth rival, retaining the lineup, with no steering for the spectator (game/screen.js:349–356, game/round.js:75–95).
- Touch copy follows coarse pointer, independent of width. The ready footer help is hidden. The sticky card hint says swipe to steer, tap to jump, swipe ahead to dash and tap pause to nap. Through 380 px board height it keeps only three, through 300 only two. The under-board help can yield later too. At Go, touch players missing that help may get a powers lesson (game/lessons.js:5–10). How to play or the book opens the Field guide at The basics. Winning separates score from survival, Steering says you never stop, Crashes and Hunger explain losses, then Apple explains food. These are discoverable before Play only by deliberately opening the guide (game/book.js:12–40,124, game/lessons.js:167–185).

## Why the example works

Solo Play reuses this board. Tap Play, then during the count swipe **down** once on the board. This selects a screen direction. The snake already moves right. Doing nothing takes it straight. Down turns into the log, up turns toward a nearby edge, and a lone left request cannot reverse into the neck. At spawn the head is at (5,3), neck (4,3), on a zero-based 24-square board. Down gives (5,4), straight (6,3), up (5,2). All three are initially clear of other bodies, edges and holes, with mushrooms excluded close to heads. Down leaves 19 further cells to the bottom, up only two to the top. Only the first step is promised here. Food varies. Follow a clear lane toward an actual apple and turn before an edge or snake. Eating a normal apple grants one score, queues one growth and replenishes hunger. Last surviving snake wins, with a draw if nobody survives.

A clear stroke registers during movement at max(12 px, half a cell). During solo countdown a swipe turns and starts play immediately, including when started over Go. A straight swipe then skips the count without dashing. During play a fresh swipe along the current or queued direction can instead request a dash, subject to the repeat guard. A plain tap on open bark in play requests a jump. Tapping Play or Go does not jump. An arrow key can start directly from ready. Online the countdown runs to completion. Do not teach swiping the ready overlay to start. The intended first real choice is the direction of that first step. The documented 4 s target assumes a prompt start, including a 2.5 s load budget, three 350 ms beats and a 170 ms first tick. This is a design budget, not observed response time.

Grounds are docs/design/00-the-game.md, engine/core.js:39–44,64–66,108–150, engine/step.js:78–86,126,346, engine/food.js:47–55,67–106,117–125,171–182, tuning.js:6–21,34,94,135,236,246–253, game/input.js:42–115,210–211,274–303,334–360,429–439 and game/round.js:75–158,261–273.

## Who sees news offline

The copy decision uses the top bundled line and local state, not a network test (update.js:12–20,86–112). First load without qualifying evidence, a deck alone, blocked reads, or an invalid notice alone means intro. A fresh load normally saves the current line at zero starts. Even without a played round that makes a later changed line eligible. A valid previous notice or presence of any best, highscores, name or stats key qualifies the installation. A different line starts at three even the same day. Matching words preserve the remaining count across dates and builds, including zero. Legacy date-only records match by day. A new human on a shared phone can thus get news, or the intro if the notice was exhausted. These are installation signals, never evidence of skill.

The notice applies for up to three counted starts, not three views. Only ready and over transitions through start.countdown decrement, including Watch and direct steering, and replay from over in a room. Reseating, opening help, waking and the lobby start do not. Counts reconcile matching saved words at starts, leave other words alone and tolerate failed writes within a tab (game/round.js:98–103, game/friends.js:287,393, docs/design/36-updating.md). Keep this untouched. The file build uses bundled news too. A complete cached game can show the notice offline. If older cached words differ from saved newer ones, eligibility is based on difference, with no chronology check. A failed network update does not itself insert a line. The worker tries network then same-origin cache on fetch failure, avoids storing no-store checks, and a failed initial cache fill need not leave a playable offline copy. No guaranteed first-ever offline start. See sw.js:17–31 and update.js:23–64,114–121.

## Evidence limits and readings

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Node 24.22.3 check.mjs used isolated source slices and invented state. All 17 notice cases matched across four pre-start samples each. The four separate single-turn requests queued up and down only. This checks copy choice and turn queuing, not rendered layout, comprehension, accessibility, real gestures, engine ticks, tabs or service worker execution. No game, browser, suite, study or production change. The tradeoff and copy are design judgments.

Read AGENTS and imports, core/tools/other-builders, reviewer and both review guides, SECURITY, floor input, docs/slop-bar, core/kinds/screens and game/game-design plus its screen part, DESIGN index and pertinent sections of 00, 02, 03, 09, 30, 31, 33, 36, 42 and 43. The game design module is under core/kinds/game in this revision. Source anchors are above.
