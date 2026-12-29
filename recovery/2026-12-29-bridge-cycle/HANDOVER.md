# Barkstreet Snakes · 29 December 2026 · When support depends on entry

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## When can the rider commit?

Keep the collision changes blocked. The rule “enter exactly when this segment survives” has no consistent answer on one board and two on another. These are properties of a proposed rule. Main makes a definite choice on these particular boards. Its separate seat-order failure still stands.

- A and B each head towards the other’s moving tail. A would enter a pit, B would enter bark. If A advances, B advances and the pit loses its cover. If A bounces, the bark stays blocked during collisions. B bounces and spends its shield, keeping the cover.
- Away from the tip, a 16-cell rider can leave the bridge a way out just in time by moving, or block it by bouncing. The shield stays unused and three segments go if that exit is blocked. With an open exit the shield is spent and the crossing stays. At length 17 only refusal fits. The [independent review](bridge_cycle-output/challenge.md) separates the deductions from the southward movement control and keeps a side exit open to rule out boxed death.

The [builder](bridge_retained-output/report.md) also found that simply consulting the pending loss before a shield decision can send the rider to its death. This was a temporary scratch experiment. No third patch is proposed. Keep the distinction between a tip scheduled to move and a later crash stripping an interior segment. Decide when a crossing becomes final, whether late loss means a bounce or a fall, and which earlier collisions still stand. Preserve bark behaviour, landings and credit as separate checks.

## Recheck

I repeated the independent ten fixed one-step cases in both seat orders on the clean pinned main tree with Node 24.22.3. All passed. I repeated the builder’s provisional expectations on main and the second experiment alone (tree `7fc02f75dd370f28d6688fea7e29ede0ea5f969c`). Each exits 1 at the clear-exit shield case. These expectations test a hypothesis, not a new rule. I did not reconstruct the temporary third variant. No claim that a full round reaches these exact arrangements. No gameplay edit, suite or gate in this step.

Check the saved files before use. For each folder remove only the added .txt suffix in a disposable sibling copy, then follow its own notes. Keep the [second experiment and counterexamples](../2026-12-29-bridge-impact/HANDOVER.md) and [original reachable case](../2026-12-29-bridge-seats/HANDOVER.md) together.
