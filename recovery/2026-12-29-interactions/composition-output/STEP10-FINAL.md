# Step 10 with the revised Watch, Guide and return changes

Node 24.22.3, isolated reconstruction only. Reversing watch2 restored the exact step 10 tree. Each change passed ordinary `git apply --check` before application. The combined diff passed `git diff --check`. No candidate changed.

| Added in order | Whole tree | Patch SHA-256 |
| --- | --- | --- |
| Step 10 | `35c0c4e84b5bd605e4f4689b2357a07c657d1b46` | See README.md |
| watch4.patch | `48aa3e68b606e89d8ec5fba56a76d9175ee4456a` | `4eecd41b84b1c827703e091ccaeb2c2776769f673cf942a75d6468768d912efc` |
| guide.patch | `02e13439db126c6ea6f8626bec931d50d027cb7c` | `a3fb3a645dfac641fb2b89a9e8041827529a4d776efb375246421a519d6467b6` |
| archived.patch | `203e61e7ba6ddf0322cb60b9e996579f1d8fadd7` | `439aee229744d1d6761c75905e140387a2aee34cdaaa69ea50e965f01b09a1d6` |
| return.patch | `aceae8786b2cdcb11f7f0b0ed3e1717e6b4aca05` | `5088a1e3ed3e7d7039b13964f664414a5be85b38fd095ade8a291b429b4a75db` |

| Script or sequence | Before | Combined |
| --- | --- | --- |
| watch-round.mjs + contacts.mjs + legacy-pen.mjs + boundary.mjs + mash.mjs, in order through `node --input-type=module` | Step 10 passed 22/43. Watch alone passed 43/43. | 43/43 |
| lobby-test.cjs including guide-test.cjs | Step 10 passed 5/14. Before return.patch, 13/14. | 13/14 original, 14/14 with the flag moved |
| return-test.cjs | Step 10 passed 6/9. All three sampled overlaps moved to (17,5) without the pilot. | 9/9 |
| focused.cjs | Before return.patch, 4/5. Only sampled away failed. | 5/5 |

No skips. A press at 4099 ms with a late mouse or pen click retained the final, while 4100 started rivals. Lifting at 4900 after a second mouse press 349 ms after the first kept the final. A 350 ms gap started rivals. Overlapping cancelled and suppressed touch, stale and fresh pen, legacy clicks, original board, pending/final identity and round association all passed.

The original Guide fixture failed on fresh P after Escape. In this tree `game/round.js:215–229` reads went from the round map. The fixture had put it on the board, so wake took the initial countdown branch and hit an undefined markYou at line 135. In a separate copy of guide-test.cjs (SHA-256 starts `31a7c250`) change line 42 from `theGame: { went: true }` to `theGame: {}` and line 56 from `{ entryId: null }` to `{ entryId: null, went: true }`. The resulting SHA-256 is `622853a857cb825330f38058a5c82688b88c38a5bd6102cc0c685de816a992a6`. No changed expectations, added stubs or edits to the original fixtures.

These synthetic events and in-memory host and guest ticks leave native pointer delivery, real focus, persistent records and transport untested. A delayed untyped click may still lose its release association if another release intervenes.
