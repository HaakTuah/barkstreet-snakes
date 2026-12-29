# #843 revised food effects

The revised `render/food.js` blob `209111f22d366004257998c60179e73a18db210a` resolves my implicit glint concern. Each item starts with a null effect at line 465. Only explicit assignments enable scheduling, and the glint calculation accepts only its two named effects. Steam keeps its own timing. I found no new behavioral risk in this revision. The scope remains local deduplication inside `drawFood`.

A fresh one-frame check interleaved real emitters with plain food, a pellet and unknown kinds named exactly like the effect labels. Deadline traps on all five nonemitters stayed silent. The three emitters scheduled the expected times in 13 random draws and produced one spore and two glints. Reproduce from the clean base with the trusted patch using

```sh
patch -s -o - render/food.js < ../food_draw2-output/proposal.patch | node ../food_reader-output/selection.mjs
```

This checks the revision only. Earlier comparisons were not repeated. No formal clearance.
