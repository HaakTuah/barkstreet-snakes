# HUD controls challenge for #843

Local adversarial reading of `controls.patch` against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. I found no change to the current page's class values or call order. I would keep the reuse with a narrower comment. This is preliminary evidence only. All holds stand.

## Scope and meaning

- **Nonblocking wording finding** at `game/hud.js` lines 294–295. The comment overstates when a swipe can steer. At `game/input.js` lines 284–294 a touch on the canvas can be tracked even when `swiping()` is false. Movement can reach `steerTo` at line 354 and start or resume solo play at lines 98–100. Conversely, a field, link, records view or picker is excluded even if the predicate is true. The shared fact is whether the whole page is reserved for steering. Suggested comment is `// Keep the page still while swipes can start across the screen, including on buttons.`

  Job: unforeseen
- `style/base.css` lines 70–71 apply `touch-action: none` to the root and body. The canvas has its own rule at 536–541 and overscroll is separate at 65. Design 42 lines 97–99 link page-wide steering and scroll suppression during countdown and play. Design 33 lines 81–83 preserve touch scrolling of the log for spectators and after death. The shared predicate captures that split. Keep target exclusions, thresholds, per-finger state and any future input readiness checks outside it. The HUD samples on refresh, while touch handling samples at touch start.
- The lookup stays inside the first toggle argument list after the sound writes. It retains the same phase test and short circuit to `playerAlive` (local seat or online seat in `game/core.js` lines 242–249). Keep `in-round` independent for watchers. Neither the online pause restriction nor watching speed belongs in `playing`. Death and finish paths refresh via `game/round.js` lines 236 and 285. The proposed change adds no markup, untrusted value, persistence, network call, focus or accessibility change. No need to touch other HUD work.

## Load order and isolation

- The main page uses ordinary scripts at `index.html` lines 380–384. HUD is defined before input, then the screen starts. The first normal refresh is already inside `ready()` via `showCard` at `game/screen.js` lines 368 and 408 and `game/cards.js` line 74, ahead of the explicit call at screen line 409. Input has initialized by then. Even before `ready`, screen line 407 relies on input's `showChatterState`. Both files share the game system. Existing references go both ways through `tabbed` and `updateControls`. This adds another required binding on an existing dependency.
- Main, cap-wide and round-dispatch have identical top-level `const swiping` declarations at input lines 274, 284 and 178 respectively, before touch start at 278, 288 and 283. The corresponding inline HUD conditions are at 295, 320 and 323. In round-dispatch the declaration precedes the block at 183, so it stays visible to HUD. The `theGame` guard at 185 wraps event delivery separately. In main and cap-wide key handlers are registered earlier, with no synchronous call to the HUD during registration. Only the relevant input and HUD lines were inspected in the two variants. Their full loading paths are unverified.
- An isolated HUD invocation now needs the input declaration even in ready and lobby phases. Without it the function can write sound states and then fail before all class changes, help, fitting and wake handling. No active isolated caller found in the checked sources. The news-starts fixture substitutes its own controls, and the online replay fixture takes selected input functions. A module conversion, moving the declaration into the event block, or a new isolated loader needs a fresh check. Keep a future test of page-wide gesture policy independent of the predicate itself.

## Evidence and limits

From the pinned main clone, with the proposal and reader folders alongside it, these checks passed.

```sh
git apply --check ../hud_controls-output/controls.patch
node ../gesture_reader-output/order.mjs
```

Node 24.22.3 exercised the isolated controls function and the actual predicate as separate scripts with synthetic objects. Both forms matched the expected ordered classes, fit and wake calls across six phases, online and offline, alive and absent or dead, 24 combinations. The old form ran alone. Early and block-local lookups in the new form each produced the expected ReferenceError. Loading the top-level declaration after defining HUD restored operation. This checks a dependency the supplied single-scope probe assumes. No builder probes, project suites, browsers, game runs, measurements or baseline changes. Browser gesture handling, real startup timing and project acceptance remain unproved.

Readings included AGENTS and imports, other-builders, reviewer guidance, both review guidelines and threat models, security and floor topics, reviews, cleaning, code shape, user data, screen accessibility, design 21, 31, 33, 42 and 45, public #843 and the cited source and fixture references.
