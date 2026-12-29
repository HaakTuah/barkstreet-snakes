# Recheck of the first steering cue

Stance: adversarial.

**Result.** I reproduced the original overlap before applying the hint revision. At first contact the HUD returned (147,35) instead of (4,35) beside a rival at (171,40). After the revision, it used (4,35) immediately and again the next frame. The unsteered four-segment case still has no local lesson. The timing rationale from the first review stands. This resolves my specific first-contact finding in the tested revision.

Run `node ../teach_steer2-output/check.mjs` from the assembled checkout. The first assertion about the hint failed on the three supplied voice patches and passed after adding only the steering revision. Additional checks passed on that revision. Node 24.22.3 executes the actual controller statements, HUD, notice, speech and placement functions using inert objects. Counts instrument only the entry to the real hint and banner functions.

- game/core.js 339 passes the handler to chatter/talk.js 469–530. Empty and zero-size returns call it once. A current lesson calls it before placement. Otherwise it runs once after rivals. Each checked phase entered toastFade once and placeSteerHint once if enabled on entry, including empty, zero-size, no rival, paused, resumed, invalid, blocked and expired cases.
- The paused lesson retained a transform where the hint would go. game/hud.js 365 skipped it. For expiry, invalidation or pause with an arriving rival, the hint chose x=4 in that frame.
- In separate staged geometry checks with a current lesson, a rival and an on-board banner, the hint pushed the banner from y=12 to y=314. The cached banner box updated in that frame and the four visible boxes were mutually clear, including when the hint was there first. The lesson and rivals share the hint reservation at chatter/talk.js 395–414 and the final rival visibility check at 436–445. A deliberately oversized lesson was hidden and the rival stayed clear of the hint.

**Test compatibility.** The initial steering reproduction uses fixed end lines that now truncate the HUD and include unrelated controller statements. Keep it as earlier evidence only. The earlier voice recorder extracts the phase and notice region using text markers that include the new handler. It replaces steering with a supplied box and cannot catch this regression. A stand-in that merely records layout calls without invoking the fifth argument no longer models the controller. This recheck reads the actual statements without depending on the handler's name, as long as it stays inside the notice region.

**Limits.** The checks stage eligibility and dimensions and exercise geometry only. They do not establish how often this happens or how the text looks. A zero-size pass still invokes the existing HUD logic that hides the hint. Restoration after resize, the wider round lifecycle and later revisions remain unverified. No renderer, browser, suite or gate ran. All holds remain.
