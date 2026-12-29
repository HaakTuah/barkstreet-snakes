# Bridge entry with overlapping bodies

**Detached second hypothesis. Adoption remains blocked on the entry rule.** The saved patch applies directly to `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It supersedes the earlier experiment only for testing. Do not stack the two patches.

**Rule under test.** A tip scheduled to leave a pit cannot admit a new head that tick or count as a wall there. Other bodies at the same cell still count. A shield that ultimately keeps the tip supports a head already there. This deliberately distinguishes entering from staying. No rule decision follows from the tests.

## Why a different approach

A cell mark has room for one snake. A flash can clear it while another body still occupies that pit. A crashing snake can also overwrite it with a departing tip. Changing only the write on a crash lost the independent bridge in the reviewer's CBA cases, including one death. Ignoring a missing mark only for support could still blame the wrong body.

The revised `bridgeAt` returns both support and impact owner. Bark uses the existing cell mark. Pits use the bodies after powers, omitting scheduled departures, removed snakes and lifted cells while retaining bodies down from a bump. The collision loop still marks tails for propagation. It does not use that mark as proof of occupancy over a pit. The marked owner retains credit if still present. Otherwise the fallback follows the initial body marking order. That fallback leaves ambiguity when several actual blockers coincide.

## One-step checks

With Node 24.22.3 run these separately in a disposable checkout at the pin. Repeat after applying `git apply ../bridge_policy2-output/fix.patch`. All four checks exited 1 before engine edits and 0 with the saved patch applied.

| Command | What changed |
| --- | --- |
| `node ../bridge_guard-output/check.mjs` | Both riders bounce at a dying tip. Both fall at the dying neck. |
| `node ../bridge_order-output/check.mjs` | Rotated dying tip agrees. Both surviving-tip impacts now blame the rim. |
| `node ../bridge_overlap-output/check.mjs` | Base mismatches were earlier rider ACB, other rider BAC, solo shield BA and follow BAC. All now agree with the supplied expectations. Growing and stunned independent tips continue to support both BCA and CBA, including the length-three rider. |
| `node ../bridge_policy-output/check.mjs` | All 17 pairs pass, including the six prior differences in death, position or attribution. |

The overlap fixture supplies the missing third-body protection. No checker or project test was altered. The patch was applied and reversed, with both engine files verified back at base.

## Decisions and limits

- A walker hits the rim with wall attribution and no opposing killer. In the supplied one-step landing cases a jumper dies over its prior cell with a hole death. The bridge-first minimum-length example previously died over the target. The surviving-bridge example previously credited the bridge with a boxed death. The separate landing challenge documents a reachable credit dispute even with a shield. Its five-step fixture and the four-step jump approach were read only here.
- Alternatives include allowing entry on a collapsing tip followed by a fall, crediting the body on refused entry, or requiring support to survive through the move, including at the neck. Shield retention could govern new entry as well as continued support. That last choice depends on room after stun, which itself consults bridges. Walking and jumping could also have separate entry rules. Design 40 gives a departure deadline and ties support to a remaining body. It does not resolve these simultaneous cases.
- This is no proof of general seat independence. The same crash-loss estimate still applies to cells ahead of the tip. Multiple real blockers, cuts, lifted bodies, boxed deaths and shield fallback need review. Rechecking pit occupants also adds work and the changed result type affects callers. Only the named caller and focused checks were examined. No claim about frequency or generated histories.
- No new shared name. The three executable lines in the collision caller replace three lines and remove a conjunction. The listed baseline for `step` is 368 lines, depth 6 and 192 branches. No gate, type check or suite ran, so structural acceptance is unverified. No edits to baselines or holds.

Read the earlier project and security guidance, tests, bug, structure and cleaning guidance, current bridge passage, supplied cases, order, policy, overlap, landing and reach material, relevant engine and fixture passages and the named shape baseline entries. Only tiny hand-built one-step human fixtures ran under the normal offline loader.
