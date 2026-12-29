# Steering hint on the first direction

Confirmed on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. With a living snake facing right, ArrowUp from the start card queues up before Go. The HUD still marks the steering hint active beside YOU. Design 30, “The first seconds” (148–154), gives YOU a short grace period after steering. The instruction ends when you steer.

## Cause and scope

The key listener in game/input.js (210–211) sends a fresh direction to steerTo. Its hint check (84–101) runs before start or resume changes the state. In game/round.js, the first Go asks for YOU again (150), so game/hud.js (314–333) activates the hint if the steering flag is unset. Waking after Go skips that request (134–142) and can leave an existing hint active. This concerns the head instruction in index.html (155), separate from the card help in game/cards.js (17–19).

| Starting situation | Action | Before | Detached patch |
|---|---|---|---|
| Ready | ArrowUp | Hint on at Go | Off |
| Countdown | P, W | Last beat and Go leave hint on | Off at Go |
| Running with hint | P, ArrowUp | Quiet wake retains hint | Off |
| Running with hint | R, ArrowUp | Immediate return retains hint | Off |
| Countdown or running | ArrowUp | Off | Off |
| Wait through countdown or wake before Go without steering | Let remaining beats finish | On | On |

All four failures had a queued turn, the hint class on and the steering flag unset. The candidate records discovery in the existing heard callback, before the local turn or online dispatch. It leaves YOU, its deadlines, pause and wake paths, direction selection and power routing alone. The immediate return from the restart question keeps its original deadline. A hint already gone needs no new YOU call.

**Judgment.** A direction reaching heard counts as finding the controls. Countdown already dismisses the hint even when the direction is straight ahead or a reversal held for a later chord. The candidate extends this to start and wake too. Six such checks changed from on to off with no turn queued and no dash. A stricter reading would count only successful turns. The design does not resolve this edge explicitly. I followed the running and countdown convention in game/input.js (87), preserving the distinction between a direction heard and a key ignored entirely.

## What let it through

A check of a normal countdown press alone would pass on main. The gap is the state at entry versus the state handling the same key. The detached check covers both, including a pause before and after Go. Existing suite coverage was outside the brief.

## Verification

Node 24.22.3 ran check.mjs against selected controller functions with inert stand-ins, a fixed clock and no game loop. The baseline exited 1 for four queued turns. The same assertions passed on the patched input streamed to standard input with --stdin. Patch applicability and the unchanged source were checked. The checks cover requested YOU state, hint class, queue and call order, guest messages and immediate host routing during countdown and running, ignored repeat, watching, dead player, over, lobby and blocked online states. These are controller results only. No screen, sound, elapsed-time measurement, live network play, suites or delivery checks ran. No changes were applied to the checkout.

Read for this work were AGENTS and its six imports, core/tools/other-builders.md, the floor input topic, SECURITY, the tools, bugs, code shape, tests, test writing and test strength guides, the design index entry and design 30, and the relevant portions of game/input.js, game/round.js, game/core.js, game/hud.js, game/cards.js, tuning.js and index.html. The patch and check remain detached. All holds remain.
