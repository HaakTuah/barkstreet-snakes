# Hearing the refill before a jump

Entry 4, step 3. All holds remain. Only game/lessons.js changed in this increment. Apply fix.patch on b880da4cde4a83fb0030e54f1db81fe1e2a1b4f8 or whole.patch alone on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Verified both index applications produce 394811fa3ca73119d6bd0d93a780eb673b41fa56. The earlier output is intact.

## Cause and decision

The delayed goldcap duration claimed the voice in pickupVoice before pickupCount could give the refill priority. On the parent, the independent check in --fixed mode failed with the 12-second line and no refill receipt. The mushroom, aim and burn were already working.

Move the ordinary wrap duration into pickupCount behind the same check as the older charge count. When news already has the banner, the refill gets the voice. The apple records its live hold through speak's existing onHold hook. An unseen reading can still fit on a later move, and a visible one has time to finish. Returning edges, dash risk and new powers keep priority. currentWrap refreshes the seconds for an unheard duration, retiring an outdated request before it can log. No new globals, keys or engine changes.

## Actions and evidence

The independent launch board and the new check use actual input and Chatter with inert recipients. The first blockage is natural in the fixed geometry. The goldcap at (8,0) waits. An ordinary mushroom, three segments left and a burn follow. Down on 10 and Right on 11 hit the other head and take the apple at (17,1). With shared news up the refill speaks in time for a tap or Space. The jump survives a singe on 12 and lands at (19,1). Repeating Right or crawling dies. A plain meal leaves the jump unaffordable. Earlier fire kills on launch.

With the refill specifically blocked until takeoff or landing, it records only on first placement. A stale wrap callback cannot spend the duration. The ordinary burn still gets its turn after growth. The wrap duration later speaks the remaining whole seconds rounded up. At 2,001 simulated ms left a delayed duration yields. At 2,000 and at 1 the returning edges speak first. On expiry the still-valid refill returns. A blocked refill past shield expiry never counts. Both orders of an apple and a fresh goldcap on one dash retain the new power's turn. Synthetic delivery instants isolate the exact wrap boundaries.

## Verification

Node 24.22.3 passed all 15 invocations, syntax, whitespace and index application.

    node ../teach_both2-output/check.mjs
    node ../teach_bothread-output/check.mjs --fixed
    node ../teach_bothread-output/shot.mjs
    node ../teach_bothread-output/bank.mjs --fixed
    node ../teach_bothread-output/bank.mjs --fixed --reachable
    node ../teach_both-output/check.mjs
    node ../teach_heatjoin-output/check.mjs
    node ../teach_shotjoin2-output/check.mjs
    node ../teach_shottrial-output/check.mjs --fixed
    node ../teach_gains-output/check.mjs
    node ../teach_gains2-output/check.mjs
    node ../teach_gainsread-output/check.mjs --fixed
    node ../teach_goldjoin2-output/cue.mjs
    node ../teach_rations2-output/check.mjs
    node ../teach_foodread-output/check.mjs --fixed

Read the independent challenge and checks, the changed lesson helpers, actual placement and hold paths, step and tuning passages, alongside the previous instructions, privacy, security, teaching, test, shape and copy readings. Adapted the independent fixture. Prior conflicting expectations in the earlier report remain unchanged. No helper agent, live game, browser, renderer, audio, real storage, AI decisions, game network, studies, timing measures, suites, gates, commit or publication. Actual device fit, comprehension and guest delivery remain unverified.
