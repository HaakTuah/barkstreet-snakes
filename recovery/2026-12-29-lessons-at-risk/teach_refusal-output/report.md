# A refused jump or dash

Teaching entry 4, step 3. Local proposal only. All holds remain.

The supplied patches produced trees c0c67dd0caf98ee85138617352e8abe1fc9fd6ed and 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab in order. The incremental fix.patch applies to the second tree and changes game/lessons.js alone. A separate index produced 66041ab3bc5281a54caf50706ea415eec53d810f, matching the tested lesson file. The incremental diff passed the whitespace check.

## Reading taken

| Engine event | Personal line |
| --- | --- |
| fizzle.resting | I needed more stamina to jump. |
| fizzle.landing | I had no room to land. |
| fizzleFlash.resting | I needed more stamina to dash. |
| fizzleFlash.landing | I couldn’t dash that way. |

Each line explains the last attempt. Stamina may recover on the very move that refused a power. Coming out of a stun, a snake can already be facing a new direction. The engine supplies the reason and the original cell. That cell stays clear along with nearby food and the voice's existing reservations. A stamina shortage suggests waiting for that power’s notch. A blocked move calls for a different path. The lines make no prediction about the next press.

A refusal has its move to find a spot. Once visible it gets the usual reading interval. This is a choice about freshness. A hidden line leaves that rule eligible for another attempt. A new warning can interrupt. Pending hunger and last-life speech take priority even if they could not find space. Existing first-crash and coach behavior and guide descriptions are untouched. The same engine refusal categories can also describe blocked golden moves, so the lines avoid naming a charge or promising a cost.

Count each reason for each power independently on first placement, once in each of two rounds. The existing Records.kept map and per-round flags suffice. A simultaneous refused jump and queued dash can both be reported by the engine. The first eligible explanation gets the voice. My initial lookup saw only the first event, which hid the dash if the jump was already learned. The check exposed this and the existing event loop now considers both.

## Checks

Node 24.22.3 ran check.mjs from the checkout. It failed on the staged proposal at the first missing jump explanation, then passed the increment. The supplied ordinary hunger check also passed. Both use fixed human input, seeded rules setup, in-memory records and real lesson and Chatter voice logic against inert recorders. No helper agents.

The four cases each show twice across fresh loads and stay quiet on a third board. Every first and second explanation is followed by a successful next-move retry. A separate longer shortage allows steering to a meal, then a new explanation after a blocked placement. Other checks cover the exact cost threshold, another seat's attempt, expiry, a changed board or seat, autopilot, death, duplicate placement, nearby food, pending and newly arriving danger and two refusals on one move.

Read AGENTS and imports, other-builder instructions, floor privacy and input, SECURITY, bug, game and screen design, tests, test writing and code shape guidance. Used the teaching entry and queue section, design 30 and relevant powers and stamina passages, supplied voice, counter, challenge and patch materials, and the relevant lesson, player, Chatter, rules setup, engine and tuning passages. No unrelated bug found.

This exercise checks recorded placement with synthetic boxes. Readability and player understanding remain unverified. No live game, browser, renderer, audio, persistent storage, computer-player decisions, full rounds, studies, suites or gates exercised.
