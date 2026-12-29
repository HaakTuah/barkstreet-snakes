# Mute can show a change in credit

Changing only a synthetic death's `killerId` from null to the subject's numeric ID at age 29 switched the selected mood from calm to proud. Design 03 associates those keys with lavender versus orchid on the body and cheeks, and different brows and mouth, including a smug curl for proud. A bite can override the mouth. The bridge challenge's credit difference can therefore matter to presentation **if** it reaches a subject using this selector. No claim about which characters encountered it, whether anyone saw it, or how to settle attribution.

## What can hide the difference

- Stun wins through `stunUntil` inclusive. With a close head and stun ending at age 29, both credit variants selected dazed at 29 and scared at 30. The opportunity for pride expired. With a fresh kill and a stun ending on that tick, the next tick selected proud. Stun does not restart the window.
- A qualifying death takes priority over fear and pursuit. Removing credit for one death leaves proud unchanged when another qualifies. The test requires a dead entry, strict ID equality, a cause other than `self` and age below 30. A missing death tick falls back to −99. There is no lower age check.
- The key changes immediately. In a transition from settled calm, the recorded mix still gave orchid zero weight at 0 and 33 synthetic milliseconds, then 1/6 at 34, half at 200 and all at 400. At expiry the key went calm while the mix still gave orchid full weight at the start of the return. A first observation initializes directly to its mood. Reduced motion requests full target weight. These are mix inputs, not pixels.

## Small cleanup

`fix.patch` lets the first other living head within Manhattan distance two return scared immediately after the stun and credit checks. That removes the temporary flag and the final OR, at the cost of spelling scared twice. Both fear conditions have the same result. With no near head the same four sides are checked, three or more blocked sides still win over pursuit, and the first matching living target still means closing through distance four and stalking beyond. The victim lookup stops at the first matching ID even if dead. No new global, helper, object or callback. No rule or transition changes.

On an open interior position with a head two cells away the recorded hole queries fell from four to zero, also bypassing the four body scans. This is a count on one input. The baseline lists 23 branches at depth one in 15 lines. Removing one OR leaves substantial branching. No shape run or baseline change. A wrapper just to split this flat function would add scope and indirection.

## Verification and readings

From a disposable checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run `node ../mute_mood-output/check.mjs` with Node 24.22.3 before and after `git apply ../mute_mood-output/fix.patch`. Both passed 38 mood cases, a proximity probe and ten transition records. Patch applicability and whitespace checked cleanly. Reversing the patch restored the source exactly. The check isolates the named functions and constants with invented records and inert mix capture. No renderer, play, suites or gates. No bug established. All holds remain.

Read for this task were AGENTS and its imports, the other-builders and tools guidance, SECURITY, the bug and cleaning guides, relevant shape and test guidance, the design index and design 03 face and Mute passages, `render/looks.js` lines 95–149, tuning values, the Mute baseline entry and the bridge challenge's credit implication.
