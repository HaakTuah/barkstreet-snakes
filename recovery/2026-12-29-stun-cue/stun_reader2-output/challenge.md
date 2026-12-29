# Viewer changes and turn expiry

**The reviewed new-round path clears the press.** `game/round.js` lines 35–36 call `setGame` before `setViewer`. The first clears direction, stun and tick at `render/setup.js` line 97. The second only assigns the viewer ID at `render/world.js` line 118. Switching IDs alone can reuse a press for equal stun end ticks, but no such unreset caller was established in scope. The synthetic switch is a limitation of calling the setter alone. It gives no evidence of a new-round bug or regression.

`game/input.js` lines 84–102 report the direction before the turn is processed. At `render/marks.js` lines 205–240, equality with the current tick still counts as stunned. A matching end tick uses the local direction or cancellation, regardless of the press age. One tick later that stunned press cannot qualify as a moving press. A moving turn can be heard with an empty queue through age three inclusive, subject to facing, neck and drawn heading checks (`render/lead.js` lines 49–57). The viewer’s crash at `render/events.js` line 74 clears a moving direction only. This evidence concerns feedback, not eventual motion.

Node 24.22.3 passed isolated main checks with two synthetic snakes. A north press at 19 held through tick 23. With an unreset viewer change it overrode south, while the exact reset assignment restored south. A stun press at 23 was absent at 24. A moving press at 24 remained at 27 and expired at 28. Only the matching viewer’s crash removed the fresh moving cue. The replay extracts the reset and crash assignments alone. No round, renderer, game or suite ran. All holds remain.

```bash
{
  sed -n '49,57p' render/lead.js
  sed -n '205,218p;225,240p' render/marks.js
  echo '({pressed, queuedOf, pressSeen,'
  sed -n '118p' render/world.js
  echo 'resetPress(){'
  sed -n '97p' render/setup.js
  echo '}, crash(s){'
  sed -n '74p' render/events.js
  echo '}})'
} | node ../stun_reader2-output/check.mjs
```
