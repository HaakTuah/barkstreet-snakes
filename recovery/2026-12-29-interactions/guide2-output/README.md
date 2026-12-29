# One Escape per press

`guide.patch` is a full replacement for the earlier candidate against main at
`626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply it directly to that base.

On both main and the first candidate, fresh and repeated Escape from the Field guide in the offline Friends lobby reached `backToStart()` before the book handler. The join attempt advanced from 1 to 2 and the ready action ran with the book still visible and the main screen inert. The test stops the ready action before starting a new board.

The lobby shortcut in `game/input.js` now requires the book to be hidden and acts only on a fresh press. It still precedes the general text-field return so deliberate Escape works from either Friends field. Modifier keys, the carve field, powers and the picker retain their existing order. One local G/H mapping serves both open and closed states. The existing `recordsKey` in `game/book.js` consumes G, H and Escape while open and ignores repeats after preventing the default action. Other book keys retain their defaults. No global, handler registration, Friends logic or check configuration changed.

## Verification

Node 24.22.3, from the checkout root with the two output directories side by side.

```sh
node ../guide2-output/lobby-test.cjs
git apply --check ../guide2-output/guide.patch
git apply ../guide2-output/guide.patch
node ../guide2-output/lobby-test.cjs
node --check game/input.js
node --check game/book.js
git diff --check
git apply --reverse --check ../guide2-output/guide.patch
```

| Tree | Passed | Failed |
| --- | ---: | ---: |
| Main | 5 | 9 |
| First candidate | 10 | 4 |
| This candidate | 14 | 0 |

The same script runs the original eight tests unchanged plus six lobby cases. Both tabs return focus to Host after Escape. Repeats on Close leave both layers unchanged. Repeats on Host after closing never leave the lobby. A second deliberate press goes Back once. Name and code fields keep typed keys, modified shortcuts and deliberate Escape. Syntax, whitespace and application in both directions passed. To undo, use `git apply --reverse ../guide2-output/guide.patch`.

A separate replay of `node ../input-reader-output/lobby.cjs` on all three trees confirmed the ordering. After the fix both Escape events delivered to the book were cancelled and the join attempt stayed at 1. Only a fresh press closed the book. Composing G on a button still opens the guide. Following simulated Tab and Space, repeated G now leaves Your story selected.

The tests exercise the registered listeners and full Friends, book, input, card and round scripts. DOM focus and event delivery are modelled. No browser, live connection, host or join action, package setup, game round or project suite was run for this follow-up.
