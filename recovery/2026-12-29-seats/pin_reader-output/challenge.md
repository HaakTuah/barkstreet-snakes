# Independent static review of #904 and #906

At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, the small-board flow and pin equations hold for single-line names in an untransformed card. No browser, interaction, visual measurement or test run. No change or fix verified.

## Narrow mouse case

- The name width W belongs to the strong element. The list sets 0.85rem, the button inherits the font, and the seat overrides the generic 600 weight with inheritance. Strong still gets its own emphasis. Use the actual strong metrics after Fredoka loads. The hint's 0.92rem at board heights over 300 through 380 does not size the names (base.css 132–143, panels.css 150–174, small-boards.css 68–89).
- Holding list width A and metrics fixed, the reported transition gives ΣW+91 ≤ A < ΣW+104. This already implies W₁+W₂+74 ≤ A−17−W₃, so the first two pinned seats fit together. The third alone shifts its name left by 6.5 when pinned. Count seat rows separately from the full-width tip. Verify unchanged A, metrics and fitting classes before using that deduction.
- For the new lower pin, the second word's sample x minus that pin's centre x equals 12.5+(W₁−W₃)/2+(f−0.5)W₂. If W₁ exceeds W₃ by more than 1, both 50% and 80% lie right of the nominal expansion. This leaves 20% worth checking first for this candidate. Baseline alignment, vertical separation, rounding and paint order remain unresolved. Capture all three exact points and the actual interceptor on the failing baseline before any layout edit.
- The unbreakable keyboard hint remains a plausible separate overflow source. Its flex item has a 100% basis with automatic minimum width. Check its third span, the sticky row and both scroll axes at deal. The fit cache ignores horizontal excess and can retain its signature across textless pin changes (game/hud.js 110–123). No causal link to a missed hit follows.

## Touch and forced colours

- The ordinary 26×36 expansion reaches 4 into its own name and 2 into the next seat box. With forced 1 px borders, flow ends at E+1, the pin expansion spans E−2 to E+24 and the next seat starts at E+23. The pseudo-element is anchored to the padding box. Neither footprint provides 44×44. Above board height 490 the 22×22 pin also merits separate scrutiny against the general 24 floor.
- At board widths from 375, coarse seats add 7 vertically per side from the padding box. Forced borders leave only 6 outside each border, so a seat of border-box height H reaches H+12 vertically before occlusion. A 30 minimum alone permits 42. Actual H could be larger. Below 375 the 44 minimum applies directly (access.css 4–20, 61, 78–80).
- The forced-colour cases in tools/ui/06-phones.js 125–137 use 320-wide viewports. They miss that wider-seat rule. The height scan checks a single column, row identity uses rounded seat tops and height equality uses scrollHeight. Preserve those checks and distinguish geometric ownership from delivered actions, including lift-point validation (game/input.js 365–383). The reported touch hits support the overlap explanation. They do not demonstrate a release.
