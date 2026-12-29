# Mixed gold on the first dash

**The revised first offer closes the earlier gap on these boards.** The warning now precedes the next move when the player is eligible and the speech slot is available. This check establishes the order of offers. It cannot establish whether the player could read a line before pressing.

Start at (19,9) facing right, without charges, wrapping or a portal. Eating the golden beetle and then the leaf puts the head at (21,9) with two jumps and two dashes. The leaf now immediately offers the urgent “My dash. Holes & edges can kill.” The previous version offered only totals there.

| Next input | Result |
| --- | --- |
| Dash right | The third cell is off the board. The dash, spill and death follow the warning. |
| Dash right with a hole at (23,9) | The second cell is the hole. The same events follow the warning. |
| Turn up, slot released | Head at (21,8). The accepted count reports two jumps and two dashes. |

Both deaths record boom and drop two jumps and one dash. The turn is one observed outcome. A golden dash picking up a beetle, spill and leaf gave one urgent warning, then the correct final three of each when a turn gave room for the count. Dash-only leaf grabs from zero and from a full three reported two and three respectively, both with a caution. The dash-only words still leave lethality implicit.

**Two additional checks.** With the warning kept visible through the turn and a dash up to (21,5), the recorder refused each nonurgent count. Late callbacks for the refused lines had no effect. When released on the next move, the slot took “My gold — 2 jumps and 1 dash.” The pips must remain readable during that delay. In a separate case the recorder accepted the warning but withheld its display callback until after the fatal dash. The callback then failed its live check, leaving zero warnings counted as seen.

The revised controller selects the warning before counts (teach_gold2-output/gold.js lines 83–91), keeps it valid while a dash remains and retires refused or stale offers (lines 30–79). Keep existing control teaching and charge cues. Higher-priority speech, placement and human reading time remain integration questions.

## Reproduction

Run `node ../teach_goldmove2-output/check.mjs` from the clean 626653aed2edf3842c4e19ae5f5fdf1189582b7c checkout with the sibling truth and revised gold proposals. Node 24.22.3 passed all eight fixed cases. Reused the original check’s rules setup, two human queues and engine calls with an inert speech recorder and explicit slot choices. No round loop, UI, storage, timing, project suite or gate ran. The original check and game are unchanged.

Reviewed the updated gold proposal, report and checks against the original board challenge, the same teaching spec and designs 30 and 40, and the earlier source review of player announcements, charge use and collisions. No holds changed.
