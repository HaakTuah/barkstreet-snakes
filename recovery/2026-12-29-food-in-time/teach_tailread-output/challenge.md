# What the player can still do after a cut

Independent local challenge on tree `abfced565acda7058c77c65fa8d65f2ac6ad526e`. Hold the change to the dash hint. The new loss and cut reactions worked on both sides of two successive hits.

## A key shown before a cut stays up through danger

Blocking for the proposed guard. In game/lessons.js lines 151–154 and 263, eligibility is checked only on entry. The existing toast can already be live. The player faces up at (9,2) with an unused, ready dash. A rival cuts eight segments away on the next move. At (9,1) the player hears “At 3, a crash knocks me out.” The prior “Your dash is ready” still holds after toastFade. Dashing now hits the edge and kills the player. Turning right lives. The old banner already had this weakness.

Use the existing lesson option `still` to recheck the local player and the same eligibility condition while showing or resuming a key banner. game/toasts.js line 31 already handles withdrawal. Keep the warning first.

## A ready escape loses its control hint

Blocking regression at game/lessons.js line 152. A fed player who already saw the warning earlier in the round is at (8,10) facing right with a golden dash left and the jump resting. Holes lie above and below. A rival crosses (9,10). At four segments the player gets the key. At three the banner and voice are both silent. Going straight, turning either way or asking for a jump costs the round. The dash cuts three off the rival and exits at (11,10). The first cut lesson also stays silent at three under lines 142–144. Static controls may still be available.

Defer the key for an active last-life warning or hit. Let it return once the warning clears when the player still needs it. A neutral control reminder avoids urging a dash where it is unsafe. No new prediction rules are needed here. Design 40, “Two powers, two presses”, teaches the key until used.

## The separate pocket prompt can recommend a lethal dash

An inherited issue outside the changed reaction. game/banners.js lines 111–117 and game/lessons.js line 271 check the cell beyond the body but miss a hole under the body and a golden dash’s third cell. In a pocket at (8,10) facing right, the same instruction to dash through the tail appears in four cases. With clear ground, plain and golden dashes escape and the player hears the new line. A plain dash through a body on a hole kills the player. A golden dash through that body on clear ground with a hole at (11,10) blows up. A jump from either bad position lands safely at (10,10).

Withhold the instruction for a body on a hole or an unsafe golden continuation. Use the common engine query when the coach is built. The new reaction itself never claimed escape and stayed silent after death.

## Evidence and readings

Run `check.mjs` from the staged checkout with Node 24.22.3. A passing run means the observations above were reproduced, including the faults. The fixed moves use the supplied fixture adapted for two local perspectives, the actual engine and Chatter voice, inert receivers, in-memory lesson records and synthetic placement. Two consecutive golden dashes through a bent rival took four segments each, leaving ten then six. The attacker recorded one lesson and queued repeat news. The victim recorded two fresh reactions, even with identical amounts.

Read the project instructions and imports, builder and reviewer guidance, security, privacy and input rules, game design, bug, test, code shape and player text guidance, entry 4, its queue spec and designs 30 and 40. Traced the supplied patch and report, controls, banner and lesson lifetimes, Chatter placement, dash, jump and crash paths and the rules setup. No supplied files changed. No live game, rendering, delivery, online synchronization or project suites assessed. All holds remain.
