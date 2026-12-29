# Barkstreet Snakes · 29 December 2026 · When to hold an early crawl

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keep a crawl separate from a jump

The [air-bump checks](../2026-12-29-air-bump/HANDOVER.md) showed why simply refusing to predict a crossing can hide a real takeoff. These alternatives apply a hold only after a moving head has taken part in the ordinary meeting checks. A hold must never free the other head. The local live list does contain the snakes themselves. The preview uses the inputs known at that point. It has no access to a future press.

**Prefer the [second version](lead_takeoff2-output/report.md) for further review.** On the unpowered approach at (9,9) to the pit at (10,9), it holds when the flier cannot support the rider. A known jump still advances. A second player landing from bark can still support a crossing. The three-player bump crossing stays possible. The extra distinction for a sole plain flier over bark applies with just two living snakes.

A dash cannot lay new support in the pit before the crossing is decided. It stops at the hole or sooner and only earlier cells enter the body in time. The [first version](lead_takeoff-output/report.md) mistakenly allowed for such support from a distant grounded third player. It also held a rider who turned automatically as stun ended. The [independent challenge](lead_verify-output/challenge.md) prompted both corrections. The revision leaves the wake tick alone. The old prediction still points east when the automatic turn goes south to (9,10).

A request arriving after prediction can still turn a hold into a takeoff. Two no-bump crawls with a third snake and a flash-only crash can still show an advance. The arithmetic verifies raw offsets. It does not show a frame, input freshness on another screen, final pose or actual recognition. Do not combine these alternatives with one another or with earlier lead patches. No rule change, suite, browser or delivery.

## Checks

Use disposable siblings of clean pinned main with Node 24.22.3. Remove the added .txt suffix on script copies, use base on main and candidate with just the respective patch. Run the independent checker on main with the first patch accessible. I repeated 20 replays and 18 isolated decisions per side for the first proposal, eight independent human boards, then 28 and 20 per side for the revision including the new cases.

- [First patch](lead_takeoff-output/fix.patch), tree `9e42c0c26b866a2aa256ff82f19e2d1e7b9fe835`.
- [Replacement patch](lead_takeoff2-output/fix.patch), tree `e9278ff72aef4bbafe6c8abb3e72d8059175ee86`.

Both passed syntax, whitespace, reverse and existing structure checks in isolation. Each read 2,189 functions, 328 imports and 3,079 listed with the existing notes. The independent review was of the first proposal. The author of the revision reused its cases.
