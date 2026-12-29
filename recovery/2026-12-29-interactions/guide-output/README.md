# Held shortcuts in the Field guide

Offline candidate for #783 and #843, against main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`.
Design 42, lines 17–20 require one action per press.

Holding G from a paused card opens the guide, moves focus to Close, then closes the guide on the first repeated keydown. Keyup alone leaves it open and a fresh G correctly closes it. H behaves the same way. After switching pages, a repeat can also take the reader back to the other tab. Even a repeated Escape delivered to a newly opened book closes it.

The open-book branch in `game/input.js` 204–209 returns before the repeat guard on line 214. `game/book.js` 125–130 treats a second selection as a close. The patch gates just the three book actions and keeps their default handling suppressed. It leaves native button keys, text fields, modifiers, the picker, powers, directions and card handlers alone. Existing tests in `tools/ui/01-desktop-picker-cards-and-notes.js` 80–105 use fresh presses. The held-key cases in `tools/input/01-keyboard.js` exercise powers and steering.

## Focused check

Run from the checkout root with Node 24.22.3 and these files in the adjacent `guide-output` directory.

```sh
node ../guide-output/guide-test.cjs
git apply --check ../guide-output/guide.patch
git apply ../guide-output/guide.patch
node ../guide-output/guide-test.cjs
node --check game/input.js
git diff --check
git apply --reverse --check ../guide-output/guide.patch
```

Before the change, 3 passed and 5 failed. The failures covered G and H while paused, switching between the guide and Your story, running G, and repeating Escape. After the change all 8 passed, with no skips. The syntax, whitespace and both application checks passed. To undo the patch, use `git apply --reverse ../guide-output/guide.patch`.

The standalone test loads the complete round, cards, input and book scripts in page order. It dispatches the registered key and focus listeners, including both keyup listeners, and checks visibility, inert state, focus requests, accessible labels, selected tabs and pause or wake announcements. Running G shows one nap card, fresh Escape closes the book without waking, and a fresh P starts the wake beat. Watching stays running. Successful focus, event delivery, empty records and lesson data, and the sound and speech outputs are simulated. No browser, native defaults, assistive technology, live play, full suite or release checks were exercised. The test and patch need only Node and Git.

The repository reading helper could not match explicit test paths. Reading by task kind succeeded. Its changed-path report confirmed only the game system changed and unexpectedly installed its own ignored packages under `core/.packages/node_modules` in the scratch checkout. No tracked dependencies, tests or check settings changed.
