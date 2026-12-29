# Dash controls around a landing or pickup

Stance: adversarial.
Score 7/10. Two blocking defects on staged tree b70c70987b6547d424043ecd183b8074fc182be4 from main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. All holds remain.

## 1. A dash pressed in the air can become a fatal golden dash

Blocking. In game/lessons.js 685–699 the ordinary reminder checks two cells at a plain jump's ring for holes and edges. The engine keeps a dash armed through landing (engine/step.js 162–164), eats the landing meal (engine/food.js 162–163), then selects the charge at execution (engine/powers.js 226–240). The ring is fixed. The power can still change.

With 3900 banked, jump now from (17,9) heading right with a leaf at (21,9). At (18,9) the reminder gives E or a swipe while the ring shows (21,9). Follow it. The leaf gives two charges and the warning arrives with the press already armed. The golden dash passes 23 and blows up. A spill containing one dash has the same result. A leaf at (17,9) with a hole at (20,9) kills the same way. Turning down after landing at 21 instead survives. Without the leaf the offered dash reaches 23 safely. With the leaf one cell earlier the golden dash reaches 23 safely too.

The ring check also ignores a body already in the way. Jump now from (6,9) at length three. A long retreating snake lies along row 9 from column 11 onward. The reminder at (7,9) offers a plain dash from the ring at (10,9). Pressing kills at three. Down after landing survives.

Keep the good plain-ring example. Account for charges waiting at the ring and a solid obstruction beyond it before spending or retaining a key. A blanket ban around the current airborne head would also take away the working jump over a rival in the gains2 case. No prediction of future rival turns is needed.
Rule: docs/design/40-powers-and-moves.md, Two powers, two presses and The golden flash cuts deeper.
Job: asked.

## 2. The pickup label and fallback banner bypass the body check

Blocking. In game/lessons.js 196–233 and 326–357, quietPickup checks the rim and holes. A three-cell body can still get a golden dash label even though dashLane at 657–675 would withhold the routine key. The count describes the binding without promising a route. The practical risk is teaching it exactly when trying it ends the round.

At length three with the earlier warning seen, crawl from (9,9) to a leaf at (10,9). A rival's head moves away to (19,9), leaving its body across (11,9) through (13,9) with more tail behind. The count warns of holes and edges and names E or a forward swipe. Pressing kills before growth. Down instead reaches (10,10) safely. With a single layer crossing at 11, the label appears and the gesture cuts through to 13 alive.

Take the leaf at column 7 and keep crawling. A key first shown on clear ground stays through 10, where pressing loses the new segment and stuns. Give the count room without its key on the first placement at column 9 and the fallback banner gives the key at 10 with the same failed dash. Keep the count and danger warning. Defer just the dash binding until a usable opening within its deadline, with the same check when showing or retaining it. Leave jump controls and shared news separate.
Rule: docs/design/40-powers-and-moves.md, A failed flash and The golden flash cuts deeper.
Job: asked.

## The earlier turn conflict

The unchanged gainsread check with --fixed fails at line 245 after the earlier cases pass. The absent opening prompt is defensible. From (11,9) the dash reaches (13,9) safely if the head at (13,11) crawls. Turning that head up and dashing contests the very same cell and kills the three-long player. Keep the guard.

The independent control moves that rival head to (17,11) and lengthens the body so the same crossing stays in place. The opening prompt returns and working forward gestures reach (13,9) even against the rival's turning dash. In a separate run, turning down takes the reminder away. Repeating Down immediately still kills without dashing. This preserves the point of the original withdrawal check without changing its fixture.

## Evidence and limits

Node 24.22.3 passed check.mjs in observation mode from the staged checkout. With --fixed it ran all cases and failed on all seven named unsafe prompts. No fix tested. Syntax, staged tree and whitespace checked. Prior fixtures untouched. The supplied choices harness provides the inert receivers, seeded bare board, actual keyboard and touch listeners, Chatter selection and synthetic placement. Both seats are human and the rival's fixed turns and dashes use the engine. The bank and earlier minimum-length warning are fixtures. No conclusions about player reaction time, device fit, frequency or online delivery. No live game, browser, renderer, AI choices, audio, real storage, network play, studies, suites, gates, commits, publication or helper agents.

Readings taken include AGENTS and its imports, other builders, reviewer and both review guides, floor privacy and input, project security, bugs, game design, test cost and writing, code shape and player copy guidance. Read the teaching entry, queue section, design 30, relevant moves in 40 and the supplied choices, gainsread, gains2, escape and both material. Checked the lesson, controls, speech, toast, step, power, food, tuning and rules setup paths. The separate goldcap refill issue was outside this challenge.
