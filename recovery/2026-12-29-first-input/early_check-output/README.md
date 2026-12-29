# Challenged 2026-12-29

For #763 I independently reproduced the controller failures on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. At #885 `22e7136af78d0df3fa32c8dc12f8af5564151e27` the guards covered those events while the board was absent.

- Main starts in “ready” without a board. Play, Enter and R read `withPlayer`. Directions, a direct canvas swipe and blur read `snakes`. Each throws. G fails on `openRecords` before the book loads, then on `keepAwake` after exposing records. #885 left records hidden and stored no early touch or mouse press.
- With a board, focused Enter and Tab then Space each needed the modeled button click. Each started once. Untabbed Space and repeated Enter or arrows stayed idle. Blur left ready alone and called pause during countdown. In a non-host lobby, plain Enter did nothing and a focused primary activation reached the room action.
- On main, an early canvas touch could steer after board creation. An early Play touch could click the same button after it changed hands. #885 dropped both gestures. Its unknown touchend still leaves the default action uncanceled. A separate click supplied after board creation reached the current primary. Play starts hidden and disabled, and browser synthesis of such a click remains unproved. In both revisions a touch **begun with a board** still reached the room action when the same button remained under the finger.

See #885 `game/input.js` 185–245, 283–300, 340–390, 402–441 and 539–550, `game/cards.js` 20–31 and 66–72, and `game/friends.js` 105–116, 128 and 149. The first card directs focus to the card itself. The host controls disabling its button.

Both runs passed on Node 24.22.3. From this folder use `node challenge.mjs "$MAIN" "$TIP"` with trusted source roots in the order above. The fixture checks hashes and dispatches events to selected handlers with stand-ins for board, targets, hits, effects and room. It cannot show physical reachability, startup behavior, timing or first movement. No page, game, room, suite or review clearance.
