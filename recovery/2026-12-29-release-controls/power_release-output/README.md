# Solo jump releases

A jump requested during play can lose its release. In game/input.js, power allows letgo while paused but rejects it in every countdown. The mouse pointerup listener additionally requires running, and mousePress drops a chord's first button up. In game/round.js, pause clears waking and resume sets countdown with waking true only after Go. Neither transition releases a hold. A wake key, a repeat, and a hold with no release request no additional power.

## Reproduce

From the unchanged checkout run `node ../power_release-output/check.mjs | node --input-type=module - before`. With the accompanying patch in a fresh copy, repeat with `fixed` in place of `before`. Node 24.22.3 extracts controller snippets with hand-set state, listener stand-ins and inert callbacks. Press in running, optionally call pause and then resume, release without advancing the board. Each entry counts calls to the letGo stand-in.

| Release | Running | Paused | Wake beat |
| --- | ---: | ---: | ---: |
| Space, touch lift after hold, touchcancel after hold, blur, hidden tab | 1 | 1 | 0 |
| Left mouse up | 1 | 0 | 0 |
| Left up before right in a chord | 0 | 0 | 0 |

All entries became 1 with the patch. Fresh power requests stayed blocked in countdown. Pausing before Go led back to a regular countdown. Dead, ready, over, missing-board lobby, shortcut, non-board mouse and unrelated wake controls stayed inert in the checked cases.

## Scope and limits

Design 40 distinguishes release from cancelling a waiting jump and from ending a committed flight. Touch cancellation after a held request routes a release. A qualifying swipe instead withdraws the pending request via unleap. The release stand-in leaves the armed marker untouched. No engine outcome or actual commitment was tested. Design 42 keeps the wake beat quiet.

This separate behavior fix records the latest solo jump request by round and control. It retains existing running and paused key and touch behavior. It admits matching releases in the wake beat, focus loss for any recorded hold, and matching solo mouse releases during pause or on chord release. Overlapping jump sources use the latest request for these new paths. Multiplayer dispatch is unchanged by inspection. This is a local proposal, separate from behavior-preserving cleanup.

Syntax, patch application, whitespace and pinned shape checks passed. The shape checker automatically installed two ignored tooling directories in the private copy. Only game/input.js differs among tracked files. No suites, game, browser or multiplayer sessions were run.
