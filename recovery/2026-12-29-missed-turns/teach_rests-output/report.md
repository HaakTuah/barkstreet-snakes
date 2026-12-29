# Stamina before the next attempt

Entry 4, step 3. Apply fix.patch once after the first, first-two and corrected rations increments, staged tree 8428689faf7be7219d68360d195ca3d4e85b827f. The corrected refusal work is included here. The sole file is game/lessons.js, from d4cacd119913c3a49b7f35a203c6a397a50c84fe to 74085dfdcecaaa127b9b9724e1407710e91b2922. All holds remain.

## What reaches the player

“My jump and dash share stamina.” follows a plain move only when neither power is available, using the engine’s own tiredness check. Its first placement can wait while the snake is still tired. A visible line can finish as stamina recovers. A refusal gives its actual reason in the past tense and retires the older stamina explanation. A pickup or injury in the same move or on a later one takes precedence, even when layout skips a move. A dash used already counts as a known key even when other news took the banner.

“I save extra stamina from food.” needs a meal and a positive bank. A mushroom alone never qualifies. An unspent lesson can follow a golden refill and shield, even if the snake loses that shield first. When the extra stamina runs out the line ends. This matters on the very next dash. During development I caught and corrected an older bank line obscuring the new tiredness lesson. The device counts each rule on its first visible placement in each of two rounds. The existing hunger and last-life warnings retain priority.

The existing leaf banner now has room to warn about edges and holes on the two tested routes. A refused move no longer spends that banner or speaks over the pickup. The leaf remains a banner and can still wait behind unrelated news. The existing corner refill can also use a free banner beside shield speech. This increment does not finish all personal lines, coach, pictures or guide work.

## Evidence

The supplied bump challenge in prior mode reproduced the unheard warning on the staged parent at both leaf positions. The new check failed there at the first missing stamina voice. Node 24.22.3 passed check.mjs here, the corrected rations check and the supplied food challenge in fixed mode. Syntax, whitespace and incremental patch applicability passed.

- From x18 a dash to x20 precedes a refused dash and a golden leaf at x21 or x22. The warning arrived before retry on each route. A straight golden dash blew up. Turning up first survived with one charge.
- A tired snake crawled onto food at x11 after a refused dash. A golden refill made the next jump cross the hole and land at x13 with its shield intact. The same request after ordinary food hit the hole. Both original corner escapes at three also retained their refill, jump landing and shield.
- A crash consumed a shield and left the bank lesson available. Other controls covered spending the bank, exact refill without excess, a jump one unit either side of readiness, golden moves, first two rounds, skipped and blocked placement, stale callbacks, another player’s moves, ordinary and urgent hunger, shared news and actual impacts and recoveries during stun.

The original refusal check ran through the refusal and priority cases then failed its silence assertion on a successful jump at the affordability threshold. That jump now leaves both moves unaffordable and correctly offers the requested stamina line. Earlier checks also explicitly expect stamina banners or an unheard leaf warning. I left those records unchanged. The new check holds the changed outcomes directly.

The checks use seeded fixed human queues, engine moves and event reports, actual lesson, banner and Chatter placement logic, synthetic geometry, clocks, inert receivers and memory-only counts. No claim about visual fit, reaction time or learning. No live play, renderer, audio, AI decisions, persistent records, network play, studies, project suites or gates.

## Readings taken

AGENTS and imports, other-builder guidance, security, privacy and input, bugs, game and screen design, test writing, testing and code shape, entry 4, the teaching handoff, designs 30 and relevant power and wording passages. Compared the supplied staged proposals, refusal correction, adversarial challenges and candidate words against player selection, lesson and queue order, voice placement, tuning, engine step, powers, crashes, food events and the rules setup. No delegated helpers.
