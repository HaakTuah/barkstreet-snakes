# Independent challenge of the #843 ledge patch

The supplied change is consistent with preserving placement for ordinary board rectangles. I found no introduced change to output. Two inherited limits matter to the claim of visibility. The most direct one can put the box over a word despite ample space. Keep a behavior correction separate from this cleanup. This is a static challenge, with no release or visual clearance given.

## Contact arithmetic can discard the only clear candidate

The strict obstacle test in render/bird-perch.js 171 and its replacement in fits both reconstruct the moving edge by adding an offset to an origin obtained by subtracting that offset. The screen checks have a tolerance, the obstacle tests do not.

Take a synthetic upright 390 CSS px screen, a board from 15 to 375, 240 available below it, a full 2.72 bird and target column 8 counting from zero. One label spans 100 to 163 at the bird's height. No hanging decoration or rims. The initial padded box spans 101.118 to 242.838. There is less room before the label than the box width of 141.72. After it the left-facing candidate should end at 304.72, well inside the screen and still facing the target. Yet the calculated left edge falls short by 5.68 × 10⁻¹⁴ board units. Both versions drop the candidate and restore the initial box across the label. Shifting right by 10⁻⁷ board units works. Label ends 162 and 164 both pass. Mirrors cannot rescue this case since the origin after the label is right of the target.

For a future behavior fix consider comparing origins against the contact limits l − b and r − a. Protect both directions, the adjacent ends, genuinely blocked labels and a rim that would reintroduce overlap. This concerns design 38, Clear of the row's words. The defect is inherited, nonblocking for equivalence alone and blocking any universal guarantee of clearance.
Job: unforeseen

## What growing protects

At render/bird-perch.js 68–74 and 110–141 the near lateral cutoff in CSS px is 3 + 4 × (board width / 24) × 0.85 × 0.65 × 1.3. Growth cancels in real arithmetic. If the nearer left or right gutter qualifies and no override acts, a smaller far gutter cannot outrank it. Within a qualifying group distance wins, then larger fit, then stable left, right, top, bottom order. A qualifying upright ledge precedes that group. The second group checks only left and right against the nominal 30 px minimum, then distance and fit resolve the last fallback. In the upright intermediate case the ledge competes against the chosen gutter without gaps down to the 22 px floor.

- Full height above or below has a different cutoff. At board width 480, target (10,0), top 150, left 65 and other clearances 10, hypothetical growth 1.3 allows the nearer top at 127.075 px nominal height. Growth 1.7 needs 182.18 px above, selecting left at 89.125 px instead. This compares constants algebraically. It says nothing about past builds.
- At current phone growth a synthetic 494 × 330 free area with an unobstructed 320 board at (135,5), both edges open and a left target, permits full size on the left. The landscape override excludes that side because it fits whole, then compares the right cut fraction only against that same side's fit and the minimum. Right wins at 0.49652 scale, nominal height 88.01 versus 177.25 on the left. Design 31 describes a column on one side, so actual reachability is unknown. This disproves unrestricted claims over arbitrary input rectangles. Neither case is introduced by the patch.

A smaller or more distant bird could make the direction of its gaze harder to discern. The watch diamond and patch mark are other cues described in design 38. In render/bird.js 75–78 an opposite-side move can even start at the previous perch. No pixels, actual layout, human perception, or gameplay result was observed.
Job: unforeseen

## Checks on the patch

- The early return follows side, scale, pose and bounds. It supplies side as before. The former nonledge path had empty decoration and text lists and skipped rims. No new shared names. The two side assignments at exit could be consolidated by moving the last one just before the new guard, if desired.
- Decorations retain their gap. Words with bottom equal to the top or top equal to the bottom stay excluded. The padded box already includes the outline and gap. The first search includes level words and decorations. Failure restores decorations alone, even with no decorations. Neither search resizes the bird.
- The original facing comes first. The second is suppressed only with a first result and insufficient room for its incoming wing. The origin comes before contacts in input order, left then right. A distance improvement must exceed 10⁻⁶ board units. Equal x and target is allowed. No guarantee of a clear position when even decorations alone leave none.
- A rim needs matching face, inclusive foot height and reach, target ahead or level and the same active obstacles. An equal distance preserves the first rim without epsilon. Only rim placement sets rim true. Button overlap is intentional. Label clearance is conditional. The set of measured words in game/screen.js 74–94 excludes changing chatter lines.
- No new per-frame closure or array work identified. Existing spot caching in render/bird-perch.js 54 and 213–226 is unchanged. Search still has quadratic worst case in obstacle count, twice at most for a cache miss. The patch drops nonledge searches' setup, the y pair, duplicate combined list, predicate factory and per-candidate span pair. Existing local callbacks, flatMap contact arrays and rim tests remain. No timings taken.

## Basis and limits

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Read AGENTS and its imports, other-builders, reviewer and both review guides, floor and project security, bugs, cleaning, tests, test writing, relevant test strength and code shape guidance. Read the design index and targeted sections of 31 and 38, render/bird-perch.js, render/bird.js, render/core.js, game/screen.js, tuning.js and the supplied fix.patch. Git apply's check mode accepted the diff without writing it. Node 24.22.3 ran check.mjs with synthetic arithmetic only. It checks the numerical premises independently of either implementation. Product, browser and suite verification remain outside this brief. Holds unchanged.
