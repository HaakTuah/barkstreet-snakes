# Steering hint reachability at 626653aed2ed

## Finding

A clear hint can move unnecessarily before steering. The strongest case needs four people online, no AI, no speech and no turn. The vertical move seen with a synthetic bubble also has a legal geometric construction on the real solo starting row. A particular AI playthrough and measured font sizes remain unverified. These are one-way changes. The evidence does not establish repeated flicker.

Design 30 lines 148–154 calls for the hint beside YOU, following your head clear of rivals' speech. The intent to keep a clear placement is explicit in `game/hud.js` line 354. Lines 348–355 keep an array index across frames even as the positions it denotes change. Both constructions leave the former spot usable. Both alternatives are clear, so I would distinguish this stability issue from a violation of the design's bubble clearance requirement.

### Human-only case

* Assume an ongoing round with four human seats, the third player's screen following the usual countdown and Go, normal updates, no obstacles, powers or steering. The third human occupies index 2 at (18,20) heading left (`engine/core.js` 39–44,108–126 and `game/core.js` 241–247). Other humans continuing straight cannot interfere during the first three moves. No persona can give a greeting.
* Let B be the board width in CSS pixels, c = B/24, w the measured hint width and g = 1.3c. Right fits through X = B − 4 − g − w inclusive. Left fits from x = 4 + g + w. When 4.2c − 4 < w < 10.7c − 4, the third player starts left-only and reaches both sides while left still fits. With B = 384 this covers widths strictly between 63.2 and 167.2 px.
* Take a synthetic 110 × 20 hint. X = 249.2. The player starts at (296,328). At x = 250, the upper-left box starts at (119,278). As the head goes left to 248, the box jumps right to (269,278). Upper left at (117,278) would still fit. The first entry became upper right as soon as it fit. This happens around the third tick, before the opening greeting opportunity. For comparison, the rightward solo player at x = 248 → 250 with no bubble goes from (269,6) to (119,6) because right ceases to fit. That change is necessary.

### Conditional solo case

* Start via Play and let Go happen. The solo player starts at (5,3) heading right. With B = 384 the drawn y is 56 and the upper and lower y positions are 6 and 86. Assume a clear opening, fixed board, ordinary interpolation without prediction errors, and an upright phone with the banner above the board (`game/toasts.js` 82–90). No earlier speech, no other bubbles.
* A rival at (20,5), initially heading down, can move left, up twice, right three times, then down continuously. Each turn is legal, its initial body has vacated row 3 before the fourth move, and the player's head remains well to the left. Assume this rival is chosen for an eligible short greeting on tick 6. `chatter/moments.js` 90–96,120–124 allows greetings on ticks 6 and 20. `chatter/talk.js` 4–9,180–187,223–247,265–286 requires chatter enabled, eligible words, gaps and compact-board eligibility. A short live line can last 2600 ms. This does not require scheduling an instantaneous bubble removal.
* With a synthetic 96 × 25 bubble, the initial horizontal rival at drawn (352,56) gets a bubble above at (284,13), including the 18 px gap and right clamp. This covers the right spot beside the player at (176,56), leaving upper left free. Index 1 is now upper left. As the rival goes down at x = 360, its bubble moves down. Its left edge remains at least 246 even if it changes sides. All left hint boxes through x = 250 end by 229.2, clear with margin. The bubble's 450 ms side delay can keep it above through the crossing (`chatter/talk.js` 299–370,421–426). With regular frames the interval from tick 7 to tick 10 plus 0.625 tick is at most 435 ms when each tick is at most 120 ms.
* At x = 248 → 250, the rival at y = 120 → 122 still has its bubble at (284,77) → (284,79), clear of the former upper right. Upper left at (117,6) unexpectedly becomes lower left at (119,86). Upper left at (119,6) still works. Once right drops, index 1 means lower left. The bubble can remain visible throughout.

### Limits and controls

The original 240 px example puts the head at y = 120. Ordinary horizontal starts are at y = 35 and 205 on that board, and vertical starts keep x at 205 or 35. A 60 px width is also unverified. `style/panels.css` 321–339 specifies 0.78 rem text, nowrap and 16 px total horizontal padding. The board is measured by `game/screen.js` 256–264. The HUD measures the coarse-pointer or keyboard phrase once on show (`game/core.js` 50,127 and `game/hud.js` 318–327). All dimensions in these examples are inputs.

The opening ticks total 460 ms through tick 3, then take at most 120 ms apiece (`engine/core.js` 169–179 and `tuning.js` 130–139). The countdown has a stationary head and no fresh tick chatter. Go starts the 3500 ms lifetime (`game/round.js` 100–151, `tuning.js` 236–243). Frames use the drawn center, including prediction, before chatter layout and hint placement (`game/core.js` 290–340,409–415,437–456, `render/world.js` 22,101–108, `render/lead.js` 61–99, `render/looks.js` 422–482). With a half-tick lead, the leftward tick 3 example uses interpolation fractions 0.375 and 0.5, the rightward tick 10 example uses 0.5 and 0.625. Both are before 1.4 seconds after Go under ordinary progression.

A running or countdown direction hides the hint before movement (`game/input.js` 84–101). The first own crash also clears it before the next placement (`game/round.js` 415), as do death and timeout. Normal straight motion cannot reverse at the threshold. A direction from the ready card is a separate case. It passes the state check before start, then calls turn and Go with the steering flag still unset. The hint can show briefly after that input until the shortened YOU timeout. This is outside the pre-steering examples.

## Verification and readings

Node 24.22.3 ran `check.mjs` from the pinned checkout. All three inert transform sequences passed using the current HUD section alone. No renderer, game, browser, sounds, real clock, suite or product edits. The check verifies the HUD response to supplied positions only.

Read AGENTS and imports, the other-builders and reviewer instructions, both review guides, floor privacy and SECURITY, core bug, tool and test guides, design 30's opening guidance, and the named source passages. Additional scope was limited to current bubble triggers and layout, and the drawn head geometry. No patch or external action.
