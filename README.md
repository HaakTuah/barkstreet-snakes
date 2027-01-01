# Barkstreet Snakes

A snake game on a fallen, mossy log in the woods: you against three AI rivals, dealt each round from a cast of eighteen, each with a style of its own. It plays in the browser, on desktop and phone.

**Play:** https://haaktuah.github.io/barkstreet-snakes/

## How it plays

Steer your snake round the log, eat to grow and stay out of everything else. A crash costs you some tail, not the round, so you can take a few knocks; hunger, weather, fire and a woodpecker that cuts the log away squeeze the board as the round goes on. The last snake alive wins. Jump and dash are your two powers, and they share one stamina ring round your head.

You don't need to read the rules first: the game teaches each one when it first matters, and the **Field guide** (G, or the open-book button) shows every food, power and danger with its picture.

Tap a seat on the start card to pick a rival. Press **Play** to face the three rivals shown. **Watch rivals** keeps those three and puts a fourth AI snake in your place.

In the **Hall of Fame** (H), choose **Only you** for your best rounds or **Your story** for your stats.

## Controls

| Action | Keyboard and mouse | Touch |
|--------|----------|-------|
| Steer | Arrow keys or WASD | Swipe (anywhere on the screen during a round) |
| Jump | Space, or click the board | Tap |
| Dash | E or Shift, the steering key you're already going, or right-click the board | Swipe the way you're already going |
| Nap (pause) | P or Esc, and it naps by itself when you switch tabs | ⏸ button |
| Wake up | Any key that plays | Tap the board or the card |
| Start / start over | Enter or R (mid-round it asks first) | Play button |
| Field guide | G | The open-book button, or **How to play** on the start screen |
| Hall of Fame (choose **Your story** for stats) | H | Trophy button |
| A rival's note (how it plays) | Click its name tag | Tap its name tag |
| Sound / music | M / N | 🔈 / ♪ buttons |
| Watching speed | 1, 2, 4 | 1× 2× 4× buttons |

## Play with friends

Press **Play with friends**, then **Host a game**, and send the link (or the five-character code) to up to three friends. Empty seats go to rivals. One browser hosts and the others connect straight to it, peer to peer, through PeerJS: there is no game server and nothing to sign up for.

## What the game remembers

The game gives your browser an ID and saves it alongside your name, records and settings. It remembers the latest update message so it knows when to bring back the usual introduction above **Play**. Your browser can also keep a copy of the game for offline play.

When you open an invite link, the game tries to join the room right away. Whether you use a link or a code, your browser sends the host your player name, browser ID, game version and up to ten of your best scores. The host gets this request even if the room is full or the game versions don’t match.

Once you’re in, the host and guests share their names and up to ten scores each. Your scores include your browser ID, dates and sometimes a name you used before. If you have no scores to share, guests get your ID when you play a round. Other players can keep your scores in their Hall of Fame.

The site sees your IP address. So do the services your browser contacts for online play, including Cloudflare, PeerJS, Google and public relays.

If you host, you can see each guest’s IP address. If you join, you can see the host’s. Guests don’t connect to one another. [See what the game saves, who gets it and how to clear it.](docs/users-data.md)

## No build step, no dependencies

Plain HTML, CSS and JavaScript, with no build step, no dependencies and no asset files but its lettering: every picture is drawn and every sound is synthesised in the page. A page left open picks up a newer version by itself between rounds.

## For people working on it

How to run it, the checks and how it is put together: [docs/developing.md](docs/developing.md). Why the game is the way it is, one file a topic: [DESIGN.md](DESIGN.md).

## Licences

The owner reserves all rights to their own work and grants permission to modify and test that work solely
to propose a contribution to Barkstreet Snakes. Third-party works remain under their own licences.

When submitting, explicitly grant the MIT licence for your original work alone and confirm that you hold
all the rights needed to grant that licence.

Including a contribution in Barkstreet Snakes requires separate authorisation, verification of those rights,
independent testing and review in an isolated copy of the project. Submission does not guarantee acceptance.

See [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) for credits and the terms that apply to each contribution,
PeerJS and the Fredoka lettering.
