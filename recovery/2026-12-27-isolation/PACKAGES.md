# Which updates the project checks

At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, there are three different paths to account for. Only the first brings a JavaScript library to the player.

| Source | What is recorded | What checks it |
| --- | --- | --- |
| Online play | PeerJS 1.5.5 from cdnjs | `net.js` loads the script on demand. The project records the version, licence, bundled packages and notice outside npm locks. |
| Tools | Playwright 1.65.0 and TypeScript 7.0.2 | The weekly npm entry in `.github/dependabot.yml` covers `/tools` with a seven-day cooldown. The signatures job targets `tools`. |
| Mutation check | Stryker 10.1.1 with two overrides | The installed core compares the declared direct version with its list during sync. The separate mutation lock is included in licence checks. |

## What the checks can show

The page can have no import of PeerJS and still depend on it. The net system names `net.js` as its entrance in `checks/shape.json` lines 54–59. In `net.js` lines 19, 53–62 and 89, a cached constructor can satisfy a request. Otherwise the loader sets the URL and integrity on a script element, looks for the constructor on the window after load and uses it to create a peer. The conditions under which a particular browser fetches that script were not tested here.

`tools/versions.json` has one entry. It reads the version from the URL with a 14-day threshold. The monthly `versions.yml` workflow was manually disabled at the 27 December check. Its configuration describes a version report. No automatic edit follows from that entry. See also `tools/licences.json` lines 4–9 and `THIRD-PARTY-NOTICES.txt` line 9.

Lines 2–5 of `checks/licences.json` name both npm locks. To reproduce the counts, omit the empty root key of each lock's `packages` object. Count all remaining paths, then count distinct suffixes following the last `node_modules/`, preserving scoped names. The tools lock has 23 records for 23 names. The mutation lock has 176 records for 165 names. Eleven paths there are nested. These are lock entries. They say nothing about packages installed on a particular machine.

## What happens at sync

1. `core-manifest.md` line 38 selects the listed Stryker tool. The sync report in `core/scripts/sync.mjs` lines 87 and 322–326 invokes the steps reader.
2. The reader at `core/scripts/steps.mjs` lines 86–87 and 98–114 discovers the steps and calls their checks. Step 810 binds the check to `named` in `core/scripts/mutation-tools.mjs`.
3. For this listed tool, lines 250–268 select the package list and compare its direct `devDependencies` entry to the core version. The project declaration, lock and core list agree on `@stryker-mutator/core` 10.1.1. The project's overrides of `qs` 6.16.1 and `mutation-testing-report-schema` 3.9.0 also match the list and corresponding lock entries. That latter comparison is a separate reading. The version check does not inspect those overrides or update transitive versions.
4. The setup writer in lines 155–160 creates missing files only. The install instruction in `core/scripts/stryker.mjs` lines 218 and 229 uses `npm ci` with the lock. Neither provides routine updates for the mutation lock.

## Existing follow-up

Issue #838 already covers the remaining maintenance gap. Qualify the description at `docs/choices.md` line 135 to distinguish the direct version check from routine lock updates. The npm directory at `.github/dependabot.yml` lines 22–28 and rule 17 of `SECURITY.md` currently name only the tools files. No standing updater for the separate mutation lock was identified here.

Before extending that scope, account for the core pin, override policy, source and signature checks, protected-file authority and required reviews in the existing issue. Avoid duplicating the direct version check. This was a reading of the pinned files. No sync, package installation, mutation run or configuration change was made for it.
