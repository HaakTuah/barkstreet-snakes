# Tail-drop hint, independent challenge

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Reviewed the pocket_exit proposal in isolation. All holds remain.

**Verdict** — The extra rejection fits the size criterion in design 40, Dropping your tail, on a complete static board with freely chosen turns. A full body length of distinct legal steps beyond the starting head supplies at least the flood’s threshold. In this model the body can leave the initial coil. The result guarantees neither a next move nor survival, and a failed probe leaves some escapable coils flagged. Do not infer a general trap detector.

**Blocking for a claim that unknown growth is handled.** Proposed game/banners.js lines 132 and 137 treat absent growth as zero and absent food as an empty board. At length 12 the crossing at (5,3) opens on move six. With one pending segment, or an apple eaten at (4,1) on move three, the real crossing is still occupied on move six. Both complete inputs keep the lesson. Omit just the corresponding field from a copy and the proposal incorrectly suppresses it. Engine/core.js lines 193–198 explicitly mention a guest lacking growth. Whether such a view reaches this lesson is unverified, and no missing food in actual play was established. Require known zero growth and known food before the extra veto if those inputs can be partial. Leave the initial flood unchanged.

Job: unforeseen

**Nonblocking for geometry.** Proposed lines 138–146 assume control from the first move. On the same coil, a queued down turn after the initial right is consumed before a subsequently queued up turn. The hint is suppressed but the engine crashes at (3,4). Engine/step.js lines 51–87 and 161–172 also distinguish stun, flight and armed powers. Game/lessons.js line 148 excludes flight but readiness alone promises no uncommitted move. For a literal playable-route claim restrict the new check to freely steerable states. Do not duplicate engine control logic here.

Job: unforeseen

## Evidence

Node 24.22.3, four fixed single-human rules fixtures. Starting one tick before the coil, the same right turn reaches tick 1 with a plain flash ready. The subsequent north, north, east, south, south and seven east moves reach (11,3) without events or length loss. Three holes around that endpoint leave only the neck behind. Continuing straight causes a crash or death. This deliberately tests the selected path, without ruling out earlier alternative turns. Both timing controls above crashed into self at (5,3). The fourth case established input order.

The fixture and engine use an array of food objects keyed here by coordinates, and fires as a Map. Inert controls kept the hint for a blocked detour, a live body overlapping the crossing, repeated own coordinates, late release and a sealed seven-cell coil with no first step. A dead body did not obstruct. Removing the last cell of the sealed coil frees the forward cell in time. A hole beyond the cut prevented the hint. The veto is downstream of the original flood, so it cannot repair earlier growth or overlap decisions. The two turn orders already miss some detours. A shorter test that allows waiting, revisiting or stopping at the first crossing loses the size or movement evidence. Keep the bounded witness if this narrow correction is wanted.

Run from the unchanged checkout with both outputs alongside it.

```sh
sed -n '91,120p;120q' game/banners.js | node ../pocket_guard-output/check.mjs
```

Read AGENTS and imports, other-builder and reviewer instructions, both review guides, security and privacy, bug, cleaning, tests, test writing and shape guides, the design index and tail-drop passage, assigned lesson and predicate lines, engine step, powers, core and tuning passages, rules fixture, loader, seed helper and supplied path and exit materials. The check verifies the hunk against the excerpt before running it in memory. No game files changed. No suite, gate, online flow or actual toast delivery checked.
