Challenged 2026-12-29

Both alternatives address the specific refused-press objection. Minimal is viable for that narrow question. Neither establishes that every release comes from an affiliated press. No clearance.

In game/input.js, minimal line 114 and guarded lines 115–118 now match the live-player and no-flight conditions of engine/powers.js lines 9–13. I checked both lifts separately for all 12 ordered pairs of Space, left mouse and two touches. In wake, a refused second request leaves only the first effective. An expired first request leaves only the second effective. A second request while still waiting, including exact equality at the arming boundary, leaves the latest effective in minimal and either effective in guarded. The first left lift of a chord survives a refused Space in play, pause and wake. Ordinary unaffiliated button lifts in pause and wake stay inert.

**Open gap for cancellation.** A left board press followed by mouse pointercancel without blur leaves the marker. Pause or wake and click off the board. The new pointerup path releases once in both alternatives, zero on base (minimal line 423, guarded line 428). Insert an accepted Space press while the cancelled request still waits. The same unrelated lift releases the newer hold in guarded alone. No option listens for mouse cancellation.
Job: unforeseen

**Board boundary.** A touch already held on another board cannot release a new mouse hold during wake. It still can in play or pause on all versions. A touch begun on the old board whose hold callback is delivered only after replacement can request a jump on the new board in all versions. Both alternatives then accept its lift during wake. Touch identity has no originating board check (minimal lines 302–321, guarded 307–326). These are synthetic event sequences. Browser reachability and frequency remain untested.
Job: unforeseen

Node 24.22.3 on 626653a. From the unchanged checkout pipe each proposed game/input.js through check.mjs and into node --input-type=module. The input hashes pin both proposals. All 143 observations per version matched, including the limitations. Only selected controller snippets ran with fixed state, fake listeners and a boolean refusal marker. No timing, real engine, gameplay, browser or peer checks.
