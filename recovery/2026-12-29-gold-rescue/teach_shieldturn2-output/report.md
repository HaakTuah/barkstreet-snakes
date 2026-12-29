# First golden apple, second proposal

Replacement for the first shield increment. Apply fix.patch to the incoming tree c0c67dd0caf98ee85138617352e8abe1fc9fd6ed after first.patch. Only game/lessons.js changes. All holds remain.

## Decision

“Golden apples refill my stamina.” and “At 4+ I may shield my tail once.” each use 32 characters. The threshold concerns actual body length. Growth comes later. A shield can spare tail on a survivable crash, with a stun. It offers no guarantee of surviving or avoiding a loss if only shedding tail makes room.

The refill buys a next move, so it gets the pickup banner immediately when free. The shield uses the snake’s voice. If a banner is busy, the voice offers the refill first. An unplaced refill can instead take the banner once free. After the refill the shield line waits for voice space. Only first visible placement spends a voice lesson. The free banner is marked when sent to the unobstructed queue. Neither lesson displaces round news. A fresh warning at three takes precedence. The new pending record is local round state, with no persistent storage or new counter.

## Reproduction and checks

The original challenge reproduced both gaps. A tired snake could escape with a plain jump, yet saw no refill explanation. In the corner, the first fit at five gave only the warning for three. The earlier staged banner named the refill. The adapted check failed for the missing refill before the revision. Testing a jump to the apple also exposed a busy banner from takeoff.

Node 24.22.3 passed check.mjs, using fixed human moves, the rules setup and real voice selection, fit and display logic with inert effects. The saving-turn cases use the real banner queue. The smaller fixtures record banner calls and supply availability. Tests use fixed box dimensions and synthetic clocks.

- An exhausted snake facing three holes died on each crawl. A jump after gold landed safely. A jump after ordinary food failed. A plain jump exhausting the bar on takeoff also let the snake jump again after landing on gold. The busy banner left the refill to the voice. When both channels were blocked a free banner picked it up once, with the shield still available.
- The same conditional shield line fit at three and first fit at five after the blocked corner. A later crash spared the tail and stunned. Shedding one segment as the only escape kept the shield at three and dropped the pending line. Expiry, use, replacement, autopilot, spectator, death and stale callbacks were exercised.
- The saving-turn path retained ordinary hunger, including a blocked urgent line, the recovered warning in snow, seat change, note and nap. A strong mushroom after gold brought back urgent hunger ahead of an unplaced shield. Other golden pickups, later banking and shared last-two news passed.
- Syntax, whitespace and patch applicability against the staged index passed. No suites, gates, play study, real rendering, audio, network play, storage, AI decisions or timing measurements.

## Limits and readings

A free banner and a shield voice can coincide. The check establishes offered words and engine outcomes. It cannot show a player reads them in time or that a real device will fit them. If both channels stay blocked through shield use, expiry or death, the unseen voice offer can be lost without spending its round flag. The existing guide and first-crash words were left alone as directed. The guide omits the exception at three and a first crash may still imply a lost tail when shielded.

Readings taken include AGENTS and imports, other-builders, SECURITY, bugs, game design, test and code shape guidance, the teaching entry and handoff, design 30 and the relevant apple, stamina and crash passages. The incoming saving-turn check and challenge, pickup and voice implementation, banner queue and relevant rules informed the choices. No helpers delegated.
