# Which cell does the head reach?

[Collision expectations](collision.tsv) are predictions from the [Source ranges](sources.tsv) on main `626653ae`. Coordinates start at zero. A dash means inapplicable. Assume otherwise open ground, no powers and no other inputs.

## When a tail leaves

In `tools/rules/01-crashes.js` lines 1–5, a four-cell coil heads Down from (5,5) into its departing tail. Survival alone misses a false hit. The head should reach (5,6) at full length. One pending unit of growth would keep the tail in place during the collision. It would survive at (5,5), one cell shorter.

In `tools/rules/03-jump-and-flash.js` lines 238–244, a six-cell snake heads Right from (23,5) into the edge. A three-cell follower heads Down from (18,4) into its tail. `engine/step.js` lines 126–146 and 205–239 initially omit moving tails, then restore each crashed snake’s tail immediately. With the owner first, the follower hits it in the same sweep. Reversing the seats requires a second sweep. The owner later loses three cells, including (18,5). The table gives the head after collision resolution.

## When the stun ends

A four-cell snake extending left from (5,0) hits the top edge at tick 0. It moves again at tick 5. Supply each turn before its step. After Right at 3, Down at 4 replaces Right. Down at 5 instead goes behind Right (`game/input.js` lines 22–60).

At tick 5 the chevron still favors the latest press remembered for this stun (`render/marks.js` lines 205–218, 225–239 and 250–270). Movement takes the first legal queued turn (`engine/step.js` lines 48–51 and 78–86). A Down chevron could precede a Right move if a frame for that snake is drawn between press and step. No visible frame was observed.

The table gives the first two head positions after the stun. Without a turn, recoil favors Down on this board (`engine/crashes.js` lines 41–55).
