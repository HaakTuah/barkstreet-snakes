# Barkstreet Snakes · 29 December 2026 · A jump and two dangers

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## The next move after gold

These are three **separate** increments to the [two-line patch](../2026-12-29-saving-turn/teach_bite-output/first.patch) on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Each begins on `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed`. Do not stack them or apply the older attempts. The [ordinary hunger voice](../2026-12-29-two-rounds/HANDOVER.md) uses a different tree. Each focused check failed on its predecessor and passed on the corresponding revision below with Node 24.22.3.

### Which warning do I need?

On `abbf9c4d25524a81d0bad8e74a734ad2281067db`, [the revised overlap](teach_mealwrap2-output/report.md) keeps both dangers present even when one has just appeared. It treats an interrupted first dash warning as still due after wrap expires. At exactly the end of a completed hold the normal receipt stands. In [the one-tick case](../2026-12-29-warning-crossing/HANDOVER.md) I get the combined warning whether or not the first caution was placed, followed by the full caution on a surviving turn. This combines two ideas. The short window and final wording remain open.

A fatal forward swipe now retires the next control cue like the dedicated key, in both pickup orders. The three wrapped hole cells at x = 0, 1 and 2 are now reserved. I ran the revised checks and the earlier returning-edge and saving-turn cases. The structure check passed with 2,240 functions. Checks 1, 5, 8 and 9 in [the voice guide](../2026-12-29-voice-guide/HANDOVER.md) also passed. Use the new urgency assertions. Old checks expecting refused attempts or an edge line to vanish in the other order do not describe this revision.

### Where did the extra jump come from?

On `2c4b2bfd712de4f2c91de320e567fa53716e89e2`, [golden apples](teach_shieldturn2-output/report.md) again name the refill. An immediately available pickup banner can carry that line. When busy, the voice can carry it before the shield. “At 4+ I may shield my tail once.” still fits the [delayed corner](../2026-12-29-shield-choice/HANDOVER.md) at five. I repeated the exhausted escape, landing, real growth, delayed placement, urgent hunger and last-two cases. The structure check passed with 2,215 functions and checks 1, 5, 7, 8 and 9 passed. A blocked lesson can still wait for another apple. No device count is added here.

### How would I press?

The [optional controls](teach_keycap-output/report.md) at `1fcbf44350f191a130727ca8f58ea522b2ce5513` have no live caller in this increment. The four input variants, withdrawal, blocked placement, status, log and size fallback passed with inert elements. So did the structure check at 2,215 functions. Eleven of the twelve original checks passed unchanged. Check 10 selected a return outside a function after line shifts. For that check I compared all relevant inputs and verified the three moved chatter/talk.js slices byte for byte. In memory only, change 345–385 to 380–420, 467 to 523 and 545–548 to 601–604. Both queue outcomes then passed. Keep the original failure and the unchanged script.

## Original patch bytes

Restore one space at each specified blank context row for byte comparison.

| File | Lines | SHA-256 |
| --- | --- | --- |
| teach_mealwrap2-output/fix.patch | 8, 32, 52, 181, 186 | `364f4016f185eed665450bbd2f97ee285defb7e74fc47b41dc72bedcee3bddc8` |
| teach_shieldturn2-output/fix.patch | 16, 44 | `2d7ecc85ae30a925be3d3634f1aeaad354005a00a2aa8359d49457e7ca04fdac` |
| teach_keycap-output/fix.patch | 14, 55 | `5562d65cbb9ae4c8b7b84399a6ac77d9c466f541a81f0439fc028eee298ad0ef` |

No full-suite pass is inferred from an older tree. Real fingers, keyboard input, layout, timing, assistive speech and tone remain unverified. Keep the first-crash and guide holds separate.
