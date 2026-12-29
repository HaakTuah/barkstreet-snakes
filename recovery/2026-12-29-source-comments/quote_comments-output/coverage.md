# Source comment review for #851

At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, 16 passages in 13 files clearly quote the project owner. They cover 12 decisions and total 194 quoted words by whitespace. Six other passages need an attribution check. No wording was changed.

Both counts: 22 tracked source files and 22 rows below. The source is the assigned subset of tracked JavaScript files. To count, run `git ls-files --error-unmatch --` with all 22 first-column paths as separate arguments and pipe to `wc -l`. The returned set matched the rows.

I checked 1,608 comment lines in 543 contiguous groups across 5,002 source lines. I examined masked context, speaker cues and short fragments, counting each occurrence where it stands. Of 41 double-quoted passages, 16 are attributed, 6 need verification and 19 serve other purposes. Single quotes and backticks denote technical values or identifiers. The review covers comments alone. It does not establish provenance from other files, assess behavior, or certify the rest of the repository. No project code or tests ran.

The decisions below summarize the surrounding comment as well as the quoted portion. Source limits and reasons belong to that context. Locations refer to the quoted spans. A repeated decision retains its own location.

| Source | Comment lines | Attributed | Check | Disposition |
|---|---:|---:|---:|---|
| `ai/leaps.js` | 88 | 2 | 0 | 161 and 212–213. The account at 194 is indirect. |
| `engine/powers.js` | 131 | 1 | 0 | 18. |
| `engine/view.js` | 80 | 0 | 1 | 38–39 needs provenance. The term at 75 describes perception. |
| `engine/woodpecker.js` | 90 | 2 | 0 | 169–170 and 171–172 record successive decisions. |
| `render/food.js` | 186 | 1 | 0 | 842–843. The warning at 271 describes a graphic. |
| `render/hunger.js` | 38 | 1 | 0 | 6–7. The play observation at 53 is indirect. |
| `render/portals.js` | 26 | 0 | 0 | Nothing. Line 5 cites a design heading. Ownership at 6 concerns a portal. |
| `tools/layout/00-screens.js` | 39 | 1 | 0 | 14–16. The later statement at 67 summarizes a priority. |
| `tools/layout/15-the-perch-clear-of-words.js` | 12 | 1 | 0 | 11–12. |
| `tools/render/04-scorch-rainbows-jumps-bridges.js` | 64 | 1 | 0 | 213–214. |
| `tools/rules/10-beetles.js` | 37 | 2 | 0 | 15 and 112. Lines 82 and 158 summarize prior input. |
| `tools/rules/15-round-six-b.js` | 17 | 1 | 0 | 66–67. Line 2 names a design section. Lines 5, 36 and 43 describe cases. |
| `tools/rules/21-the-log-in-one-piece.js` | 14 | 1 | 0 | 2. The exclamation at 23 explains what happens to the head. |
| `tools/rules/34-islands-that-stay.js` | 27 | 1 | 0 | 2–3. The second phrase at 3 is a design heading. |
| `tuning.js` | 250 | 1 | 1 | 40. Check the short assessment at 10. Lines 145 and 284 name a section and a displayed value. |
| `ai/decide.js` | 46 | 0 | 0 | Nothing. Lines 46–47 cite the part 4 flight heading. |
| `engine/step.js` | 133 | 0 | 1 | 55 repeats the flight heading, 203 labels the local player and 276 needs provenance. |
| `render/bird-perch.js` | 163 | 0 | 1 | 17 is a sound cue. Check the reference at 84. Lines 60 and 130 are indirect. |
| `tools/layout/03-devices.js` | 44 | 0 | 1 | Check 30. Line 86 cites a design heading. Line 108 summarizes a decision. |
| `tools/rules/19-mushroom-spit.js` | 54 | 0 | 0 | Nothing. Line 2 names two design sections. |
| `tools/rules/20-golden-flight.js` | 55 | 0 | 0 | Nothing. Line 2 lists three design sections. Line 212 repeats the part 4 flight heading. |
| `tools/rules/28-food-seasons.js` | 14 | 0 | 1 | Line 2 quotes a queue entry. |

## Decisions and reasons

- `ai/leaps.js` 161. Let rivals consider an interception during flight. A well-timed landing can block a competitor's route.
- `ai/leaps.js` 212–213 and `tools/rules/15-round-six-b.js` 66–67, 30 October 2026, 2r. When evaluating a jump to a separate patch with fewer free cells than the snake's length, account for whether a return jump will be available in time. A small patch can trap the snake, while a way back can make the same move viable.
- `engine/powers.js` 18, 2y. Once a held golden jump goes beyond ordinary hopping range, commit to the full five tiles. Releasing then must leave the landing predictable.
- `engine/woodpecker.js` 169–170 and `tools/rules/21-the-log-in-one-piece.js` 2, 31 October 2026, 2s. Keep a connected main playing surface by dropping detached pieces after a strike. This prevents the board from breaking into isolated patches. The later exception follows.
- `engine/woodpecker.js` 171–172 and `tools/rules/34-islands-that-stay.js` 2–3, 9 November 2026, #611. Before the frenzy, allow a separated patch to persist only while it touches the board edge and remains within a straight jump of the main surface. In the frenzy newly severed pieces fall. Players need to anticipate which areas will survive a strike.
- `render/food.js` 842–843, 2 November 2026. Give the mushroom a visible countdown for the final three moves before ejection. The release time was hard to judge. Preserve the reduced-motion cue.
- `render/hunger.js` 6–7. Show a meal's effect spreading from head to tail so players can follow the change in the body. With reduced motion, fade the body together.
- `tools/layout/00-screens.js` 14–16. Preserve the board size on phones and wherever the header sits above the board. Let surrounding controls and headings yield because shrinking the play area costs visibility.
- `tools/layout/15-the-perch-clear-of-words.js` 11–12, 2k. When the full-size bird cannot clear the control row on the narrow 320-pixel layout, allow slight overlap to retain its size. Keep the clear placements at widths where they fit.
- `tools/render/04-scorch-rainbows-jumps-bridges.js` 213–214, 20 October. Keep the snake's contour continuous across a gap. Separate segment bulges made a crossing look distorted.
- `tools/rules/10-beetles.js` 15 and `tuning.js` 40, 2w. In a straight approach from outside the beetle's alert range, target an escape rate of at least one in three so the beetle has a real chance to evade pursuit. A closer start or a cutoff can still succeed.
- `tools/rules/10-beetles.js` 112. Space replacement burrows away from existing ones. Previously two or even all three could cluster together.

## Targeted checks

- `engine/view.js` 38–39. The immediate ownership reference concerns a snake. The separate statement would withhold clues to which player is human, including a chosen color, to keep rivals from identifying that player. Verify the speaker.
- `tuning.js` 10. The aside suggests that three apples at once made food too abundant when beetles contributed more, prompting a reduction to two. No speaker is named.
- `engine/step.js` 276. A fast flier occupying a landing cell illustrates a collision. It looks like a worked example, but the source of the sentence is unstated.
- `render/bird-perch.js` 84 and `tools/layout/03-devices.js` 30. A repeated short label refers to reclaiming excessive space beneath the board on phones. Its title-like use and nearby mention of a playtest do not establish who coined it.
- `tools/rules/28-food-seasons.js` 2, 2i. Vary food availability between rounds to change play conditions. The comment identifies an intermediate record only.

The three references to rival flight at `ai/decide.js` 46–47, `engine/step.js` 55 and `tools/rules/20-golden-flight.js` 212 are cross-references to the same numbered topic in context. Repetition alone gives no evidence of personal authorship.
