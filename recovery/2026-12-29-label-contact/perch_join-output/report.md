# Perch clearance integration

Both routes produce the same bytes in `render/bird-perch.js` from revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The final Git blob is `da2d057cc20185d5c80c5ca78a23418e18571961`. Choose one route. Both original proposals remain intact.

| First patch | Intermediate blob prefix | Second patch |
| --- | --- | --- |
| `perch_space-output/fix.patch` | `b4bf863d` | `after-clean.patch` |
| `perch_bound-output/fix.patch` | `89095427` | `after-fix.patch` |

I prefer the boundary fix first because it corrects placement independently. The cleanup can follow separately. If the cleanup goes first, its follow-up changes just one comparison line and adds two lines explaining it.

## Cause and scope

Subtracting a box offset to position the bird and adding it back can round a touching edge into a label. Comparing the origin directly with the same two limits used to choose the position avoids rejecting that candidate. This preserves strict rejection of small overlaps without adding tolerance. The screen checks keep their separate tolerance. Search and rim snapping share this check for words and hanging foliage, so either can change near contact. The separate aiming function serves a different purpose.

The cleanup skips ledge preparation on other sides. On the ledge it reuses the facing span and combined obstacles, avoiding a pair per tested candidate and a second combined list on success. Candidate lists and callbacks remain. The fallback now explicitly switches the obstacles back to foliage before testing rims. This trades a mutable list reference for clearer control over when labels may be ignored. The comparison adds no allocations. These are source observations only.

## Geometry evidence

Node 24.22.3 ran the two supplied probes unchanged and the adjacent `check.mjs`. Each loads selected constants and `perchFor` only, using hand-built geometry. Passed cases are shown below.

| Version | Original pose and key order | Label boundaries | Contact and rim |
| --- | ---: | ---: | ---: |
| Pinned source | 26/26 | 12/19 | 2/8 |
| Cleanup alone | 26/26 | 12/19 | 2/8 |
| Fix alone | 26/26 | 19/19 | 8/8 |
| Cleanup then fix | 26/26 | 19/19 | 8/8 |
| Fix then cleanup | 26/26 | 19/19 | 8/8 |

All seven label failures matched between the original and cleanup. A check of screen bounds alone would miss choosing a farther gap or falling back over words. Each focused case keeps a second legal origin available so fallback cannot hide a rim rejection. On both sides the original and cleanup missed the nearest perch with no rim, rejected exact rim contact and chose the farther perch when a rim intruded by 1e-8 CSS px. Both accepted a rim clear by the same amount. A preliminary single-label version allowed fallback to ignore the word, masking the exact-contact error. The second label isolates the rim check.

Run the space probe with the original and candidate filenames, and each other probe with the candidate alone. Both patch sequences passed applicability, whitespace and syntax checks, matched the same saved file by byte comparison and reversed cleanly to the pinned source. The 26-case probe also compared each result with the fix alone. No discrepancies between routes.

**Limits.** No live layout, rendering or gameplay verified. No suites, gates, timing, commits or publication. All holds remain.

**Readings taken.** The brief, AGENTS and its six imports, other-builders, SECURITY, bugs, cleaning, applicable tools, code-shape, tests, test-writing and test-strength guidance. The design index and design 38 on size, words and phone growth informed the reading of bird-perch. The only other inputs were the two supplied reports, patches and probes. No helper agents.
