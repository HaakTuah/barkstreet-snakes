# What the game remembers and shares

## In your browser

In the **Hall of Fame** (H), **Clear everything** removes all the scores saved here, including friends’
scores. It clears **Your story** and resets **Best** to zero. Your browser keeps your name, browser ID,
settings, latest update message and any offline copy of the game.

To remove the rest, close the game tabs and clear site data in your browser. This can affect other pages
on the same site, including previews.

The game and its previews on this site share the entries below in your browser’s local storage.
They stay there until replaced or cleared. No game account links your devices. If your browser can’t save
a change, the game can still remember scores and count rounds until you reload or close the page.

| Key | What it keeps and why |
| --- | --- |
| `snake-news` | On your first visit you see the usual introduction. A new message lasts for three rounds started from the Ready card or a round-over card. The game saves how many are left, plus the date and text so it can recognise a second message that day. |
| `snake-name` | Your chosen name for the Hall of Fame and online play. |
| `snake-player` | An ID the game makes for this browser to recognise the same round when friends share scores. |
| `snake-highscores` | The overall top ten and your top ten, including names, colours, results, dates, player and round IDs and whether rivals were chosen. New rounds can displace old rows. |
| `snake-stats` | Tallies for Your story, including places, food and who knocked you out. |
| `snake-best` | The best score shown beside the board. |
| `snake-deck` | Rivals still to be dealt so each gets a turn. |
| `snake-chatter`, `snake-chatter-open` | Whether rivals talk and whether you prefer one line of chatter or a longer list. |
| `barkbite-muted`, `barkbite-music`, `barkbite-voices` | Your sound, music and voice switches. |
| `snake-probe` | A storage check at startup, removed immediately after a successful write. |
| `snake-lineup` | An old choice of rivals may remain. The game no longer reads or writes it. |

Two entries in session storage survive a reload and last until you close the tab. `snake-visit-lineup` keeps
your choice of rivals. `snake-update` remembers which version the tab tried so it won’t keep reloading.
If an update interrupts **Host a game**, the page uses that entry to try opening your room once after the reload.

In browsers that support offline play, `sw.js` saves the [listed game files](../sw.js) and other files
fetched successfully from this site. It looks up a saved page by the part of its address before the `?`.
Your room code can still appear in the request to the site, your address bar and your browser history.

The main game keeps those files in `barkstreet-snakes-5`. Each preview has its own cache called
`barkstreet-snakes-pr<number>-5`. The browser tries the network first and refreshes the saved files as
they arrive. When a new version of `sw.js` takes over, it removes older caches for that game or preview.
The browser can also discard files to free up space.

## Where requests go

Each service you contact sees your network address and request details. The service operators decide how long
to keep their logs. The game cannot verify those periods or delete those logs.

- The game site (`https://haaktuah.github.io/barkstreet-snakes/` on GitHub Pages, or the site hosting your copy)
  supplies the page, lettering and other files. When you play on the web, the game checks `version.js` for
  updates, including when you return to the tab. Opening a local file skips that check. The game sends no
  scores to the site. Playing alone uses only the site's own files.
- When you host or try to join, the game downloads PeerJS from Cloudflare at
  `https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.5/peerjs.min.js`. PeerJS helps guests find the host.
  Its servers at `https://0.peerjs.com` and `wss://0.peerjs.com` use connection details, peer IDs and a
  room ID made from the code.
- If PeerJS is slow or unavailable, guests can reach the host through public relays. The host listens on
  `wss://relay.damus.io`, `wss://nos.lol`, `wss://relay.primal.net`, `wss://relay.nsec.app` and
  `wss://nostr.mom`. The relays see temporary IDs, timestamps and a topic shared by many room codes.
  The browsers encrypt their connection offers and replies. The game ignores relay messages more than
  a minute old.
- `stun:stun.l.google.com:19302` and `stun:stun1.l.google.com:19302` help browsers find a route to each other.
  A direct WebRTC connection can reveal the host’s and guest’s IP addresses to each other. If your browser
  allows it, the other player may also see the IP address your device uses on your local network.

## In a room

Share the code only with people you trust. The game keeps the code in a guest’s address bar so it can try
to rejoin the room after a reload. A link you copy can stay in your clipboard history. Clearing game data won’t
delete an invite from your messages or the recipient’s.

When you open an invite, the game automatically tries to join the room. Once connected, your browser sends
the host your player name, browser ID, game version and up to ten of your best scores. Scores include dates
and results and can show earlier names. If the room is full or the versions differ, the host already has
this information. The host's game rejects the request without saving your scores or passing them on.

After you join, the host sends your name and scores to the other guests. You get the names and scores of
everyone in the room, including the host, with up to ten scores per player. The lobby list uses connection
IDs. Each score carries the player’s browser ID. The game skips a score if the Hall of Fame already has
the same browser ID and round ID. If there’s no round ID, it looks for the same browser ID and score ID.

When a round starts, the host sends everyone the browser IDs of the people playing. If you have no scores
to share, this is when other guests get your ID. Anyone who joins mid-round gets the same list while watching.

The host receives players' moves and sends the line-up, game state and results to the room. While the room
is open, the browsers exchange signals to keep play in step and check who’s still connected. The game
doesn’t save those signals.

Friends can keep your scores and results from games together in their Hall of Fame until higher scores
replace them or your friends clear them. Clearing your own records leaves copies in an open room and in
friends’ browsers. Your settings, story totals and update messages stay on your device.

See [records.js](../records.js), [the room](../game/friends.js) and [the connections](../net.js).
