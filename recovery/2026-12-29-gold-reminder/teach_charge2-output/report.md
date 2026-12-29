# Golden charge delivery, second proposal

Replacement for the first proposal. Apply fix.patch to tree 435406eab36ffcc01528d795a6efa09d6babd736. Only game/lessons.js changes. The first output is untouched.

## Readings taken

The independent challenge reproduced six misses. The first version treated every charge pickup as a reason to discard both control cues. That is correct for a total that covers both powers. The E or right-click or swipe ahead lesson refers only to dashes. A jump-only spill leaves that lesson true. Taking a leaf similarly leaves the Space or click or tap lesson true.

Each cue now follows its own power, count and use. A beetle or leaf opens it. A spill can update an existing cue. A spill alone still has no new control banner. A change of count retires its old text and gives the new count another chance. A successful use retires the cue even when another pickup in the same step restores the total. A full-cap pickup renews the spoken total but keeps unchanged key cues. The dash cue goes first if both need refreshing. Only one gets offered per step after other news. A later step may carry the other one if still relevant. Death, a change of player or the end of a round invalidates the old cues.

A second error treated a wrap banner as occupying the voice. A golden dash still kills at a hole while wrapping. In the warning window an unread pickup with dashes can now offer the first danger line immediately, including when only dashes are held. A first mixed pickup otherwise still offers that warning. Its first visible placement marks the rule for this round. A visible caution remains relevant through further meals with dashes held. Totals wait until the wrap warning window ends. Outside that window a dash-only pickup combines its count and caution. Ordinary count renewals are live status. The voice yields to urgent starvation at minimum length, with the existing feeding exception. No storage changes.

## Limits

These checks confirm which offers and validity checks reach the recipients. They cannot confirm the time or space to see them. A queued control banner can still expire or be dropped. There is no placement receipt for that queue. The first-use banners still need actual keycap and touch replacements before they can be removed. The controls can be repeated after a count change. Input events and visible controls were not tested. With no device memory gate yet, warning eligibility uses the round flag.

The existing wrap banner and goldcap paths are unchanged. A simultaneous first wrap banner can return before the hunger path on that exact step. Gold speech yields throughout true hunger, and hunger can take the next step. No competing wrap bubble was installed or tested. Arbitration with that future voice still needs integration. A prior wrap or portal may protect an edge. No path is predicted or suggested.

## Evidence

Node 24.22.3, from the private checkout with the replacement applied.

- `node ../teach_dashplay-output/check.mjs` reproduced six misses against the first output and zero against the replacement. Unchanged fixed human moves and inert recipients. A dash through a hole during wrap still kills. Both the hole caution and a dash control now remain eligible before it.
- `node ../teach_charge2-output/check.mjs` failed first on the unused jump cue against the prior output and passed against the replacement. The original synthetic file is preserved. Its two expectations that an unrelated pickup should cancel a jump cue and a wrap banner should suppress danger speech conflict with the challenge. Their cases now require a surviving cue and urgent caution while counting remains deferred. The other cases remain, including all inventory totals, stale receipts and control validity, urgency, local identity and death. Added separate keyboard and touch cases, both counts changing together, full-cap renewal, spending and regrabbing, hunger during wrap and pending cue cancellation before death or use.
- Confirmed the standalone patch applies to the stated index. No whole round, automated player, browser, renderer, sound, storage, study, suite, gate, commit or publication. All holds remain.

Read the supplied dash challenge and check, original proposal and records, relevant lesson paths and the named rules setup and loaders. Used the original project and core instructions, teaching entry and spec, designs 30 and 40, controller, speech and charge references. No helper sessions.
