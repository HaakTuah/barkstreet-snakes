# Hunger and the first golden apple

Entry 4, step 3. Local proposal only. All holds remain. Apply fix.patch over tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab, after first.patch and the ordinary hunger increment. Only game/lessons.js changes. The resulting file blob is 936af43d71827944a228facc936eb41d673a3f11.

## What the player learns

“Golden apples refill my stamina.” and “At 4+ I may shield my tail once.” are separate 32-character lines. Gold can buy a jump before growth. The shield can spare tail on a survivable crash, with stun. Three actual segments are too few. Being trapped or needing to shed tail to make room can still defeat it.

I kept the pickup proposal's immediate free banner for the refill because an escape may depend on the very next press and a head bubble can be blocked. Shared news goes first. With the banner occupied, speech offers the refill first. A free banner can take over an unseen refill. The shield uses speech while the same protection holds. A fresh warning at three wins. Ordinary hunger returning under snow gets the first fit after growth. The pending pickup can then speak while still relevant.

Only the first display of each rule per round counts, for two rounds independently, in the existing proposed snake-taught map. The banner path counts only after the synchronous show with no card, waiting item or breather. Voice counts on placement. An accepted offer alone spends nothing. Hunger can recur in either taught round. Urgent food still speaks in later rounds. A charge banked above the full bar keeps its own lesson. A single apple can now teach banking once the banner is free and charge remains, even after shield use. Subsequent charged pickups retain their normal queue opportunity.

## Checks

From the patched checkout, run check.mjs with Node 24.22.3. It passed, as did syntax, whitespace and incremental patch applicability. The original two hunger checks passed unchanged on their staged tree. The original shield check failed there at the first blocked corner. The combined check adapts the old pickup banner and ordinary hunger banner expectations to their new delivery, leaving the supplied originals untouched. A new case failed when a lost shield also dropped a still-banked charge and passed after separating their lifetimes.

- Three crawl choices killed a tired snake at three. After gold a plain jump landed two cells on. The same press failed after ordinary food. A jump onto gold also allowed a second jump. In a crowded corner the shield line first fit at five. A later crash spared all tail and stunned. An escape requiring the loss of one segment retained the shield at three and dropped the line.
- The real banner queue with inert receivers showed the refill immediately when free. A card, a breather, three waiting lessons, snow and last-apples news delayed it without a write. The first available banner retired a blocked voice offer. Real Chatter placement and delayed fake receipts counted each rule once. Expiry, replacement, watching, autopilot, death, a seat change, a new board and stale callbacks were exercised.
- The saving turn shrank at move 49 and ate at 50. Concurrent snow, the narrow blocked turn, a fresh ordinary line after golden growth, an urgent mushroom shrink, repeated episodes, a nap, a third round, same-step rescue, missing or malformed counts and denied writes passed. Other pickup announcements and shared last-two news remained.

The fixtures use fixed human queues, the seeded rules setup, synthetic clocks and boxes, fake effects and in-memory storage. No live game, renderer, audio, network play, AI decisions, storage, studies, measurements, project suites or gates. Actual fit, readability and whether a player can react in time are unknown. An unplaced pickup can end with the shield without counting. A free refill banner can coincide with shield speech. The cache assumes one tab. No post-crash or guide changes.

Readings included AGENTS and imports, other-builders, security, privacy and input, bugs, game design and screen guidance, tests, test writing and shape guidance, entry 4 and its handoff, design 30 and the meal and golden apple rules. I compared the supplied proposals, checks and challenges with lesson dispatch, food, the player selector, banner availability and queue, Chatter and the records adapter. No delegated helpers.
