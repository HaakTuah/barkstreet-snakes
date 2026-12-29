# Offline Hall estimate, independent challenge

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Reviewed patch SHA-256 `c183789ff483bfa2557ebf4fa418b42ebcaf065bdca33399a66a72681c6bc445`.

No new behavioral blocker found for an ordinary four-seat offline round. Design 43 predicts the finished Hall. It allows the current stored rank to differ while the round continues. The patch fixes two paths to a bad prediction and leaves the save boundary in place. This is local evidence only. All holds remain.

## Timing and ordering

- `game/core.js:242–246,463–472`, `game/round.js:222–236,291–313`. Seat zero is the offline player. A whole loss group gets the same placement from the surviving count. Each result freezes the same board time and its own food. The local reward references the player's result. The player row is written immediately. Rivals wait until the finish, even if their result is computed first.
- `game/core.js:290–307,322–323,373–379`. The first eligible frame in running state shows the pending death card before advancing offline play. The rank lookup is in `showCard` at `game/cards.js:46`, after all loss results exist. When the loss itself ends play, `endRound` sets over and flushes first at `game/round.js:257–260`. The final lookup uses stored ranks directly. No late prediction is needed on a terminal draw or win.
- Each later loss while watching strictly reduces survivor count. A dead rival with a smaller place therefore still ranks ahead, even with less food. Lose alone at 62 s with five food, then let a rival lose at 63 s with four food while two survive. Hide the tab with the death card visible, then wake it. The visibility path calls pause and restores the card in running state (`game/input.js:511–516,539–542`, `game/round.js:161–172,193–204`). Original estimate 4 becomes 3. The patch keeps 4. P or Escape on the visible card instead dismisses it (`game/input.js:147–152`).
- For shared third at 62 s, five food against four or five ranks third on an empty Hall. Against six, the original 3 becomes 4 after the flush. The patch gives 4 immediately. Both are nonwinners and have equal survival. Equal food keeps the player's earlier row first, including dates tied exactly because insertion appends before stable sorting. Six prior wins give 10, seven put the player outside the overall ten. Adding rivals cannot improve an existing rank or touch the personal list (`records.js:53,126–157`).
- Abandoning here via restart drops the board and pending card (`game/round.js:21–34,77–87`). Only the immediate player row remains at 1 on an empty Hall. This is deliberate. The estimate does not trigger a write. Online the player lookup short-circuits, dead seats are ignored and only live owned human seats count. The online friend save and offline-only flush remain unchanged.

## Name offer

`game/cards.js:34–59,94–100` uses eligibility before the active-input exception. On the 5 versus 6 loss with no new best the old estimate can offer an undeserved field then hide it as the round ends. The patch avoids that offer. A new best gives rank 4, or a personal fallback when displaced from the overall ten and first personally. At personal 2 that fallback disappears. Named players get the existing name text. Inactive offers stay suppressed under a different final title. An eligible active draft keeps its entry and value in the property probe. No actual focus, blur, input change or rename was exercised.

## Independent control

Node 24.22.3. From a clean pinned checkout, both output folders beside it.

```sh
git apply --check --whitespace=error ../earlyrank-output/earlyrank.patch
node --check ../rank_context-output/challenge.mjs
node --permission --allow-fs-read=game/cards.js --allow-fs-read=game/core.js --allow-fs-read=records.js --allow-fs-read=../earlyrank-output/earlyrank.patch ../rank_context-output/challenge.mjs
```

Both preliminary checks passed. The independent script tests five loss cases across five prior Hall mixes and four offer contexts. It sorts synthetic rows using the pinned records comparator and rank functions. Each variant has 100 offline comparisons and 8 passing online seat controls. Counts are cases with a mismatch, and can overlap across columns.

| Variant | Rank misses | Offer or transition misses |
| --- | ---: | ---: |
| Base | 32 | 26 |
| Proposal | 0 | 0 |
| Count equal food ahead too | 16 | 13 |
| Ignore pending better places | 16 | 13 |

One additional counterexample per variant uses a backwards wall clock. At equal food five, player date 200 and later rival write dated 199, base and proposal both predict 3 and finish 4. This existing limit matches the writer's caveat. No result can predict a future clock change. The probe assumes valid in-range values, distinct IDs, and no intervening Hall edits. It uses simultaneous synthetic record snapshots, including equal dates for all ordinary writes. It omits save callbacks, retention between inserts and UI events.

## Integration limits

Read AGENTS and imports, other-builders, reviewer guidance, security, input, threat models, privacy and bugs, relevant tools, reviews and code-shape sections, design 42 and 43, cited controller and records paths, seat construction, data map, and focused UI and test references. Read the writer's probe and notes and the separate round-card observation. No supplied probe was run. Only pinned function extracts with invented in-memory data were executed. No game, engine, browser, storage, project suite or simulation.

No other direct `yourRank` caller or isolated project test reader surfaced. An isolated reader now needs `player` for running offline ranks. The supplied fixture includes it. The new comparison depends on the real Hall ordering. A lasting project regression should compare the actual finished rank after a shared loss and a later loss, with the equal-food control. The desktop terminal case and phone layout checks in `tools/ui/02-desktop-death-and-round-cards.js:50–65` and `tools/ui/05-fullest-death-card-on-a-phone.js:44–86` do not pin these transitions. Real focus and naming checks under design 42, news, project checks including shape, and formal review remain open. No changes to input handling, markup writes, storage, keys or data sharing.
