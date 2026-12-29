# Teaching hunger at minimum length

Detached proposal against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply `fix.patch` with the companion `Chatter.teach` implementation. The pinned game alone lacks that method. The separate `news.patch` is a proposed one-line notice for integration. Update its date when shipping.

## Behaviour

The living local player's snake says “At 3, I need food now.” An unbreakable space keeps the number with “At”. The six words give a 3,900 ms hold. The line is urgent, names no key or object, and needs no extra exclusion box.

The existing warning flag controls the sound and ordinary banner. It could already be set when a snake shrank from four to three, masking the more serious warning. The spoken line now checks the current length during an ongoing warning, without another sound. The ordinary banner expires at three. While hungry at three, the separate low-length banner waits so it cannot compete. A first crash and the wrap warning still come first. Nothing in the crash wording changes.

Only a visible cue spends the round's line. A rejected or interrupted offer can retry on the next eligible tick. A pending offer uses the same key so the display can keep its original hold and retry placement. Shared news continues on later ticks. Eligibility is checked again for the same round and player, survival, manual control, size, food and the engine warning. A meal can leave a snake inside the warning range in snow, so the food check matters even before growth. No new global, storage key, setting, wire message or engine rule.

## Evidence and limits

From the patched checkout run `node ../teach_hunger-output/check.mjs` with Node 24.22.3. On the pinned source the first assertion failed with zero offers. With the patch the isolated checks passed. They use the actual lesson controller, player lookup, tuning and hunger query with invented state and inert display, banner and sound callbacks. They cover local and guest seats, watching, nonplayer, autopilot, death, rejection, delayed display, first visibility, new round, food while still warned, growth, crossing from ordinary hunger, shared news, crash priority and alert counts. The stand-in drops an invalid cue before the next offer, as required of the display. Both patches passed whitespace and applicability checks against the pinned index.

Placement, actual visibility, logging, live online behaviour and sound output remain unverified. No browser, gameplay, full suites, measurements, publication or changes to the live branch. All holds remain in place.

## Readings taken

Read the project instructions and imports, other-builder guidance, security and privacy rules, test and code shape guidance, and the game design principles on teaching. Used the teaching lane, queue entry 4, the design index for current filenames, teaching by showing, crash lessons and hunger on the body. Checked the lesson controller, local player and news calls, round callbacks, banner visibility and queue, hunger and growth references, tuning and the news format. No other lesson migration or persistence policy is proposed.
