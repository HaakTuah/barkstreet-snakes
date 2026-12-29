# Revised Keep watching proposal on step 10

Follow-up to the 16-case comparison in README.md. The complete step 10 tree was `35c0c4e84b5bd605e4f4689b2357a07c657d1b46` with no unstaged or extra files. Ordinary `git apply --check` and `git apply` of the revised proposal succeeded directly. The resulting tree was `7ae89e5a3ea9e65f24db2fa15864ba7c230747b1`. Only `game/input.js` changed (+23, −1). The diff between these trees passed `git diff --check`.

| Node 24.22.3, 32 cases in each run | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Step 10, original setup | 15 | 17 | 0 |
| Step 10, round-map setup with identity assertions | 15 | 17 | 0 |
| Step 10 plus revised proposal, original setup | 32 | 0 | 0 |
| Step 10 plus revised proposal, round-map setup with identity assertions | 32 | 0 | 0 |

Use the two fixture versions identified in README.md. For each, run `cat "$fixture" "$contacts" | node --input-type=module` in the isolated checkout before and after the change. The new files are `contacts.mjs` (SHA-256 `ef0e6d3bcf7606f8f7d63d3f1beb602cf808c247bdd137cb54286d77bafe5cd9`) and `watch2.patch` (`56c454a3e0a1c0e90aaf21fb2335b14f1c21d84cc74aa25b42f1a48bd7cabf38`). Both were used unchanged. The original 16 and all 16 additions ran with matching names and order. Both setups yielded identical outcomes per case.

With either cancelled or suppressed overlapping touch, the stale mouse release kept the original final visible. Fresh activation started a separate rivals round. No discrepancy emerged in timing, pending card delivery or saved round identity. These are synthetic deliveries only. The one-release-per-kind and legacy pointer limitations in WATCH2.md remain, and the fixture stubs storage. The proposal was tested here only on the combined step 10 tree.
