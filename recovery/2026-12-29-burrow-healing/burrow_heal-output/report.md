# Burrow healing

**Recommendation** Keep the local readability patch for review. It changes only `drawHeals` in `render/burrows.js` on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. No gameplay bug was identified.

Previously a reader had to combine three separate tests of `h.grown` to see how the opening and its plug fit together. Each case now gives the base, opacity and width together. A partly closed burrow takes a full-width plug fading in over the remaining opening. An ordinary opening gets a plug expanding from 30% of its width. Both paths draw the plug once. The rim moss follows, then the cover moss. One reduced-motion choice starts both fill and cover complete. This costs a few more lines and three mutable scalar locals. It adds no shared name, callback, container or per-frame allocation. Keeping the layers together lets someone checking the concealed opening see what covers what in one place.

## Steering

A beetle burrow is safe to cross even while open. As it grows shut over 6–14 seconds a beetle can still escape into it. Sawdust narrows the oval, grain crosses it, moss covers the rim and the cracks lighten. The final 1.1-second heal continues from that state and leaves a faint fading scar for up to 20 seconds. The inactivity switch in `tuning.js` is separate from this visual duration. A live pit has a torn lip following cell edges, a lit wall and a dark floor. Both can have splinters and sawdust. A person steering should be able to keep a line through the mossy patch while recognizing the adjacent drop as a hazard.

A visual check remains necessary on a small board with a snake approaching a closing burrow beside a pit. Check that the dark opening stays covered through the handoff to the scar and the pit edge remains distinct during normal and reduced motion, including when a fresh burrow replaces the scar. No visual result is claimed.

## Evidence and limits

`check.mjs` passed with Node 24.22.3 under file permissions restricted to the script, the named source and `fix.patch`. Run from the clone with `node ../burrow_heal-output/check.mjs`. It isolates just the function from the source and reconstructs the other version from the single patch hunk. Fixed synthetic boundaries cover initial fill, moss onset, fill completion, fade onset, moss completion, the scar transition and expiry. It compares exact ordered calls, transform and alpha writes, coordinates, sizes and survivors. Independent assertions cover layer order, initial widths and opacity, scar replacement, a neighboring cell, future and adjacent expired records, reverse traversal and unusable crack caches. The rim helpers are inert recorders. No sprites, game or renderer were loaded. Whitespace and reverse patch applicability checks passed.

The scar conditions, reverse traversal and expiry remain untouched. No baseline edit was made. Confirm the target entry through the normal checks only if those holds are lifted. No suite, gate, timing run or visual check ran. All holds remain.

## Readings taken

Read `AGENTS.md` and its imports, `core/tools/other-builders.md`, `SECURITY.md`, the bug and cleaning guides, and applicable agent, code structure and test guidance. Consulted `docs/developing.md` for shared scope, `DESIGN.md` and the current burrow and hole passages in `docs/design/04-food-and-the-world.md`, the burrow settings in `tuning.js`, the local call and layer handoff in `render/burrows.js` and only the target function entry in `checks/shape-baseline.json`. No separate fix or additional work proposed.
