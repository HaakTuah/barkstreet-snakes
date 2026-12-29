# Death-card assertion order

Reviewed only tools/ui/02-desktop-death-and-round-cards.js. Both staged paths matched their supplied trees by cached diff and byte comparison. Both begin with exactly the same LF-terminated file from main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The conflict is a shared insertion point at the original end of file.

| Input | Lines | Bytes | Addition in combined file |
| --- | ---: | ---: | --- |
| Main | 90 | 6,608 | Lines 1–90 |
| Card tree 4fc059f55ae2f694a4082ab322baf60df8a4a221 | 116 | 8,120 | Lines 91–116, 1,512 bytes |
| Strike tree e51e4eda7ac124c982c80577930a42b4d61ef931 | 99 | 7,099 | Lines 117–125, 491 bytes |
| Combined in memory | 125 | 8,611 | 22 check sites |

**Lossless order.** Keep the entire card version. Append the strike version from byte offset 6,608 (zero based), including its leading blank line and final LF. No extra separator. Removing either appended span recovered the other staged version byte for byte. Each span occurs once.

- Git blob `c7b1c35806ca12684d33d2e9f1c2a2f0511d888b`
- SHA-256 `bada6924f1b2b9a37936886001f5eb4922764f1aec5deacc066b5f2db9735a9b`

**Expected evaluation.** The original 19 checks end by closing the Fire guide. The card loop loads 1280×800, 390×844 and 320×460 in order. Each iteration captures cause and note geometry, resets the game, then checks the two results. After that loop the scoped formatter block evaluates peck then fall and checks both strings together. That gives 26 check calls if reached. The last check uses only literal inputs in the loaded page and needs no earlier card state or desktop dimensions. Its local names do not escape the block.

**Open concerns.** The earlier loop must finish without throwing and the final page must still expose the formatter. The original check at line 12 expects the normal text and flavour hidden under a note. Line 105 requires the cause visible somewhere within the card while a note is up. Both can hold if the cause appears separately. The implementation, other files, browser state and actual execution are outside this reading. No source, index or object store was changed.
