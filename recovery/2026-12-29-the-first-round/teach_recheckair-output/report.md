# Air and landing checks

Teaching entry 4, step 3. All holds remain. No changes to game files, original checks, player actions, fixtures or expected results. No first-crash or death lesson adopted.

## Results

On Node 24.22.3 each copy passed all its fixed human action cases on both trees. Run each with Node from the root of the checkout under test.

| Tree | Original crossplay | Original wings | crossplay.mjs | wings.mjs |
| --- | --- | --- | --- | --- |
| d80b4bc3312314c9d8eccf6e411dcd0578e72a8e | Pass | Pass | 28 passed | 10 passed |
| aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49 | Setup failed at line 26 | Setup failed at line 25 | 28 passed | 10 passed |

Applied the support whole patch to main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with the normal index. Reversing the support increment yielded the first tree, where the routes2 whole patch passed a reverse check. Reapplying the increment yielded the second tree again. Verified both tree IDs, reverse applicability of the support whole patch, copy syntax and scoped whitespace.

## Cause and proof

Both old scripts use part() to extract firstOut up to a comment beginning “// Another snake”. The comment above bridgeNear changed at game/banners.js line 35. The end marker is absent, so the extraction assertion stops the scripts before the first board. Both copies replace the same two banner slices with a single read of game/banners.js. The VM resolves the actual board helpers from that source, including the ones for which the old fixtures supplied stand-ins. Reversing just that text substitution in memory reproduced each entire original byte for byte.

| Check | Original SHA-256 | New SHA-256 |
| --- | --- | --- |
| Crossplay | 24afed4d37678b8ae0d40d6d1092ed226564f7ff367395d23ac4426a618becde | 05ea568c9249e0745823d9fdb0044a1e7255de5538ab92e336895d61a8101132 |
| Wings | 355ae949f062a2f568a3bcfd630a651f8772259dab7b657d30816658c7d41ec1 | 741656505ada0e0c3ed247323d0614fc5b59cc0dcb68d57d6ceadfe4af7152e6 |

Crossplay covers a displaced refill before an older wrap, a cut on takeoff with competing hunger, fire and steering warnings, a second dash that cuts after dousing fire, and a queued dash after different landing pickups. Wings covers the final turn to a refill, the next dash through fire, losing a contested landing, and late callbacks for an unheard refill. Both input settings ran. The scripted outcomes and receipt assertions agree across the two revisions. The original setup failures give no evidence of a game regression.

## Limits and readings

These cases exercise real engine steps, swipe logic and Chatter voice methods with synthetic boxes, inert receivers and memory-only receipts. Wings does not bind GRID_SIZE. A trial supplying Engine.GRID and the minimal copy without it both passed on each tree. The tested paths do not require that extra binding. Future scenarios using more of the board helpers may need it. These checks alone do not establish bridge support correctness, real fit, reading speed, guest delivery or comprehension.

Read AGENTS and imports, other builders, reviewer and review guides, input and game security, bugs, game design, tests and code shape, the teaching entry and handoff, designs 09, 30 and relevant moves in 40. Checked the two original scripts and reports, support report and increment, selected support and routes2 harness inputs, setup and relevant banner, core and lesson code. No helper sessions, live game, browser, rendering, AI decisions, audio, real storage, network play, studies, timing measurements, dependency changes, suites, gates, commits or publication.
