# Golden apple at the edge

This is a local proposal for entry 4, step 3. Apply fix.patch after first.patch on tree c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. Only game/lessons.js differs. No rule, first crash, storage or counter change. All holds remain.

## What the player learns

A golden apple grants growth on later moves. A snake that just ate at three can still lose on its next press. The pickup line is “My shield won’t save me at 3.” (29 characters). Above three it is “My shield can save my tail once.” (32). A shield can spare the tail on a survivable crash. It cannot undo stun, boxing or death at three. If the snake needs to shed tail to make room it may pay for the crash and keep the shield.

The two lines share one round flag. The first visible placement marks it. The warning about three remains true as the snake grows. The positive line lapses at three. Both require the current round, local live human and matching unspent, unexpired shield. A later golden apple replaces a blocked offer. No extra call to speech or logging. The current urgent placement path handles those. The pickup can speak alongside higher-priority round news.

The old banner explicitly named the full stamina refill. That reminder goes away. The guide still names it, and the charged lesson still teaches banking on an eligible meal. That lesson alone does not explain a golden apple’s full refill. I kept one idea per line and left both references as given. The untouched crash banner can claim tail loss on a shielded crash, and the Golden apple guide row omits the exception at three.

## Proof

The incoming saving-turn check passed before changes. The adapted check first failed on the expected second voice offer (one recorded, two expected). Node 24.22.3 then passed check.mjs with the incremental patch. It uses the incoming fixture and fixed human moves through the normal rules setup, inert recorders, a supplied game clock and the existing placement calculations.

- After a pellet, snow, shrink to three and a blocked warning, the saving golden turn preserved ordinary hunger, gave three pending growth, then reached six. The ordinary warning showed once without waiting behind a shield banner. Ordinary food, a visible warning, seat loss, note and nap cases passed.
- At the edge, turning down at three grew to four with the shield. Straight ahead ended the round at three despite the pending growth. At four, the same impact spared all tail, consumed the shield and stunned. The first crash still went to the existing banner.
- The corner calculation had no placement with a neighbouring head and a queued escape. After three moves placement was possible and shown marked the flag. Replacement before display, a repeated pickup after display, expired and used shields, seat, snake and round replacement, autopilot, another player and a spectator were checked.
- Golden beetle, leaf, mushroom, spilled charges, later banked stamina and a simultaneous last-two announcement retained their messages. Node syntax, diff whitespace and applying the patch against the staged index passed.

No full suites, gate, browser, actual rendering, audio, real storage, AI decisions, play study or timing measurement. Placement used fixed box dimensions. The tests do not establish human readability or screen fit.

## Readings taken

AGENTS and its manifest, floor, builder and shared imports, other-builders, SECURITY, bugs, game design, tests, test writing and code shape. The teaching entry, queue lines 249–275 and design 30 govern this slice. Design 04 on the golden apple, 37 on charging, 41 on crashes and relevant references in 13 and 40 informed the choice. I used the earlier suggested tail line only above three. The incoming patch and saving-turn check, the named rules setup, core player selector, lessons, announcement and placement excerpts and the food, crash and step rules supplied the checks. No additional helpers.
