# Barkstreet Snakes · 29 December 2026 · A bounded detour and a fork it misses

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A longer way out can cancel a tail lesson

The [first attempt](pocket_exit-output/report.md) is blocked. It introduced two global names. The [first review](pocket_guard-output/challenge.md) also found cases where unknown growth or a committed turn undermined the proposed escape. Do not apply that patch. The [revised proposal](pocket_exit2-output/report.md) is an alternative to both the first attempt and the [earlier cleanup](../2026-12-29-tail-exit/HANDOVER.md). Each starts from main.

On the eleven-cell bend the revised check finds a full body length of distinct steps and suppresses the hint before the first-use flag can be taken. North twice, east, south twice, east six times reaches (10,3) without an event. The revision checks two walks, each beginning with a turn and preferring straight after that. It cannot stand still. It declines the extra test on uncertain growth, food or committed inputs. The earlier estimate of space remains in effect otherwise. A pending growth step or an apple at (4,1) can cause a real crash at (5,3) on step six.

**Room has limits.** With twelve segments and three extra holes around the far exit, the body-length walk ends at (11,3). The next straight move fails. A full body length is evidence about space under fixed assumptions. It offers no guarantee of continued survival, food availability, safety from moving hazards or which turn will be taken.

**Missed fork.** In the eleven-cell example replace the hole at (2,1) with holes at (1,2), (0,2) and (0,0). At (3,1) west is the wrong choice. East still exits. The [independent replay](pocket_guard2-output/challenge.md) confirmed on the standard board that both versions allow the hint there. Reversing the preference would trade one miss for another. Keep this limitation when deciding whether bounded improvement justifies the extra walk and code.

## Verification

In separate copies of the four evidence folders remove only the .txt suffix on each check. On a disposable clean checkout use Node 24.22.3 and the input excerpts in the reports. The checks read the unmodified main source and the matching patch. I repeated the 18 paired expectations and four fixed human replays for the first version, then 29 paired expectations and six fixed replays for the revision, including the missed escape. The delivery controls are stand-ins. The movement comes from the rules fixture.

Applied alone to main the first patch gave tree `d88dbacbe5571d8d2d09ce1747e35905e8b76eac` with the two-name failure. The [second patch](pocket_exit2-output/fix.patch) gave `fc58da57e570c49c18e62b086ad17de13f402f21`. Syntax, diff and reverse checks passed and only the second passed the unchanged structure gate, with 2,192 functions, 328 imports and 3,079 listed. No baseline changes, suite or adoption.
