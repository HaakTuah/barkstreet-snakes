# Golden pickup controls, revision 2

Complete replacement patch over abbf9c4d25524a81d0bad8e74a734ad2281067db. Changes game/lessons.js, chatter/talk.js and style/panels.css. The first submission and challenge outputs remain intact.

## Readings taken

A fresh swipe is matched to the last queued turn. The dash can take the first. A single repeated turn can be ignored. The touch dash mark and fallback now wait through queued and recent turns, including a held swipe. The mark follows the settled heading only. A turn after placement withdraws the label from speech and live status, leaving the count and caution. A turn before placement leaves the binding due. Either armed move also withholds its own fallback from the moment of input. Successful use still retires the binding, including a fatal first swipe.

The separate, descriptive control label belongs to an unused single-power pickup. Hazard-only lines and mixed counts carry no label. To avoid offering it for just one step before an immediate danger, start it outside a dash length plus one cell from nearby holes and the rim. A visible mark comes down within a dash length. The caution remains. This margin is conservative in all directions. It does not assess the route, predict a rival or guarantee time to read. The existing explicit fallback names the control and the dash danger even if no bubble fits.

A visible label spends its control. A banner offered instead reserves the binding until its validity check succeeds at display. A full queue and an expired banner receive no skipped callback. At the next free banner slot, a still-current unused power with no successful display can teach the binding again. The old queue entry is never patched, retained beyond its deadline or promoted. A player who turns continuously, loses the power or never gets another opening may still miss the help. A visible label withdrawn early can be brief. The fallback can repeat a count and caution when plain speech also fits.

Read the challenge and check, the input, lesson, personal speech and relevant queue methods and the waiting and teaching rules in design 30. Reused the first submission's readings of the project and core instructions, security and privacy, bugs, screen, game design, testing and shape guidance, the teaching entry and queue spec, designs 30 and 40, and named board helpers. No helper sessions.

## Evidence and limits

Node 24.22.3. The unchanged challenge reproduced the incorrect left arrow during an upward dash, the crash against a second fixed human, guarded turn repetition, one-tick exposure and queue loss on the first candidate. The new positive check failed there on the first ambiguous marker. The earlier direction assertions expecting that marker are superseded.

Run check.mjs from a checkout with this replacement applied. The revised candidate passed the focused checks using real input listeners, lesson and Chatter methods, banner handlers and fixed human actions. No arrow through either turn. The reverse-first swipe still sends the dash upward, and against the approaching human it still crashes where the ordinary turn stays clear. All six bindings armed correctly. At a hole four cells ahead, the caution appears from pickup. At five cells the mark survives one ordinary move. Double tap and double Space both jump. Use suppresses repeats on another board.

The queued binding was shown once, deferred, or skipped on use as expected. It recovered after a full queue, expiry or an intervening turn. A queued touch hint did not appear between arming and stepping. The challenge adapter disables incidental news. Recovery checks reopened its newsFree stub after draining the actual queue and advancing the synthetic clock to its freeAt boundary, with no card and incidental landing hints disabled. This checks the free-slot contract, not the real timer schedule. The unchanged mealwrap2 check passed. Incremental application and whitespace checks passed.

Synthetic recipients and fixed dimensions only. Actual readability, device fit, assistive output, online state, timer delivery and user response remain unverified. No live game, rendering, playback, studies, suites, gates or publication. All holds remain.
