## Updating

The newest version, by itself between rounds (entry 2v, 30 October 2026). The owner: "It should update when you start
game. [...] Like why would I not want the latest version?"

- **How a page knows.** `version.js` names its build: `'dev'` in the repository, stamped with the commit by
  `.github/workflows/pages.yml` as it builds main's copy and each preview's. `update.js` asks for `version.js`
  afresh (no cache) when the page is shown again after being hidden and every 30 minutes; a different build means a
  newer version is out. A fresh load is already the newest (`sw.js` asks the network first).
- **When it goes in.** Only on the start card or the round-over card, alone: not during a round, a nap or a
  countdown, not online, and not while the Field guide, the rivals' picker or a typed name is open. Then it reloads at
  once, with no question; records and settings are kept, as on any reload. Before reloading, the page's own files
  are fetched afresh, so the reload gets all of them new and never a mix (Pages lets a browser keep a file 10
  minutes). A build a visit reloaded for and didn't get (the site half published) is let be for that visit: no loop.
- **Online.** Host a game and joining a room each look first (up to 2.5 s) and, with a newer version out, reload
  into it and go on there: the host's room opens, the friend joins the same room (`?join=`, as a link does). So a new
  room starts everyone on one version. A friend turned away for its version (the protocol differs) looks again then.
  If the friend isn't behind, the host is, and the card says to reload both pages, as before. No message changed.
- **Never at the wrong moment.** The reload waits until the files have come, so the moment is asked again just
  before it: a round started meanwhile, or a room given up (Back), and it doesn't happen; it goes in at the next
  moment between rounds. A file that didn't come (offline, or slow past 5 s): not now, again in a minute. Storage
  blocked outright (all cookies blocked) never stops the game: nothing is kept, and it plays. The worker keeps no
  copy of the look at `version.js`, so the offline copy's `version.js` always matches its other files.
- **What changed.** `version.js` keeps one line per change a player would notice, newest first, written by the PR
  that makes it. Pages publishes the newest commit on `main` once its checks pass. A returning player's start card
  shows the newest line with "New: " in place of the intro. It fits the same space on the smallest phone.
  The line lasts for three rounds started from the start or round-over card. Steering straight into play,
  watching rivals and playing again in a room all count. Waking from a nap and starting from the lobby don't.
  A first visit shows no notice because everything is new.
  A different line gets three starts even on the same day. The same words keep their count across builds and dates.
  The browser saves the words, date and starts left in `snake-news` in localStorage. A record with only a date and
  count keeps that count if the date matches, then picks up the words for the next comparison.
  At a start, a tab with a notice uses the saved count for the same words and leaves other words alone.
  Even a line that comes back after another gets three fresh starts. If saving fails, the tab counts locally.
  A higher saved count tells the tab the words came back. Otherwise it deducts any unsaved starts from the
  matching count, even if another tab replaced and restored those words without a visible increase.
