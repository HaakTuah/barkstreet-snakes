# Dash choices before and after a cut

Apply fix.patch to tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab. The resulting tree is f04c6fc9656b1c9596148bf45c71dca2ec6918a6. Only game/banners.js and game/lessons.js change. All holds remain.

## Readings taken

“My dash can snip my tail.” describes a choice. “My dash snipped my tail.” reports the actual cut. Neither promises an exit. A player can still take a longer route and keep the length. A cut through a rival teaches “My dash can cut a thin body.” A fresh hit reports the loss, including the same amount on consecutive hits. A higher priority warning gets the voice first. The repeat cut news and shared neck news remain separate.

A fed player can get the regular binding as well as the pocket observation once the key is due. Both describe the same move. They use the same conservative check of controls, current seat, available power and the whole stretch of log, including the third cell of a golden dash. A single body crossing directly ahead is allowed. A head close enough to contest the lane, a hole under a body, a marked tile, fire, a second body layer, a returning edge or a pending power defers the suggestion. The key checks again while visible. An actual forward dash records use even when stamina news gets the banner first.

The pocket must have less reachable room than the snake's length. A tail that will move away counts as room. The search runs only on a possible own cut before teaching it. An unseen observation expires on the following move. After first placement the general statement can finish over clear ground, and gives way to danger, pending input, a pickup or the result of a cut. Like the other lessons it counts the first visible placement and logs the line, once per round over two rounds. A quick press, injury or loss of the opportunity can still shorten that reading. This does not prove how much the player could read. A blocked first placement spends nothing.

## Cause and evidence

The earlier opportunity looked beyond the body and missed both the hole beneath it and the extra golden cell. The binding ran first and had a separate eligibility check. On the parent, four identical fed positions after six seconds all announced that the dash was ready. The neutral key alone still appeared on all four. Two of those presses killed the player. Using the same example for the key and the observation removes that disagreement.

Node 24.22.3 passed check.mjs from the patched checkout. The script combines the two supplied scratch fixtures, using the new past-tense result after a successful own cut and requiring an already visible observation to survive clear moves. Existing project tests were untouched.

- At both 2.4 and 6.1 seconds, with both key and touch wording, a plain dash through a body over a hole killed the snake. A golden dash into a third-cell hole blew it up. Neither lesson appeared. Jumping reached column 10 alive in both cases.
- On clear log the plain and golden presses reached 10 and 11, losing three and two segments to actual cuts. The key appeared only once due and withdrew on the press. A third-cell hole still allowed the plain move. At the edge only the plain dash survived and received the lesson.
- A real turn preserved the full length. The binding withdrew on input. With the turn consumed before the next placement the visible line continued for three clear moves and retired as a hole came within reach. A blocked offer expired instead. Two shorter fixture tails opened the pocket too soon to teach it, so this case uses a longer tail.
- Repeated cuts, growth, last life, hunger, seat changes, autopilot, touch and turn guards, contested landings, hidden placements and the sole golden escape through a rival at length three passed. Syntax, whitespace and patch applicability checks passed.

## Limits and sources

This is deliberately a narrow example, without an engine query or outcome prediction. Other usable dashes may go untaught, including double layers, temporary portal crossings, short tails, nearby rivals and requests made in flight. The separate gains work handles the plain jump's fixed ring. Reconcile that reminder and the final wording in designs 30 and 40 at integration. No renderer, engine, input or Chatter changes.

Read AGENTS and its imports, other builders, floor privacy and input rules, SECURITY, builder and reviewer guidance, bug, game design, test, writing, shape and player text guidance. Read teaching entry 4, its handoff, design 30 and relevant moves in 40. Traced the supplied pocket and cut proposals, challenges and adjacent reminder evidence, lesson, banner, toast, turn, Chatter, power, step, portal and setup paths. Fixed human moves, seeded bare boards, actual local voice logic and synthetic placement with inert receivers and memory only. No live game, rendering, audio, real storage, online delivery, AI decisions, studies, timing measurements, project suites, gates, helpers, commits or publication.
