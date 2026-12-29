# Teaching step 3 · Warning queue and growth

**10/10 for this focused regression check.** Both trees passed the two restored probes on Node 24.22.3. No blocker found in these scenarios. All holds remain.

| Ordinary banner reaches the front | Result on both trees |
| --- | --- |
| After growth to four | Queued and shown once |
| At three while the urgent line has no room | Queued, skipped, queued again after growth and shown once |

Each trial requested one hunger alarm. The second probe passed its 15 cases, including skips before and after a meal, pending and interrupted banners, urgent priority, obsolete callbacks, repeated growth, a new warning, queue limits and expiry, a pickup and watching. A full queue or expired lesson can still leave a warning unseen.

## Cause and proof

Applied the supplied first patch to main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, then the small turn patch. The normal Git index produced trees `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed` and `bc1ed657c3b8d2095fcfcd025ef836596b288954`. Both original scripts passed on the first and failed in setup on the second with an unexpected end of input. The lesson object ended on line 257 instead of 221. The clearance constant and free function moved down by one line.

Both copies load Lessons from its declaration through its top-level closing line. The first also locates the clearance declaration and free function by name. Each extracted block was byte-equal to its complete source range on each tree. Unchanged source ranges still assume the layout shared by these revisions. Replacing only one.mjs lines 12 and 14–15 and skip.mjs line 13 with the original loading expressions in memory restored byte-identical originals. Fixtures, actions and assertions are unchanged.

| SHA-256 | Original and reversed copy | Restored probe |
| --- | --- | --- |
| one.mjs | ab5e2922c3f1cf440d950e16cd4dbc2c1e6d2dde537282203096578539a887cb | 768b07d5734ce44ec194b580be8bf3a9a823760d444cd008b9558c7582ec3674 |
| skip.mjs | 91f35c552a72874a5579f0c32887b9f34898049b2245614465b896a18c4e2060 | 00c143f3760220f41f2744b87c7e3e9bbac0341b2b0e4905552558dd6c4bfcc7 |

## Readings taken and limits

Read AGENTS and its imports, other builders, reviewer and both guides, security including privacy and input, bugs, game design, testing, code shape, entry 4, the handoff and designs 09 and 30. Reviewed the earlier challenges and reports, the original probes, the small turn patch and scoped lesson, hunger, queue and placement code. The reservation is released on a still-current skip at three. Display clears the skip callback, and expiry takes priority. No further bug found in this path.

Only synthetic states and inert callbacks ran. The first probe exercises the default snake queue for placement. Neither tests guest input tracking or proves live delivery. No game edits, suites, gates, devices, real play or additional helpers. For file identification, one narrow design 09 filename pattern was used in a Git file listing and returned only the assigned voice and copy filename.
