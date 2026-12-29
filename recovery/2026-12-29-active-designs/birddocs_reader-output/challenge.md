# Independent review of the five design records for #851

Challenged 2026-12-29 against main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Rechecked the revisions to 37, 38 and `coverage.md` on the same day. All three findings are resolved. Line numbers refer to the proposals reviewed.

`git ls-tree -r --name-only 626653aed2edf3842c4e19ae5f5fdf1189582b7c -- docs/design docs/handoff | grep -E '^docs/(design/3[6789]-[^/]+|handoff/woodpecker-acts-draft)\.md$' | wc -l`

Both counts: 5 tracked records and 5 assessments.

- `docs/design/36-updating.md` 3–4 — Clear. Startup intent, reason and entry date survive. Reload restrictions and the news label are unchanged.
- `docs/design/37-one-stamina.md` 4–5 — **Blocker resolved.** Equal use is now explicitly optional, the preferred 33–66% share applies to uses, and the later usefulness measure remains distinct. The clarification at 54–55 is also resolved. The 3× baseline is a suggested starting point for testing. The shared resource, pacing condition, food recharge and references survive.
- `docs/design/38-the-woodpecker.md` 12–13, 51–53, 133–152 — **Clarification resolved.** Lines 135–136 require players to be able to distinguish falling pieces from standing ones before the strike, without adding a speed test. The folded question retains jump reach, edge contact and the later exceptions. Pacing, detachment, the preferred cut size limit and reasons for allowing islands survive.
- `docs/design/39-the-rivals.md` 489–494 — Clear. The reason for visit-only picks, reload exception and reset survive. The first-person examples describe AI reasoning. All 18 blurbs and the interface labels remain intact.
- `docs/handoff/woodpecker-acts-draft.md` 3, 44–61 — Clear. The draft distinguishes observations, possible duration if tension builds, a proposed comparison and a visual choice conditional on retaining the knock. Its lessons and examples remain intact.

The scope, counts and revision descriptions in `coverage.md` reconcile. Its last line describes the earlier review. This follow-up also verified the revised proposals for 37 and 38. Of 147 quoted spans, 15 conveyed owner feedback and one framed the island question. The other 131 match in order. No residual owner quotation or privacy concern identified in scope. Dates, entry identifiers, numbered references, headings and code spans survive.

Read the project guidance, imports, review and cleaning rules, #851 and its comment. Compared the five Git blobs and proposals with local text tools, filtering quotations and inspecting their meaning in context. This checks fidelity to the supplied records only. No external references, gameplay or test results were independently verified. All holds remain.
