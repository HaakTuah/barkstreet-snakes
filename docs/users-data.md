# What the game remembers and shares

## In your browser

Open the **Hall of Fame** (H) to see your records. **Clear everything** there clears the scores, story and best
score in that browser. It leaves your name, browser ID and preferences in place. To remove all local saves and
the offline copy, close the game tabs and clear site data in your browser. This can affect other pages on the
same site, including previews.

The game keeps these entries in local storage across visits until replaced or cleared. They belong to the site's
origin in this browser. The game has no account that syncs them across devices. If a write fails, the game can
still keep records and count down the current notice in memory until the page unloads.

| Key | What it keeps and why |
| --- | --- |
| `snake-news` | The latest notice's date, words and starts left (0 to 3). The words distinguish notices on the same day. The record stays at zero to avoid repeating a notice. |
| `snake-name` | Your chosen name for the Hall of Fame and online play. |
| `snake-player` | An ID the game makes for this browser to recognise the same round when friends share scores. |
| `snake-highscores` | The overall top ten and your top ten, including names, colours, results, dates, player and round IDs and whether rivals were chosen. New rounds can displace old rows. |
| `snake-stats` | Tallies for Your story, including places, food and who knocked you out. |
| `snake-best` | The best score shown beside the board. |
| `snake-deck` | Rivals still to be dealt so each gets a turn. |
| `snake-chatter`, `snake-chatter-open` | Whether rivals talk and whether their lines are folded. |
| `barkbite-muted`, `barkbite-music`, `barkbite-voices` | Your sound, music and voice switches. |
| `snake-probe` | A storage check at startup, removed immediately after a successful write. |
| `snake-lineup` | An old choice of rivals may remain. The game no longer reads or writes it. |

Two session storage entries survive a reload for the life of the tab's session. `snake-visit-lineup` keeps your
choice of rivals for this visit. `snake-update` remembers the build the tab tried so it avoids a reload loop.
A request to host after an update is consumed on the next load.

Where supported, `sw.js` saves the [listed game files](../sw.js) and successful local responses for offline play.
It drops the query from cache keys, including a room code. The main cache is `barkstreet-snakes-5`.
A preview has its own `barkstreet-snakes-pr<number>-5` cache. Files are refreshed from the network and older
cache versions in that scope are removed when a new worker activates. The browser can also evict them.

## Where requests go

Each service you contact sees your network address and request details. The service operators decide how long
to keep their logs. The game cannot verify those periods or delete those logs.

- The game site (`https://haaktuah.github.io/barkstreet-snakes/` on GitHub Pages, or the site serving your copy)
  supplies the page, lettering and other files. A served page checks `version.js` for updates, including when you
  return to the tab. Opening a local file skips that check. The game sends no scores to the site.
  Playing alone uses only the site's own files.
- Hosting or joining, including opening an invite, starts the online connections below. The game downloads
  PeerJS from `https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.5/peerjs.min.js` to use its broker.
  `https://0.peerjs.com` and `wss://0.peerjs.com` introduce browsers using peer IDs, the room's ID derived from
  its code, and connection details.
- The host also listens on `wss://relay.damus.io`, `wss://nos.lol`, `wss://relay.primal.net`, `wss://relay.nsec.app`
  and `wss://nostr.mom`. A friend can try them if the broker is slow or unavailable. They carry temporary
  introductions with a shared topic, IDs, timestamps and encrypted connection offers and answers. The game
  rejects notes more than a minute old.
- `stun:stun.l.google.com:19302` and `stun:stun1.l.google.com:19302` help browsers find a route to each other.
  A direct WebRTC connection between host and guest can reveal their network addresses to each other,
  including a local route where the browser permits it.

## In a room

Share the code only with people you trust. A guest's invite URL can carry the code to the page host and into
browser history. The game keeps it in the guest's address bar to rejoin on reload. Copying or sharing the link
puts it on your clipboard or sends it to a destination you choose. Those copies follow the device or app's rules.

The host receives players' inputs and sends the line-up, game state and results to the room. The browsers also
exchange timing and presence messages to keep play in step. The game uses these in memory during play.
When someone joins, the room shares names, game-generated browser IDs and up to ten of each player's best
rounds, including dates, results and IDs to avoid duplicates. Earlier rounds can carry earlier names. A friend's
browser can keep those rows and results from your games together in its Hall of Fame until displaced or cleared.
Your settings, story totals and start-card notices stay local. Clearing local records leaves earlier copies in
an open room and friends' browsers.

See [records.js](../records.js), [the room](../game/friends.js) and [the connections](../net.js).
