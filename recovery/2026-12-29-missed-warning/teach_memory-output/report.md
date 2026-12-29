# Personal lesson memory

Standalone candidate on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No game changes, storage or integration.

## Readings taken

- Design 30, lines 38–49 and 178–185, leaves repeated status lines ambiguous. I applied the newer two-round limit to ordinary hunger, golden pickup totals, wrap expiry and being cut. Each new event can speak in both eligible rounds, including after the second round's first display. After that, ordinary hunger keeps its nonverbal cues. If pickup totals, cuts and expiry must remain permanent status updates, exempt those five pickup/expiry keys and the cut from the cap.
- Each rule gets its own two rounds with a visible placement. Missing the event or losing a placement counts zero. A shield lesson is once per eligible round. Jump and dash refusals distinguish their reasons.
- The three last-life lines have no cap. Starving at three can recur per warning, including escalation during ordinary hunger. A crash to three covers the ordinary crash and at-three reminder that round. An earlier ordinary crash cannot silence it. A spit hit covers aiming and dropping a tail covers the prompt that round. Covered lines spend no counts.

## Suggested connection

1. Give `voiceMemory` only `ownLines`. Keep the coach and shared news separate. Start with `round()`. At a new game beside the chatter reset, use `round(state.taught)`. Retain state across countdowns and pauses.
2. At personal announcements pass the local `player()`, the affected snake as `subject`, the line key and any refusal reason. For repeats give an opaque event token, stable across retries and renewed per pickup, cut, wrap warning or hunger episode. Keep warning identity current even on ticks taken by news.
3. A null offer stays silent. On first visible placement assign the result of `offer.shown(currentState, player(), still())`. Check live relevance at placement, including the same episode and meal. Earlier callbacks from another round or reset are inert. Avoid the eager personal `once` check and keep warning onset separate from display.
4. For the future Field guide action replace state with `tellAgain()` and discard pending offers. Only bounded rule counts in `taught` would belong in the proposed single `snake-taught` value. An eventual adapter must validate that value. Leave records reset separate.

## Checks and scope

Node 24.22.3, `node check.mjs` passed with synthetic inputs, including stale callbacks, rival, spectator, death, autopilot, repeated events, coverage and reset. No live checks or project suites. All holds remain.

Read the builder instructions and imports, other-builders, tool, bug, game design, testing and shape guidance, security rule 7, teaching entry and queue spec, design 30, lessons, player and announcement flow, round reset, guide entry and records reset names. Used the supplied line table and three-life patch as references only.
