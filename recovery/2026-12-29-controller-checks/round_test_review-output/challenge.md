# Independent challenge of #843 controller test

Stance: adversarial.

Score 7/10. Useful additive coverage. Hold reliance on this version as proof for a controller split. No production defect established. Public #843 was open with no comments. Its cleaning guidance supports adding tests before a move. This work alone retires no baseline entry.

## Findings

1. **Blocking for the claimed once-per-move and speed coverage.** In `tools/chatter/07-round-sound.js:22–58`, each board has at most one audible new look and one audible drum. Every expected drum runs at 2× and uses four prior strikes. Switching to 4× only checks already consumed misses. A drum or look limited to once per board, a fixed rate of two, and an absent first-strike fallback all pass. Preserve one board through two audible looks, a first and second strike at 1× and returns, alongside the existing 2× checks. The first strike may lack a count. Assert the first draw before repeating it. Lines 17–20 currently combine two draws, masking a cue emitted only on the second.

   Job: asked

2. **Blocking for repeated landing coverage.** Lines 36–58 discard the last look. The actual watcher retains gaze, lookAt and came after it starts cutting (`engine/woodpecker.js:59–82,118–151`, `online.js:43–46`). Removing the struckAt guard at `game/round.js:376` passes, yet can replay a landing call. After a call, the next draw consumes the stale look and replaces the landing marker, so a third draw can sound the same landing again. Keep those fields and check two subsequent draws within the window. Line 54 is a defensive stale-state case only. At frame 80 the fixture sets tick 81 with a live target. Ordinary play clears the target at tick 80.

   Job: unforeseen

3. **Nonblocking gap.** Lines 60–83 cover a guest, live and dead friends, a hole, one's own body and the edge. Every snake is human. Ignoring AI heads or every body but one's own passes. Use an AI head two cells away, then put its head six steps away with its tail two steps straight ahead. Expect 0.75 and 0.5. The helper takes player selection as given, so this cannot prove guest selection in the actual controller.

   Job: unforeseen

4. **Integration note.** The existing sound parts 05 and 06 make this a reasonable test home. `docs/developing.md:125` promises a complete header list, while `tools/chatter-test.js:45–49` lists only through 06. Reconcile the wording on authorized integration. No loader, selector, documentation or existing test was edited.

   Job: unchecked rule

## Discovery and isolation

The proposed file is the eighth sorted JavaScript part. The workflow counts it as code and invokes the chatter runner (`.github/workflows/tests.yml:73,109–111`). Local `scripts/test.sh` includes chatter. The ordinary `tools/parts.js:14–19` path gives each script shared bindings and require. Part 00 supplies fs, path, vm, ROOT and ok, part 01 supplies check. It increments checks and delegates to ok, which increments oks and counts failure. The runner exits 1 on failures. New declarations are block local. Spreading cue options into the caller's realm avoids cross-realm prototype mismatches. The folder already appears in `tools/unused.json`. The generic test globs of `checks/shape.json` miss numbered parts, so direct workflow discovery is the evidence here. No direct existing test reference to birdSounds or dangerOf surfaced under tools.

## Reproduction and limits

From a clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, with the two sibling output folders, run

```sh
git apply --check ../round_checks-output/controller.patch
node ../round_test_review-output/check.mjs
```

Both succeeded. Node 24.22.3 differs from CI's 26.14.0. The script pins the reviewed patch and controller bytes, supplies fake runner bindings and runs just the new part and isolated controller. All 24 checks passed. Ten independent in-memory edits caused failures covering interpolation, pause, warning, late offset, board reset, look and home cutoffs, holes, own body and dead heads. Seven others passed unchanged as described above. The additional control observations in the same script distinguished each of those seven. These are selected counterexamples, with no coverage percentage inferred. Discovery and adjacent integration were read statically. No project suite, earlier part, live audio, gameplay, network play, simulation or project gate ran.

Read the brief, AGENTS and imports, other-builders, reviewer, floor and project security, both review guides, data privacy, cleaning, code shape, test rules, relevant game rules and designs 21 and 38, public #843 and the runner, controller and relevant producer and consumer sections. No source changes or delivery.
