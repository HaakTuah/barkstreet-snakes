# Hunger, returning edges and golden powers

Apply fix.patch to c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. The two changed files are game/lessons.js and chatter/talk.js. The indexed nine-file base still includes the correction for skipped food warnings.

## Readings taken

The simultaneous case needs a choice of words. I used “My wrap ends. No dash at holes.” for the single urgent bubble when both warnings are due. This packs two related facts into 31 characters, a compromise with design 30’s preference for one idea per line. “No dash at holes” warns even when wrap still protects an edge. If the player has seen the edge line already, only the dash caution is due. If the dash caution has been seen, the ordinary edge line can take over.

An unseen, visible or suspended last-chance food warning comes first. Chatter reports whether that same request is still active. A still-hungry player can hear the next danger when its hold ends. The combined line spends only the edge warning at first placement. Expiry or renewal ends it, preserving the first dash lesson while the player still holds the power. A mixed count waits behind the full warning. A lone dash count after expiry includes its caution. The wrap pickup gives an upper bound on the seconds and can wait behind the warning. Controls retain their existing keyboard and touch words and independent validity. A second meal can update one count while the other cue survives. Only one control is offered per step. The head, turn, nearby food, relevant rims and nearby hole tiles have placement protections. There is no prediction.

The warning has at most two seconds and may vanish before its reading hold finishes. Food or lack of space can consume that entire window. The banner queue can still drop or expire a control. It has no visible receipt. No claim about actual readability, user reactions, banner occupancy or the final tone. No lesson device memory or keycap changes here.

## Evidence

Node 24.22.3 from the staged checkout. The new check failed first on the starting tree with no danger bubble, then on the rim increment alone with just the edge line. The first integration also let a renewed wrap announce its duration over a dash caution. The final change holds the duration behind the caution and the total behind both.

- The new check.mjs passed. It calls real Chatter selection, hold, hide, display and current-line methods with inert recipients, supplied timestamps and manual placement. Fixed human moves take a leaf and jump-only spill before a lethal dash through a hole while still wrapped. The original delayed leaf route, the same-step combination, blocked placement, food interruption, renewal, expiry, two changing counts, spending and regrabbing, stale receipts, ownership and independent keyboard and touch controls passed.
- The unchanged rim2 and bite checks passed, including the hungry edge approach with a saving turn, first-out news and skipped ordinary hunger on the saving meal.
- The unchanged charge2 and dashplay scripts reached the wrap cases and stopped with a missing state binding in their fixtures. Both still expect a wrap banner. These are incomplete runs. The new checks exercise the overlap using running game state and the single bubble instead. No prior checks changed.
- Incremental application against the original index and whitespace checks passed. No project suite, gate, study, live loop, automated player, rendering, playback, storage or publication. All holds stand.

Read the project entry and imports, builder and other-builder guidance, security and privacy, tools, bugs and game design, relevant testing, test-writing, shape and split guidance, teaching queue and spec, design 30 and golden sections of 40, speech and lesson code, controller references, the two proposed fixes, their checks and reports, both challenges and the named dash and meal reproductions. The checks use the project rules setup and seeded loader. No helper sessions.
