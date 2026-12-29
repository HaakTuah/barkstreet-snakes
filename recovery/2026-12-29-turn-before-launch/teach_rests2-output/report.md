# A meal during the dash

Entry 4, step 3. This is a complete replacement for the previous stamina increment. Apply fix.patch once to staged tree 8428689faf7be7219d68360d195ca3d4e85b827f after the first, first-two and corrected rations increments. It includes the corrected refusal work. Only game/lessons.js changes, from d4cacd119913c3a49b7f35a203c6a397a50c84fe to 40b56814f9e2c03a91008d20ba297c87898d728c. All holds remain.

## What changed

The independent check reproduced all three findings on the first proposal. Its positive mode failed there on the missing tiredness line.

- A plain dash can cross ordinary food and still leave both moves unavailable. The engine’s actual stamina step after the meal now decides whether to offer “My jump and dash share stamina.” A golden refill, special pickup, refusal, hit or danger warning keeps priority.
- “I save extra stamina from food.” can finish through a second ordinary meal. The first proposal used every bite to cancel both refusals and bank explanations. Every pickup still retires a refusal. The stamina lesson tracks interruptions separately. A new power use, higher priority pickup, hit, refusal or fresh hunger can retire it. A shield can be spent and the bank remain.
- The routine dash prompt waits while a first bank lesson is pending. It can come back after placement or spending. No change to the threatened-ring warning or shared news. The blocked corner has no bank speech before the jump and uses no count or key prompt. This does not guarantee a fitting bubble.
- The reported branch count was over the mark. Recording the move’s effects now happens separately from selecting the line. I did not run a structure gate.

The two stamina lines and four refused-move explanations count on first visible placement in each of two rounds. The leaf warning gets the free banner before the tested retries. Existing unrelated news can still delay it. The inherited golden refill can still take a free banner alongside shield speech.

## Focused evidence

Node 24.22.3 passed check.mjs, the first stamina check, the corrected rations check and the food challenge in fixed mode. Syntax, whitespace and incremental patch applicability passed.

- With ordinary food on either dash cell, one unit of remaining stamina separated a successful jump from a resting refusal and impact. With the meal at either cell or both on the independent three-segment board, the tiredness line preceded the fatal jump attempt or safe turn. Gold restored the jump and preserved the shield.
- Two plain apples kept the exact same bank reading, with the same start for visible speech, one log and one count. Spending the bank then allowed the new tiredness line. The checks also covered blocked placement, third-round silence, real shield consumption and later banking, and an unseen hunger receipt after saving gold under shared news.
- With the real newsFree predicate the routine key stayed unspent on the blocked banking turn. On a clear turn the explanation fit and the prompt returned. Both leaf routes warned before the retry. The original golden corner escapes and the shared announcements still passed.

The unmodified independent challenge in --fixed mode reached a missing inRingReach function once the dash key left the banner available. Its original harness does not supply the predicate. The separate control.mjs adds just that inert predicate to the harness. All assertions are unchanged. Both commands passed.

    node ../teach_rests2-output/control.mjs --fixed
    node ../teach_rests2-output/control.mjs --fixed --reachable

The first run assumed the opposing head could not reach the ring and had no such warning. The second assumed it could and got the ring warning during the jump. Both retained the bank priority, jump escape and fatal dash and crawl outcomes. This does not establish which geometric answer is correct. No excluded source was opened or run.

The older refusal check’s silence expectation on a real tiring jump and earlier checks that require stamina banners remain incompatible with these requested words in speech. Those originals remain unchanged. The checks use seeded human queues, synthetic geometry and clocks, real lesson, queue, Chatter and player decisions, and inert receivers with memory-only counts. No claim about visual fit, reactions or learning. No live play, renderer, audio, real storage, AI decisions, game network, studies, suites or gates.

## Readings taken

The initial AGENTS and imports, other-builder, privacy, security and input, bugs, design and screen, test and shape guidance, entry 4, handoff, teaching, powers and wording passages still apply. For this revision I used the independent meal challenge and its check, the prior stamina report and check, and the named lesson, player, queue, banner and stamina passages. No delegated helpers.
