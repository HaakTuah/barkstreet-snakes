# Barkstreet Snakes · 29 December 2026 · controller checks

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## What the scripted inputs establish

* **Keep watching.** On main, an accepted activation with the interim label still visible can replace the board and cancel the pending result. A mouse held through the change can also start a new round after the result appears. [The first proposal](watch-output/WATCH.md) passes 16 cases, up from 11. **Do not adopt this version.** A [separate reader](button-reader-output/probes.mjs.txt) found that a mouse pressed at 3300 ms can borrow a second pointer's press at 3900, even if the latter cancels or its tap is suppressed. Releasing the mouse at 4200 then starts four rivals. The same mouse alone retains the final. The four extra assertions describe observed behaviour, including both unwanted starts.
* **Returning to an online seat.** [The proposal](return-output/README.md) remembers a tab switch sampled by the host while silence already gave Drab control. Main failed three of nine cases. This proposal passed nine. [Eight additional cases](pilot-reader-output/return-controls.cjs.txt) include a genuine swipe message and the next silence. With one intervening host tick, the planned turn reached (19,10). When away and back both arrived between ticks, Drab let go at the next healthy tick and the head reached (18,11). Both trees allow that brief return. Valid powers and even a reverse swipe can also hand back control. No general guarantee about all tab switches follows.

A clean copy with both proposals applied passed the same 25 primary cases and reproduced the two unwanted mouse starts. These inputs model handler delivery. Focused Enter in the notes means a supplied button target and detail-zero click. Native focus, pointer delivery, visibility, live transport and stored results remain open. These are local investigations for #783 and #843, with no formal review or change to either draft.

## Use the evidence

Start with a separate clean source tree at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, and Node 24.22.3. Copy the four evidence subdirectories to a separate working folder beside that tree. In that copy strip the final `.txt` from each script and rename `return-output/handoff.cjs` to `return-output/return-test.cjs`. The stored names avoid adding test matches. Leave the original recovery copy alone.

Follow each note independently on the named base. For the additional cases run these commands at the source root with the corresponding proposal applied and `proof` set to the separate working folder.

```sh
cat "$proof/watch-output/watch.mjs" "$proof/button-reader-output/probes.mjs" | node --input-type=module
node "$proof/pilot-reader-output/return-controls.cjs"
```

The next check for Watch is a correction that rejects the old mouse release, followed immediately by a valid new activation. Check the handback proposal against a short replay with overlapping absences. Preserve all earlier stops.

Parent `cbf51b18c4ef237f22c39194afbc9c17731d38c7`, tree `ff0278abc6919020390015601f326813e9e85635`. Verify its [manifest](../2026-12-27-controls/SHA256SUMS) against SHA-256 `ec47271bdf4cb97d09baea862d9a36b291a23ad678b0eb49a1e3ade9589573cb`. Check all 2,845 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
