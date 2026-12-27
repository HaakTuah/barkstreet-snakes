# What the isolated checks showed

These observations use selected controllers, supplied state, inert display methods and synthetic clocks or storage. The local JavaScript runtime was Node 24.22.3. No gameplay, physical timing, live network exchange, browser layout or storage quota was measured. The tables record the checked cases. The [patch register](inputs.tsv) separately identifies the proposed changes. Some cases below compare unmodified behavior or a temporary condition with no corresponding patch.

## A warning can cost the next lesson its turn

The first supplied crash took length 7 to 4. A second took 4 to 3 six 90 ms intervals later. The first used the crash claim alone. The second spent the minimum-length claim when it queued. Both claims remained spent in every row, even when the second line never appeared.

[Four recorded cases](evidence/queue.tsv) compare the warning controller before and after retaining 1,350 ms of faded reading time. The timer and game clocks were separate. For the first pair game samples lagged by 20 ms. The age belongs to the waiting lesson. At 4,680 ms the old path showed the lesson. Keeping the credit moved the check to 6,030 ms, past the age limit. The stale path did not read length. At exactly 6,000 ms, two controls off that grid separated a still-valid lesson at three from an inapplicable one at four. No row hit capacity.

The earlier [step 16](../2026-12-27/sequence/trees.tsv) changes the credit. The `warning-queue` test checks that waiting news can follow a stale lesson in the same timer callback. It does not decide when a lesson should count as seen. A turn deadline, actual exposure and the choice to retry a missed lesson remain distinct.

## The opening matters for a watcher

[Two watcher histories](evidence/watchers.tsv) matched on main and on the common selected source of the two comparisons. Each version had 21 dispatches, five detections and four requests. C means capital, F means flag, a dash means none. The two roles belonged to different rivals. Both histories requested the first capital move. A continuous watcher requested the flag loss when the flag disappeared over a hole. The returning watcher had a fresh round record and did not sample it until after the loss. A later move by the same capital holder produced another request only on the replacement. Stationary samples and holes alone stayed quiet.

[Six opening cases](evidence/opening.tsv) compare a fresh watcher with a temporary opening sample. W, S and R denote watcher, season and explanation requests on Go. Only the sampled opening followed by flag removal over a hole produced a flag request. An absent flag or no hole produced none. Two unrelated records in each context stayed unchanged. This comparison assumes complete observations with stable actors. It leaves actual snapshot contents, cross-return claims and display open. The separate `loss-check` exercises ordering across two boards.

## Cards, keyboard and saved names

- A supplied first guest win and an edited card could target hidden Start. The host kept visible Start. The editor option uses the card when Start is hidden. Closing the guide has a separate return path. A guest result needs its own preference to keep an implicit fallback off Leave room. Explicit visible secondary choices remain distinct.
- With the preference, both the short result change and the joined extraction matched twelve result records and 121 ordered effects each. The missing-preference control failed on the first guest win as intended. Five guest expectations change and seven remain unchanged. The booking fixture kept a scheduled final through dismissal. A separate label check retained the two independent histories A, A, B, B.
- [Three rename outcomes](evidence/rename.tsv) separate fallback memory from a fresh reader. The first two follow the `rename` helper. In the independent partial case both existing values grew by one unit, with space for only one. The preference fit first. After restoring capacity the fresh reader still saw the old score row. These checks say nothing about a real quota or a visible storage warning.

## Other boundaries

- The steering cache and the speech layout each need their own size checks. A width change can be detected while a font change at the same width is missed. The supplied banner test compares the measured dimensions after placement, including a note that grows taller without growing wider.
- The ordinary beetle test covers successive ticks. The cleanup retains the repeated-tick problem. The separate tick option still misses a new occupant at the old cell in a supplied replacement case. Keep that negative case. The leaf comparison covers launch only. The first-match cut option makes no speed claim.
- An earlier sizing wrapper stopped after reading its inventories because it expected a block-bodied function even in a top-level test. Do not treat the inventories as a passed gate. The inline Enter path grew a listed listener. The separate `editor` option keeps the existing registration. Readability and all binding limits still need consideration.
- Earlier comparisons stopped on assumptions about lookup counts, glide versus jump and the colours of two intervals. No later positive check clears them. The desktop focus patches, resize proposal and visual judgments await separately authorized checks.
