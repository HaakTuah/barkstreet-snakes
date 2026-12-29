# Barkstreet Snakes · 29 December 2026 · Can the next turn still help

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Three reasons to keep testing before combining

I reconstructed the corrected refill and swipe parents entirely from local Git and checked their staged trees. The six-file refill reconstruction passed its three checks and the five-file swipe reconstruction passed its two checks. One of those artifacts is common to both. The following trials start separately from [the first hunger proposal](../2026-12-29-saving-turn/teach_bite-output/first.patch) on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Stage with git apply --index and compare git write-tree. Use Node 24.22.3 on the indicated tree and a detached copy of each stored check.mjs.txt named check.mjs. The checks cover fixed moves, words and synthetic placement. No real device, observed play, timing measurement or change to main.

### An expired pickup can still come back

On [the revised swipe proposal](../2026-12-29-turn-and-refill/teach_presscue2-output/fix.patch) at `b7b5c84ce55ba70d466de153febf4c19b44b8bd7`, the [independent challenge](teach_cuetrial2-output/challenge.md) used the actual banner availability predicate. The arrow correctly disappeared on the reversal. A turn recovered its unseen cue on a clear route. However, an unchanged opportunity got a fresh queue date when the first entry expired. I repeated both the 7,975 ms and 12,933 ms reissues. The first request obeys the 6,000 ms boundary. The replacement breaches it. On another board the first fallback names the swipe and warns about holes when that precise swipe is fatal. Start six cells away and turn up before layout, then take three steps. The same sequence starting seven cells away survived.

The earlier hint, food, steering and voice checks passed. Also passed chatter 7,090, rules 690, simulated host and guest 101,837 checks over 5,360 ticks, records 49 and service worker 79. No hosted work. Keep the reissue and first-display safety questions open despite the suite results.

### Aim while a turn can still change the shot

From [two rounds](../2026-12-29-two-rounds/teach_firsttwo-output/fix.patch) at `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab` add [the aiming trial](teach_spit-output/fix.patch) to reach `ffe438b3aaa0b960d39bbd7831cdf33e933c272f`. [Report](teach_spit-output/report.md). On the first board, Up at tick 8 hits (15,9). Up at 9 misses, with a wet landing at (21,12). A fully blocked shot costs no round. The two ordinary hunger checks passed. The new test failed on the parent and passed here. Structure failed at game/lessons.js mushroom, 21 branch points against 15.

[A different first placement](teach_aimtrial-output/challenge.md) exposes a counterexample. At (13,1) with only Up queued, Down replaces it and the shot cuts the other player from seven to three. With Up then Right already queued, Down cannot change that first turn. The same line is spent anyway. A hit on the step of a jump can also lose its lesson after landing with five turns left. A reply from (22,11) can still bring the other player from eight to three. The wrap countdown could also delay a fresh urgent hunger line. The opposite side of a wrapped shot was missing from the reservation, without a demonstrated visual overlap. A shot can run out of turns well before the proposed 4.2-second reading hold.

### Spend a bar or bank the next meal

From two rounds add [the corrected refill](../2026-12-29-turn-and-refill/teach_rations2-output/fix.patch) to reach `8428689faf7be7219d68360d195ca3d4e85b827f`. Add [the combined stamina trial](teach_rests-output/fix.patch) to reach `d89819f1348cce667584b108a3e17bb4e5dcaad7`. It already includes the revised refusal logic. [Report](teach_rests-output/report.md). The player hears that dash and jump share stamina, and can learn about saving extra food energy. On a free banner, a golden leaf at x21 or x22 now warns before the retry. Straight blows up. Turning up first leaves one charge. The same follow-up jump after an ordinary meal hits a hole and after gold reaches x13. The new test failed on its parent. Here it and the refill checks including the independent --fixed mode passed. The gate found 16 branch points in stamina against 15.

The [independent trial](teach_resttrial-output/challenge.md) then found three issues with ordinary apples. Dash across x9 or x10 from (8,11). Neither power is available. The older banner is gone, the new voice never comes, and a jump request dies where an Up turn survives. Entering (23,0) on the first eligible dash tick with a banked meal and a blocked voice still prompts a dash into a body. Jump down to (23,2) to live. Two adjacent ordinary meals can also erase both counted readings after a step apiece. I repeated the comparison with the preceding refill tree's game/lessons.js supplied on stdin to the challenge with --prior. Keep the protective controls and these defects together.

Earlier tests still fail. The refusal check at 213 expects silence on a newly tiring jump. The older combined rations check at 113 expects a stamina banner. The two-round observer at 96 expects no voice after the golden pickup. The earlier script conditions do not cover these new lessons. Keep the changed channel and count evidence separate from any claim that the original tests all pass.

### Original patches

To restore byte-for-byte, put one ASCII space back on these otherwise empty context lines, one-based. Original SHA-256 values follow.

- teach_spit 8, 44, 96 — `7b2b1ce03c6fe90f5d167623be42507ce6d75f2a3c1928b0f797cf734c15c203`
- teach_rests 20, 25, 48, 66, 90, 106, 111, 194, 199 — `2c02cb8c9bb950778d31734aefb3b1c0e4ffb82a33d6099193f2756b73a2cc45`
