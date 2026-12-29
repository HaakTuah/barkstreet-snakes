# Phone fold control on pinned main

Stance: adversarial.

**Hold this candidate.** The blank button is real at the DOM attribute
level. The proposed fix can drop focus from a panel that stays visible.
The baseline also rules out this implementation on its own.

## Blocking findings

1. In `fix.patch:17–21`, a first fit of `none` requests blur on the
   focused section and removes its control attributes. In
   `game/screen.js:239–250`, the first fit can be provisional.
   Every column fit shows the help again, measures it and may hide it
   and refit. A resize, font change or activation via `foldChatter`
   can therefore lose focus on an otherwise usable strip. Restoring
   tabindex does not restore focus. The proposed probe calls only
   `fitChatter` and assigns focus before every call, masking this sequence.

   Counterexample with controlled dimensions in CSS pixels, using
   `style/phones.css:136–148,179–194,213–218` and
   `style/panels.css:403–410,497–503,511–520`. At 375 by 630, take a
   column bottom of 628, footer top of 532, and six help lines of 14.72
   each. A 300 px unbreakable item in 278 px triggers horizontal overflow.
   With the help shown, 7.68 px remain. With help hidden, the 30 px
   footer leaves 66 px. The folded strip needs 24.6 px. Start with
   a saved folded choice, fit the column, focus the section and repeat.
   On both versions each call goes from none to strip. Main requests
   zero blurs. The proposal requests one while help is still shown.

   Defer removal of the control attributes and any focus action until
   the final decision. Removing tabindex alone can disturb focus too.
   Preserve direct fits from resize, child-list and font callbacks.
   A truthy provisional argument would also match the font set supplied
   by `document.fonts.ready.then(fitChatter)` at line 220.

   Job: unforeseen

2. `checks/shape-baseline.json:435–439` lists 28 branches. The original
   folding condition remains. The two new conditions at `fix.patch:17,19`
   each add an if and an and, taking the function to 32 by inspection.
   The default mark is 15. The function's existing allowance cannot cover
   that growth. Keep final control updates together in a small helper.
   No gate was run and no baseline was changed.

   Rule: core/tasks/code-shape.md, Never worse

   Job: unchecked rule

## What to preserve

- Keep the measurement attribute for a foldable phone. Its 26 px caret
  allowance changes wrapping. Both visible modes need role, tab stop and
  the correct expanded state. An enabled panel with no room differs from
  a switched-off log. The latter and nonphone layouts already drop the
  three attributes. Neither case needs the stored preference changed.
  The separate labelled switch remains available. A named section can
  still be exposed as a region after losing its button role.
- Avoid unconditional blur. Only a focused control that actually vanishes
  warrants a focus decision. If an explicit handoff is needed, verify the
  adjacent switch as a predictable destination with scrolling suppressed.
  Never take focus from another element. The proposal explicitly blurs
  only a focused phone section at none. Its fake focus model assumes that
  removing tabindex at off or on rotation leaves focus unchanged. Browser
  behavior and spoken output remain open.
- Existing key handling at `game/screen.js:149–156` does not filter
  repeats or stop bubbling. The native-button checks and repeat guards
  at `game/input.js:178–232` happen later. Space can also wake or jump,
  Enter can trigger a round command, and a held key can toggle repeatedly.
  These paths predate this proposal. A programmatically targeted key
  could still reach the section at none. A bare section click is excluded.
- Desktop scrolling is limited to a separate media range in
  `style/beside.css:58–69`. The scrolling decision, clamps and fade
  call stay in place. The resize observer watches the section box, the
  mutation observer only direct child-list changes on the log. Removing
  role and tabindex alone does not change that list. Neither observer
  repairs a lost focus position.

## Reproduce the counterexample

From a clean checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`
with sibling output directories, use Node 24.22.3.

```sh
sha256sum ../chatter_access-output/fix.patch
git apply --check ../chatter_access-output/fix.patch
node ../chatter_access_review-output/check.mjs
```

Patch digest `84841911679d5f9c2f75332f8c2ebc7139eff08f215da0a71cfe21b10c60e0df`.
The applicability check passed. The independent probe checks exact
function digests and runs only the reviewed column and chatter functions
against synthetic objects. It passes when the regression is reproduced.
The numbers are possible inputs, not measured browser geometry.
The probe covers the folded empty log and counts explicit blur calls.
No supplied probe, game, browser, suite or gate ran. Actual focus, font
metrics, observer delivery, scrolling and keyboard events are unverified.

Read the project and review rules, security and user data, shape, test
and bug guidance, screen and game guidance, design topics 13, 31, 33 and
42, the relevant markup, style and event paths, and all three candidate
files as text. The source checkout remains unchanged.
