# Barkstreet Snakes · 29 December 2026 · Local record checks

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Before #843 cleanup

[One control](records_edges-output/README.md) found that the local name setter and getter disagree at the 16-character boundary. With 15 single-unit characters followed by an emoji, a whole name enters storage. The getter and next local row keep only half the final pair. With the emoji first, a different example loses the last accepted character. The shorter control passes.

The [independent reading](records_reader-output/README.md) found two local writers. Both fields declare a limit of 16 UTF-16 units. Neither ordinary typed input nor browser exposure has been demonstrated. These are synthetic calls with fresh in-memory values. No real records, rooms, imports or saved data involved.

Three possible changes to the read expression were compared in memory. The naive cleaner loses the legacy default. Using the existing row helper after a string guard preserves the default and whole characters, while changing the treatment of padded strings. A code-point slice retains the existing padding behavior but duplicates the limit. Keep this decision separate from behavior-preserving cleanup. No change to the product or storage is included.

The empty-start check in the existing tests supplies no truncated record. The separate control started with truncated synthetic data, confirmed zero totals, recorded one result and recovered the correct totals in a fresh context. Keep both checks. No recovery defect established by this example.

## Reproduce

Use a clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and Node 24.22.3. Copy the two evidence folders beside the checkout. In the copies remove the final .txt from [proof](records_edges-output/proof.mjs.txt) and [comparison](records_reader-output/compare.mjs.txt). Read before use. Both check the source digest. From the checkout, use Bash.

```sh
set -eo pipefail
status=0
node ../records_edges-output/proof.mjs > ../records_edges-output/observed.txt || status=$?
test "$status" = 1
cmp ../records_edges-output/observed.txt ../records_edges-output/result.txt
node ../records_reader-output/compare.mjs | sha256sum
```

The first **exits 1**, with ten passes and four failures. Its 619 bytes matched the [recorded output](records_edges-output/result.txt). The second exits zero on 44 comparisons of predicted behavior in eleven cases, including the failing current behavior. The 1,776 output bytes had SHA-256 `0b4edd6fd44766c24ac075221d2d764018e097f0500d37185cff281814165642`. Neither is a replacement for the project checks.

## Recovery

Parent `e2f2489a61ac7093d6f20b037233404550120577`, tree `d4e32f171d45a2a1c38cdf79646c6731fc76aa9b`. Verify its [manifest](../2026-12-29-sprites/SHA256SUMS) against SHA-256 `9d60ada02680b5c5df9e77138e8d5328d7dff3be3622bc3acc2e0d8ccc42651c`. Check all 2,994 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
