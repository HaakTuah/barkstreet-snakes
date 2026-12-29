# Keep the local loop and the jump’s leading stroke

Scratch CSS alternative against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. All holds stand. The checkout is unchanged.

**Cause.** At tag content widths through 175 px, `style/base.css:387–394` hides the loop after any action. The living local player has both action chips even while resting. Design 03 lines 314–318 calls for retaining icons. The shimmer described in design 40 lines 316–326 is shared, so someone else can keep it going after your own wrap expires.

**Scope.** `game/hud.js:199–214,229–245` builds jump, flash, wrap in order and adds mine to the local chips. The existing seat predicate includes online guests (`game/core.js:241–246`). The proposed descendant selector has six classes against five in the sibling hide. The restore only applies to the personal strip containing a direct wrap.mine child in the same container query. Original children, titles, speech, fills, action states, count hiding and animations stay in place. A positive millisecond still qualifies. Equality and death remove the loop. Its presence cannot predict the next crossing.

## Budget in CSS pixels

| Compact strip | Outer cost | Leading hop cap at −3 | Chip gap |
| --- | ---: | ---: | ---: |
| Current two chips | 2 × 17 + 2 = 36 | +0.55 | 2 |
| Previous local draft | 3 × 12 + 2 − 2 = 36 | −1.50 | 1 |
| Proposed three chips | 3 × 11 + 4 + 3 − 4 = 36 | +0.55 | 2 |

The 11 × 11 SVGs keep their scale. Removing chip inline padding and leaving the 2 px gaps costs 37 px. One pixel comes from the gap after the nonbutton name. The other 3 px of negative margin are transparent start padding inside the strip's existing clip. At a 4 px phone gap this leaves 3 px before the resting chip and zero before its box at peak left. The cap clears the clip by 3 + (1.5 − 0.9) × 11/12 − 3 = 0.55 px. The length gap and outside padding stay the same. Rival focus still gets its entire 4 px.

**Paint risks.** A single 3 px refusal shift against a 2 px gap overlaps boxes by 1 px, as on main. A leftward flash can otherwise paint over the jump tip. The jump flex item gets a higher stack level inside an isolated strip. The closest horizontal extent of the flash stroke is about 1.0083 px inside its box. The loop's left arc is about 1.0085 px inside. A single nudge therefore has only about 0.008 px ideal clearance between a covering box and either stroke. Rasterization can hide that margin. Opposing full nudges would overlap boxes by 4 px and could obscure strokes. This is a bound, with no claim that both peaks occur together. A chip rebuild can also cut an animation short.

The action fill advances in 1.1 px steps instead of 1.7. Rounded backgrounds, inset lines and the reduced-motion refusal shadow now have less room around the icons. Ink can reach a rounded edge. The jump arrow tip at x = 11.3 plus its 0.9 radius already exceeds the SVG viewBox on main. Forced colors can suppress gradients and shadows. Current-color shapes remain in the source. Actual contrast, state legibility and paint order need visual review.

**Inherited fit limits.** A 132 px content box and synthetic 16 px length leave 57 px for the name. At 106 px with a synthetic crowned 30 px length, only 17 px remains against a 30.272 px minimum at a 16 px root. The later crown rule at base.css:437 wins. The length's 1.45× bump reaches 2.75 px into the strip at a 4 px gap. A loop may be obscured there. Equal width budgets do not prove fit or visibility.

**Siblings and fallback.** Rival and friend loops still hide beside any golden action. A lone remote loop still qualifies. Unsupported :has retains the compact hide. Wider tags and browsers without container queries retain existing flex behavior. The HUD key omits ownership, so a reused tag changing role without a rebuild could retain stale classes. The proposal relies on current markup. No script, asset, version, test suite or baseline changes.

## What let it through

A DOM check alone sees the loop even when CSS suppresses it. Width totals also miss transformed ink. Historical coverage is unknown. The local controls model both the sibling rule and the leading stroke.

## Readings taken and evidence

Reviewed AGENTS and its six imports, other-builders, SECURITY, user data, bugs, tests, test writing, relevant tool, sweep and screen guidance, design 03 and 40, index stylesheet order, local seat and HUD code, refusal and bump definitions in game/round.js and game/toasts.js, and scoreboard rules in base, phones, beside and access. Reviewed both earlier reports and challenges, with local patch and arithmetic fixtures as text.

Node 24.22.3 only. An initial base probe confirmed the hide and missing override. From the clean root, `node ../compact_ink-output/check.mjs --base` exited 1 for the missing local loop. Without `--base` it checked the patch context in memory and passed. The synthetic controls cover the 174–176 boundary, expiry, death, fallback, remote neighbors, cap, single and opposed motion bounds, focus and two width examples. Inputs are manually modeled. No game code, browser, rendering, suite or live check ran. This is a candidate for review only.
