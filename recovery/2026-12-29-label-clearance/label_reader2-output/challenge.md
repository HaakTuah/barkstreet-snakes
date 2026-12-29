# Ledge contact, second review

**No blocking finding in the revised arithmetic.** The small contact allowance in `render/bird-perch.js` lines 169–173 restores both previously lost exact fits and the inherited nearest-place failure. It addresses roundoff at a single word and at two independently converted edges. No first-proposal changes or cleanup were combined with it.

## How much the test allows

At SIZE 768 the nominal tolerance per edge is 6.821210263296962 × 10⁻¹³ board units, six floating-point steps at 768. In CSS pixels that is 4 × Number.EPSILON × board width. A 432 px board gives approximately 3.837 × 10⁻¹³ px per edge. These are tolerances on the computed bounds. Conversion, addition and projection can round separately, so this is not a universal error bound for the original rectangles.

I deliberately made the padded box intrude on **both** sides. With a 392 × 610 screen, board x 4, y 161, width 384, unit 10 CSS px and target x 560, the default span [254,297] fits labels ending at 254 and starting at 297. Move each label inward by 6 × 2⁻⁴⁴ px. It still fits even though the gap is 6.821210263296962 × 10⁻¹³ px narrower than the padded box. Move each inward by 7 × 2⁻⁴⁴ or by 1/64 px. Both force a different perch. Mirroring the geometry gives the same results. Repeating with foliage expanded by its own gap and with a candidate rim snap against a label or foliage yields the same cutoff.

This is a genuine numerical allowance on the outer padding. At this scale it consumes approximately 3.41 × 10⁻¹³ px of the 1.5 px clearance on each side. It cannot explain visible contact. The constant is appropriate for the tested board geometry. The unchanged screen and ranking slacks are much larger at 10⁻⁶ board units and do not set the obstacle tolerance.

## Exact-fit controls in CSS pixels

| Tested condition | Narrower by 1/64 | Exact | Wider by 1/64 |
| --- | --- | --- | --- |
| Only 42.0625 gap | Word-free fallback | [239.921875,281.984375] | [239.9375,282] |
| Same gap with a distant option | [12.9375,55] | [239.921875,281.984375] | [239.9375,282] |
| Inherited 42.375 gap | [243.25,285.625] | [303.625,346] | [303.640625,346.015625] |

The first two rows agree with main, including its intentional fallback where the smaller gap cannot fit. The lost fit that formerly led to a 6.078125 px padded-box intrusion is clear again. The last row corrects main's distant choice at equality. In that exact case independent projection of the computed right edge gives 346.00000000000006. Claims of zero numerical overlap would be inaccurate.

The original cancellation cases also recover, with unchanged scale, at the caption ending at 90.046875 and switch starting at 293. Mirrored controls exercise the first facing on a tie, a shorter route allowed from the opposite side, and the longer route retained when that entry would put the wings offscreen. No change affects the vertical filter, screen bounds, target-facing requirement, reach condition or sorting. Each obstacle test adds at most two scalar adjustments. The tolerance is computed once per placement. Candidate generation, loops, storage and data boundaries are unchanged.

## Evidence and limits

From the independent clean clone of main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, Node 24.22.3 ran `node ../label_reader2-output/check.mjs`. All listed controls passed. The check substitutes the second proposal's numeric statements into isolated arithmetic functions in memory. It uses exact synthetic inputs and no display, device measurements, product changes or suite runs. Foliage here is a direct arithmetic input. The close portrait row normally hides it.

The same pinned instructions, reviewer, privacy, test, shape and bug guidance apply. Design 38 and the board, label and geometry sources used in the first review are unchanged. The changed proposal was read directly against the perch selection, fallback and rim comparisons. This is a focused review of arithmetic only.
