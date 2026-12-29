# The strike beside your head

**Confirmed wording bug on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c.** The card says the bird struck directly under your head even when it struck the next tile. This affects the spoken explanation too. The existing rule covers this case. No change to play is needed.

## Reproduction by inspection

In a frenzy fight at the floor, take the marked tile at (9, 9) and a grounded three-segment head at (10, 9) at impact. The aim previously had clearance. The head moved into the warned area. The fight includes that neighbour (engine/fight.js 28–33, engine/beetles.js 79). With no head on the centre, only the centre becomes a hole (engine/woodpecker.js 86–104, 141–150). The adjacent head dies at minimum length (tuning.js 82). Its tile stays. A head on the centre can also die, in which case its tile stays too. A longer snake takes a crash in this fight. Flight avoids it.

The same verdict covers a direct cut, where the struck tile really is under the head and length does not save it. Both paths give the card the same cause, killer, killer ID and fatal value. The verdict carries no centre or fight distinction. The current card adds a location the verdict cannot establish. The bird's temporary zone is cleared at the strike. Neither length nor a later board is a reliable substitute.

## Cause sweep

Tracked engine assignments and inline cause fields at the base, including the nonfatal match. Count with `git grep -n -E "\\.fatal = 'pecked'|cause(:| =) [^;]*(woodpecker hole|pecked by the woodpecker)" main -- engine | wc -l`.

- engine/fight.js 63 — fatal peck on or beside the centre at minimum length.
- engine/fight.js 69 — same cause on a surviving crash, no death card.
- engine/pits.js 47 — unsupported grounded head over a hole falls in.
- engine/step.js 218 — hole rim hit or explosive dash. Crash resolution supplies the verdict.
- engine/step.js 268 — landing or air bump drops a head into an unsupported hole.
- engine/step.js 274 — landing into the hole at its rim.
- engine/woodpecker.js 96 — a head on a piece cut loose falls into a hole.
- engine/woodpecker.js 97 — direct peck on a grounded head in the cut.

Both counts: 8 source matches, 8 lines. The last six separate falls and rim collisions from direct pecks. Crash resolution at engine/step.js 281–315 may also attach a minimum-length, explosion or boxed-in verdict. A rival head-on follows collision handling at 216, 225 and 315. None of these collision verdicts selects the peck line.

## Fact line sweep

Count with `git grep -n -w howYouDied main -- game | wc -l`.

- game/core.js 201–209 — single definition, location claim at 203.
- game/round.js 231 — personal loss card while others keep playing.
- game/round.js 269 — end card after an earlier loss or immediate elimination, including a draw.

Both counts: 3 source matches, 3 lines.

Solo and host use game/core.js 438–472. Guest deaths carry the same verdict in online.js 261, 430 and enter the same afterTick in game/friends.js 406–415. A spectator without a snake has no personal loss line. Desktop and phone share game/cards.js 12, 65, 94–99 for text and announcement. The page is English (index.html 2). Chinese is rival chatter and Copycat's echoes (chatter/moments.js 348–369), separate from this narrator text.

## Other presentations

- Titles and flavour at game/core.js 90–95 and game/round.js 226–228, 316–325 distinguish pecks, falls, rim hits and explosions. No duplicate location claim.
- The solo guide link at game/round.js 250–255 points pecks and ordinary holes to Holes. The Holes row describes a direct peck and the fight exception. The Woodpecker row describes heads in the red strike ring, with a dodge lesson (game/lessons.js 105, 270–283). README 9 gives the general premise. No change to these rules proposed.
- Own death suppresses the news banner. Other first losses use causeFor and shortCause, or names only (game/lessons.js 19–36, game/banners.js 25–32, game/core.js 190–195). The board shows Crunch! for a peck (render/events.js 61–70). Chatter chooses a separate woodpecker death reaction (chatter/moments.js 103, 151). The Hall of Fame separates Woodpecker from Edge & holes (game/round.js 300, scores-screen.js 112–113).

## What let it through

The direct peck and fight tests in tools/rules/03-jump-and-flash.js, 09-woodpecker.js and 30-outline-floor-fight.js guard the verdict. The online check enumerates verdicts. The chatter and input tests check reactions and first-out banners. The card tests in tools/ui/02 and 05 check guide doors, other losses and fit. None located selects the old sentence or tests the shared peck explanation.

## Proposals in order

1. test.patch adds one assertion to the existing desktop death-card tests, calling the page's shared formatter with a peck verdict and a neighbouring fall. No new setup or wait. Exact wording guards the agreed fact if adopted. It tests formatting only.
2. feedback.patch changes only game/core.js 203 to “The woodpecker’s strike caught your head”. It preserves second person, names the hazard and affected part, and repeats neither title verb. It claims no tile, fall or minimum length.

Design 38, “Then it fights” and “Only a head falls in”, establishes the two cases. Core game design requires an explained loss. Screen rule 13 requires accurate feedback. Design 09 line 17 and 41 line 107 still quote the old fact. A delivery change must align those descriptions and add the player-visible news entry per AGENTS.md. Those edits and editorial review remain outside these candidate diffs. The shared subject of the change is the existing explanation, with no proposed rule, teaching, timing, network or storage change.

## Verification and limits

Run check.mjs from the root of the checkout with Node 24. It reads game/core.js as text and evaluates only howYouDied with invented inputs and mock dependencies. On Node 24.22.3 before changing product code, the new sentence failed on all three peck inputs and both controls passed. Only the adjacent example establishes the false location. After the one-line proposal all five passed. Both diffs passed an applicability check against the base index and a whitespace check.

This is a private proposal. No game, engine, browser, suite, simulation, trial, record, screenshot or delivery check ran. The durable test itself, actual gameplay, transport, layout and speech remain unverified. Only the isolated formatter ran. No claim of release readiness.

Readings also included AGENTS.md and imports, SECURITY.md, the other-builders and Codex guides, user-data, bug, sweep, test-writing, copy and review guidance, design 30 on teaching and the guide, and the tracked source and test selectors above. Git and text searches established scope. No additional ideas or helpers.
