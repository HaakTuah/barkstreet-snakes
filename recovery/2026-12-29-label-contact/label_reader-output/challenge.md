# Ledge label review

**Blocking, 6/10 for the proposed comparison.** Design 38 requires the nearest clear place at the current size and permits ignoring words only if none fits. In `render/bird-perch.js` lines 171 and 179 the proposed test makes each individual limit self-consistent. Two independently converted limits can still cross, and in one constructed case the change loses clearance that main preserves. No correction is included.

## Introduced loss of clearance

Use a 390 × 610 screen, board x 4, y 164.453125, width 382, no insets or moss, and cell centre (560,16). Put a caption at [12,74] and five button labels at [113.921875,133.921875], [166.921875,186.921875], [219.921875,239.921875], [281.984375,301.984375], [341.984375,361.984375]. Each has vertical interval [560,576]. Each button extends 13 px beyond its label horizontally with rims spanning [552,582].

The ledge leaves 63.546875 px. Subtract the two 1.5 px margins and divide by 6.2 to get a 9.765625 px unit. The padded width is exactly 4 units plus 3 px, or **42.0625 px**. Only the gap [239.921875,281.984375] fits. All other gaps are shorter. Main uses that span, facing right. The nominal x of 266.9167 moves to 253.62890625. Both padded edges touch in CSS arithmetic. The outline has the full 1.5 px clearance.

The proposed lower bound in board units is 501.8717277486911 and the upper is 501.87172774869106, inverted by one representable step. The alternative facing also fails. The word-free fallback at lines 185–205 snaps to the rim. Its padded span [246,288.0625] intrudes **6.078125 px** into the label. Even excluding the 1.5 px gap and 0.9765625 px outline, the nominal box crosses by 3.6015625 px. This is box arithmetic. Visible ink was not evaluated.

Move just the fourth button and its label right 1/64 px. Both choose [239.9375,282]. Move them left 1/64 px from the exact fit. Both fall back, as required.

## Introduced loss of proximity alone

Keep the same geometry. Use caption [55,95], then [117.921875,133.921875], [170.921875,186.921875], [223.921875,239.921875], [281.984375,299.984375], [346,364]. This opens a clear alternative on the far left. Main again uses the exact fit. The proposal moves to [12.9375,55], also clear, with x 26.64453125 instead of 253.62890625. The gap on the right of the fourth button would put the target behind the bird facing right. The reverse entry would exceed the screen and takes lower priority. Narrowing by 1/64 px sends both to the far left. Widening by 1/64 px restores the near choice for both.

## Separate inherited limit

At board y 163.96875, cell centre (752,16), the exact padded width is 42.375 px. With caption [12,52], speed labels [73,89], [123,139], [173,189] and switches [285.625,303.625], [346,364], both miss [303.625,346] and use [243.25,285.625]. Clearance survives. Moving the last switch left 1/64 px keeps the distant choice. Moving it right 1/64 px lets both use [303.640625,346.015625].

## What the proposal fixes

For the full-size bird with a caption ending at 90.046875 px, reconstructing its left edge undershoots by 2.84 × 10⁻¹⁴ board units. The proposed x moves from 245.5008 to 192.7450 CSS px. With a 63.375 px ledge and first switch starting at 293 px, the other edge overshoots by 1.14 × 10⁻¹³ board units. The proposed x moves from 202.6724 to 264.7208. Both get closer and retain the margin. Separate controls preserve ties, successful snaps in both directions and word-free fallback when the full bird cannot fit.

## Scope and evidence

The short-screen rules leave a 30 px row, 2 px spacing and 2 px bottom pad. At 160 px above the frame the available 416 px admits a 390 px frame with 4 px padding. The board rectangle retains fractional origins despite rounding for the CSS height cap. A 6 px frame-to-row distance or less hides the hanging trim. The short case's button y coordinates are approximate synthetic inputs within the same feet and label intersection bands. Label dimensions, spacing and origins are constructed, not observations of a browser, font or layout. Their exact joint occurrence on a device remains unknown.

Read the task instructions and imports, other-builder and reviewer guidance, both review guides, security and privacy rules, bug, test, test-writing, test-strength and code-shape guides. Checked design 38, `game/screen.js`, `render/bird-perch.js`, `render/bird.js`, `render/core.js`, `index.html`, `tuning.js`, `style/base.css` and `style/phones.css`. No data handling or page writes changed in the proposal.

From the untouched review clone at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, Node 24.22.3 ran `node ../label_reader-output/check.mjs`. It isolates the arithmetic functions and substitutes the reviewed comparison in memory. All assertions reproduced the stated outcomes, including the failures. This is an independent scratch check only. No product edits or suite runs.
