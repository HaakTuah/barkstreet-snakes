# A charge lost to a flying mushroom

Teaching entry 4, step 3 only. All holds remain. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus crossing2 whole.patch gave c33ba8360de5a7ebf71c9ba921a495d7aba08529. This fix.patch changes only game/lessons.js from that tree to 3a81966c94044660a93efe9c5643458df595fbb1. Verified both directions with the normal index.

## Readings taken

The dash key trusted a charge on a fixed landing even when a mushroom already in flight would fill the player's mouth. Waiting for the actual hit was too late for a dash pressed in the air. The key now waits or retires if a visible shot can reach the head before the required pickup. The check compares the head and remaining fixed jump cells with each shot's direction, range, speed and wrap. A shot can reach the head before movement or hang where the head arrives. A spent shot cannot hang. Food already on the ring stops a shot entering the ring before the player lands.

This guard assumes no intervening blocker will save the pickup. A blocker can therefore cost a reminder. It ignores the player's own shots and does not examine opponents' controls, simulate future moves or anticipate launches. In particular the earlier tick before launch still gets the reminder in the existing expire check. An input already made remains armed. Guest data and device behaviour remain unverified.

## Evidence

On the starting tree crosscheck --fixed failed on eight first and retained cases across the two charge types. The new check also failed with a shot crossing the next cell. On the repaired tree Node 24.22.3 passed both checks, unchanged choiceread2 --fixed --expiry --expiry-fixed, expire, choices2, crossing2, crossplay, crossplay2 and crossplay3. Syntax, scoped whitespace and reverse applicability passed.

The new check adapts the crosscheck harness. At tick 122 the head is at (8,9), headed to (10,9). A mushroom traveling up column 9 two cells below the path hits as the player moves to (9,9). Three below hits there before landing. Both leave the leaf or mixed spill uneaten. Forcing the dash kills at three against two layers. Turning down lives. At one below the shot has passed, and at four it cannot reach the head. Both misses keep the key and the golden cut to (13,9). Keyboard and touch cover the new and already visible reminder. A shot at the opposite edge reaches the player only with the spitter's wrap. The same shot at a closed edge leaves the reminder available.

Read the project imports, other builders, input and project security, bugs, game design, tests and shape, teaching entry and handoff, designs 09 and 30 and relevant moves in 40. Checked the findings, adjacent fixture reports, lesson and banner paths, engine tick, powers, flight, food and tuning. Fixed human moves, actual Chatter and input listeners with inert recipients, synthetic time and in-memory receipts. No helpers, live game, browser, renderer, device, audio, AI decisions, real storage, game network, studies, measurements, suites, gates, commits or publication.
