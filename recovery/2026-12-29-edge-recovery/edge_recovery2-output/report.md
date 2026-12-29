# Edge recovery regression, second draft

Use this test.patch on clean 626653aed2edf3842c4e19ae5f5fdf1189582b7c in place of the first test patch. The proposed fix and all earlier outputs remain unchanged. Following the independent challenge, the block now pairs a tied live wrap with an expired one and repeats the live portal with the longer head in the second seat. Either open side is valid. All added names stay inside the block.

The original focused check.cjs on Node 24.22.3 first reproduced the repeat collision on all three live crossings. Both expiry controls passed on main. With the original fix.patch all five cases and the driver's other focused checks passed. Patch application, whitespace and clean restoration were verified. No suites ran.

The independent reader also found that a head with both side exits blocked can still default to straight and collide again on either tree. This draft covers the case with room to turn. Deliberate steering stays in the player's hands.

If the fix ships, suggested news wording follows.

After a head-on through a portal or wrap, the snake that needs to turn aside now does so automatically when there’s room.
