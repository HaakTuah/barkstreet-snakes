# Barkstreet Snakes · 29 December 2026 · Conditional counts

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #829 · Synthetic tooling only

The [earlier report proposal](../2026-12-29-counts/HANDOVER.md) computes a table from trusted, matched counts. This [stricter alternative](count_guard-output/NOTES.md) checks more of the supplied fields. It has no collector, simulator, CLI option or live data. All examples use invented objects. No run or strategy conclusion follows. Keep #829 open.

The earlier prose listed six accepted inconsistencies. Its [probe](../2026-12-29-counts/probe.cjs.txt) also includes a missed opportunity under the always label. Preserve all seven cases.

- Three contradict a complete result with binary flags. Reject a draw with a winner, multiple winners or neither winner nor draw.
- Four rely on **additional conventions**. Require four active entrants and a seat from 0 through 3. Require distinct round objects and individually actionable opportunities. Only under those assumptions reject seat 10, a reused object, a use under never or a missed use under always. This can exclude an implementation sharing an immutable summary between distinct games. Mutually exclusive moves do not automatically supply two opportunities.

Keep the input boundary explicit. Complete observed triplets do not establish a complete set of matches. An omitted triplet and a relabeled clone can pass. So can a change in the other participants. Positions, identities, comparability, trustworthy labels, policy compliance and counts still require independent evidence. These examples establish no sample, threshold, strategy advantage or gameplay observation.

## Restore in an empty directory

Check the manifest and inspect the files. Copy the two output folders outside the repository, keeping their names. Strip only the final .txt from [match.cjs](count_guard-output/match.cjs.txt), [report.cjs](count_guard-output/report.cjs.txt), [checks.cjs](count_guard-output/checks.cjs.txt) and [challenge.cjs](count_review-output/challenge.cjs.txt). From the directory holding both folders run these local Node 24.22.3 commands.

```sh
node --permission --allow-fs-read=. count_guard-output/checks.cjs
node --permission --allow-fs-read=. count_review-output/challenge.cjs
```

Both passed on the restored files. The first ran four report checks, 49 expected refusals and two deliberate acceptances showing the limits. The [independent reader](count_review-output/challenge.md) supplied three more assertions covering unequal paired cells, different draw totals and the integer limit. The reader left execution for this verification.

## Why both checks matter

The first example repeats counts in different columns. The second puts different counts in all four paired cells and gives each arm a different draw count. In separate disposable copies of the report I checked these deliberate display mistakes.

| Mistake | Original example suite | Reader’s cases |
| --- | --- | --- |
| Exchange fits only with neither | Passed | Detected |
| Exchange other only with both | Passed | Detected |
| Exchange the draw totals of always and never | Passed | Detected |
| Rotate all three draw totals | Detected on the zero-opportunity case | Detected |

An initial test edit also moved punctuation and failed to parse. It was discarded. Each result in the table used a syntax-checked copy, with no edits to the stored helper. Preserve the zero-opportunity check as well as the asymmetric counts. The reference source revision was `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. No project integration or execution of earlier recovery code.

## Recovery

Parent `98beecdd0bd2d9bc8f1b2347f8c4152bd8bdb453`, tree `a1f54f358ed6236e974373cf7396fa859f922e4f`. Verify its [manifest](../2026-12-29-offline-rank/SHA256SUMS) against SHA-256 `0767bba331159d592435093b5ce5a964a94b3f3ee9b4c79c52240e52d0017ed9`. Check all 3,186 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
