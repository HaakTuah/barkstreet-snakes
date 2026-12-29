# Revised ledge clearance integration

**Use only a revised route below.** The first correction and both earlier integrations remain blocked. An exact 42.0625 CSS px opening exposed a case where the old correction rejected both boundaries and let the padded box intrude 6.078125 px into a label. All earlier artifacts remain unchanged.

From `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, both revised routes give byte-identical `render/bird-perch.js` with Git blob `db8e8a63bcd8d64a0516a7e63b4c2e4d3828967c`. I prefer the first route so the behavior correction can stand independently.

| First patch | Intermediate blob prefix | Follow-up in this folder |
| --- | --- | --- |
| `perch_bound2-output/fix.patch` | `c20152a6` | `after-fix.patch` |
| `perch_space-output/fix.patch` | `b4bf863d` | `after-clean.patch` |

## Why it works

Converting both ends of an exact opening independently can invert the candidate limits by a rounding step. The revised comparison keeps the original edge arithmetic and allows `4 * Number.EPSILON * SIZE` per obstacle edge, about 3.39 × 10⁻¹³ CSS px on the 382 px board. This also affects foliage and rim checks. A real intrusion within the rounding allowance can count as contact. No candidate, padding, screen tolerance or tie threshold changed. The allowance adds no arrays or closures.

The cleanup avoids ledge preparation elsewhere, reuses each facing's span across candidates and shares the combined obstacle list with rim checks. It makes the word-free fallback explicit through a mutable obstacle reference. The candidate lists and callbacks remain. These observations follow from the source alone.

## Evidence

Node 24.22.3 ran the four supplied checks unchanged on the revised fix alone and on each combined result. They isolate geometry with invented inputs. Both pinned source and cleanup alone failed the new probe at the caption before the correction.

| Probe | Revised fix | Fix then cleanup | Cleanup then fix |
| --- | ---: | ---: | ---: |
| Revised boundaries | 28/28 | 28/28 | 28/28 |
| Placement controls and key order | 26/26 | 26/26 | 26/26 |
| Earlier boundaries | 19/19 | 19/19 | 19/19 |
| Rim contacts | 8/8 | 8/8 | 8/8 |

The exact opening preserved the near origin at 253.62890625 CSS px with or without a distant alternative. The third opening now permits the nearer origin at 317.4296875. Narrowing any of the three gaps by 10⁻¹² CSS px disqualified that gap. The rim probe accepted contact in both directions and rejected an intrusion of 10⁻⁸ CSS px in each. Both patch sequences passed applicability, whitespace, syntax and direct byte comparison, then reversed to the pinned file. No discrepancies between routes.

**Limits.** The cases establish geometry only. No actual layout, ink, renderer, browser, gameplay, timings, suites or gates checked. No commits. All holds remain.

**Readings taken.** The same pinned AGENTS, imports, other-builder, security, privacy, bug, cleaning, test and shape guidance, design 38 and perch source as the original integration. Also the independent label challenge, revised report and patch, original cleanup and the four named probes. No helper agents.
