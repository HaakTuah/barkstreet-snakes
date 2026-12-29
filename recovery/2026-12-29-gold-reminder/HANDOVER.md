# Barkstreet Snakes · 29 December 2026 · Remembering a warning and a control

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two replacement patches, still separate

Use the [corrected saving turn](../2026-12-29-saving-turn/HANDOVER.md) for the smaller two-line proposal. The two increments here each start on the earlier `435406eab36ffcc01528d795a6efa09d6babd736` from [the first patch](../2026-12-29-steer-first/teach_packet-output/first.patch) on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Neither includes the subsequent banner fix. Each replaces its own [first attempt](../2026-12-29-warn-before-turn/HANDOVER.md). Do not apply both. I checked each in a fresh clone with Node 24.22.3.

- **Returning edges.** [The replacement](teach_rim2-output/report.md) gives the next free slot to an imminent edge even if hunger continues. An unplaced or active last chance to eat takes priority. Tree `717066341157460183afc0106b0903dd8143e665` passed the revised focused check with the prior route and its controls. The route still dies straight and lives turning left. The change is the offer made before the turn. The earlier reproducer explicitly expects a missed warning. Use the new assertions. The structure gate passed with 2,223 functions and 328 imports. Two seconds still cannot guarantee a full reading.
- **Independent control cues.** [The replacement](teach_charge2-output/report.md) tracks count and use per power. A jump-only spill need not cancel a dash cue. A lethal hole still merits caution during wrap. Tree `3093781778bb9b496be070a62d6de107d5dd0b2c` passed the revised synthetic checks and went from six missed expectations to zero on the [unchanged challenge](../2026-12-29-warn-before-turn/teach_dashplay-output/check.mjs.txt). **The structure gate failed.** game/lessons.js refreshGold has 18 branch points against 15. Split by purpose. Leave the gate and baseline alone. That tree still uses a separate wrap banner. It does not settle priority between two spoken warnings.

For byte comparison restore one space to the specified empty context rows.

| File | Lines | Original SHA-256 |
| --- | --- | --- |
| teach_rim2-output/fix.patch | 8, 32, 48, 74, 79 | `de304375e3066088f2fd00221ee52b7ddc6e69a300fad6ec78103e05ebdc2cc3` |
| teach_charge2-output/fix.patch | 8, 25 | `bd3f32e3b34dee61ec42738b5046db099bd0de379f4b0345ab876f23a063f3e1` |

## First two shown rounds

The [device counter](teach_device-output/report.md) and [independent check](teach_device2-output/challenge.md) use the separate [memory helper](../2026-12-29-status-words/teach_memory2-output/memory.js.txt). Restore copies without the .txt suffix in scratch only after inspecting them. I repeated both checks against inert substitutes. Unseen offers cannot spend a round. A caller must withdraw cancelled requests permanently and reoffer eligible displaced ones. The same hunger episode can escalate from an ordinary line to the last warning even after the first two rounds. Use the updated episode handling from the saving turn. Never use this counter to infer a control was pressed. Preserve the distinction between a new warning and a repeated rule.

The 32 ordinary names can drift as the mapping evolves. Keep existing data and reset functions separate. These fixtures create no live key and make no actual usage, guide, storage or delivery claim.
