// #894: on a tall phone, the visible Bark chatter panel owns its keyboard
// activation. Use actual Tab, keydown and keyup, including auto-repeat.
{
  await b.viewport(390, 844, { mobile: true });
  const findPanel = async () => {
    for (let i = 0; i < 60; i++) {
      await key('Tab');
      if (await ev("document.activeElement === document.querySelector('.chatter')")) return true;
    }
    return false;
  };
  const readPanel = () => ev(`(() => {
    const p = document.querySelector('.chatter'), r = p.getBoundingClientRect();
    return { focus: document.activeElement === p, visible: r.height > 0 && r.width > 0 && r.top < innerHeight && p.dataset.fit !== 'none',
      open: p.getAttribute('aria-expanded'), writes: window.__chatFolds, state: SnakeDebug.state(),
      news: JSON.parse(localStorage.getItem('snake-news')).left, powers: window.__chatPowers };
  })()`);
  const loadReady = async () => {
    await b.go(site.url + '?debug');
    await ev("localStorage.clear(); localStorage.setItem('snake-name', JSON.stringify('Ada')); 1");
    await b.go(site.url + '?debug', { settle: 0 });
    await ev('new Promise(r => __raf(() => __raf(r)))');
    await ev(`(() => {
      window.__autoRaf = false;
      window.__chatFolds = 0;
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function(k, v) { if (k === 'snake-chatter-open') __chatFolds++; return write.call(this, k, v); };
      window.__chatPowers = [];
      for (const n of ['leap', 'letGo']) { const f = SnakeEngine[n]; SnakeEngine[n] = (g, s) => { __chatPowers.push(n); return f(g, s); }; }
      return 1;
    })()`);
  };
  for (const k of ['Enter', ' ']) {
    const label = k === ' ' ? 'Space' : k;
    await loadReady();
    const tabbed = await findPanel(), before = await readPanel();
    check(tabbed && before.focus && before.visible && ['true', 'false'].includes(before.open) && before.state === 'ready' && before.news === 3,
      `Bark chatter, ${label}: Tab reaches the visible panel on a returning player's Ready screen`, JSON.stringify(before));
    await key(k);
    const once = await readPanel();
    check(once.open !== before.open && once.writes === before.writes + 1 && once.state === 'ready' && once.news === before.news && once.powers.length === 0,
      `Bark chatter, ${label}: folds or opens once, starts nothing and spends no notice`, JSON.stringify(once));
    await down(k); await down(k, true); await down(k, true); await up(k);
    const held = await readPanel();
    check(held.open === before.open && held.writes === before.writes + 2 && held.state === 'ready' && held.news === before.news && held.powers.length === 0,
      `Bark chatter, ${label}: another press reverses the fold, held repeats do nothing`, JSON.stringify(held));
  }
  // A separate, clean run makes the positive control independent of failures
  // above. The same state and storage observations must see a normal start.
  await loadReady();
  const readyControl = await readPanel();
  await ev("document.activeElement.blur(); 1");
  await key('Enter');
  const started = await readPanel();
  check(started.state === 'countdown' && started.news === readyControl.news - 1,
    'Away from Bark chatter, Enter still starts the countdown and spends one notice', JSON.stringify(started));
  for (const k of ['Enter', ' ']) {
    const label = k === ' ' ? 'Space' : k;
    await loadReady();
    await ev("document.activeElement.blur(); 1");
    await key('Enter');
    const tabbed = await findPanel(), before = await readPanel();
    check(tabbed && before.focus && before.visible && before.state === 'countdown' && before.news === 2,
      `Bark chatter, ${label}: Tab reaches the panel during countdown`, JSON.stringify(before));
    await key(k);
    const during = await readPanel();
    check(during.open !== before.open && during.writes === before.writes + 1 && during.state === 'countdown' && during.news === before.news && during.powers.length === before.powers.length,
      `Bark chatter, ${label}: toggles once without skipping the countdown`, JSON.stringify(during));
  }
  for (const k of ['Enter', ' ']) {
    const label = k === ' ' ? 'Space' : k;
    await loadReady();
    // Start for real, then advance just the game's frames through countdown.
    await ev("document.activeElement.blur(); 1");
    await key('Enter');
    const going = await ev(`(() => { for (let i = 0; i < 600 && SnakeDebug.state() !== 'running'; i++) SnakeDebug.frames(1, ${P}); return SnakeDebug.state(); })()`);
    const tabbed = await findPanel(), before = await readPanel();
    check(going === 'running' && tabbed && before.focus && before.visible && before.state === 'running',
      `Bark chatter, ${label}: Tab reaches the panel during play`, JSON.stringify(before));
    await key(k);
    const during = await readPanel();
    check(during.open !== before.open && during.writes === before.writes + 1 && during.state === 'running' && during.news === before.news && during.powers.length === before.powers.length,
      `Bark chatter, ${label}: toggles once in play without jump, let-go or restart`, JSON.stringify(during));
  }
  // The same power instrumentation is also exercised outside the panel,
  // in a fresh round even if a failing panel key paused the previous one.
  await loadReady();
  await ev("document.activeElement.blur(); 1");
  await key('Enter');
  await ev(`(() => { for (let i = 0; i < 600 && SnakeDebug.state() !== 'running'; i++) SnakeDebug.frames(1, ${P}); return SnakeDebug.state(); })()`);
  await ev("document.activeElement.blur(); 1");
  const jumpControl = await readPanel();
  await key(' ');
  const jumped = await readPanel();
  check(jumpControl.state === 'running' && jumped.powers.slice(jumpControl.powers.length).join() === 'leap,letGo',
    'Away from Bark chatter, the same power observer sees Space jump and let go', JSON.stringify(jumped.powers));
  // Space ownership follows the press, not the focus at its release.
  await loadReady();
  await ev("document.activeElement.blur(); 1");
  await key('Enter');
  await ev(`(() => { for (let i = 0; i < 600 && SnakeDebug.state() !== 'running'; i++) SnakeDebug.frames(1, ${P}); return SnakeDebug.state(); })()`);
  const heldPanel = await findPanel(), panelPress = await readPanel();
  await down(' ');
  // The panel is the last tab stop. Shift+Tab stays within the page rather
  // than triggering the game's separate window-blur nap.
  await b.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers: 8 });
  await b.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers: 8 });
  const awayHeld = await readPanel();
  await down(' ', true);
  await up(' ');
  const panelRelease = await readPanel();
  check(heldPanel && !awayHeld.focus && panelRelease.writes === panelPress.writes + 1 && panelRelease.powers.length === panelPress.powers.length,
    'Bark chatter, Space held across Tab: release and repeats still belong to the panel', JSON.stringify({ panelPress, panelRelease }));
  await ev("document.activeElement.blur(); 1");
  const afterOwned = await readPanel();
  await key(' ');
  const newPress = await readPanel();
  check(newPress.powers.slice(afterOwned.powers.length).join() === 'leap,letGo',
    'A fresh Space away from the panel after the owned release still jumps and lets go', JSON.stringify(newPress.powers));
  await loadReady();
  await ev("document.activeElement.blur(); 1");
  await key('Enter');
  await ev(`(() => { for (let i = 0; i < 600 && SnakeDebug.state() !== 'running'; i++) SnakeDebug.frames(1, ${P}); return SnakeDebug.state(); })()`);
  const gamePress = await readPanel();
  await down(' ');
  const reachedHeld = await findPanel();
  await down(' ', true);
  await up(' ');
  const gameRelease = await readPanel();
  check(reachedHeld && gameRelease.writes === gamePress.writes && gameRelease.powers.slice(gamePress.powers.length).join() === 'leap,letGo',
    'Game-owned Space released over Bark chatter still lets go without folding', JSON.stringify({ gamePress, gameRelease }));
  // A Shift chord is not Shift alone, even if the panel owns Space.
  await key('p');
  const reachedPaused = await findPanel(), paused = await readPanel();
  await down('ShiftLeft');
  await key(' ');
  await up('ShiftLeft');
  const afterChord = await readPanel();
  check(reachedPaused && paused.focus && paused.state === 'paused' && afterChord.state === 'paused' && afterChord.writes === paused.writes + 1,
    'Bark chatter, Shift and Space fold once without waking a napping game', JSON.stringify({ paused, afterChord }));
  await ev("localStorage.clear(); 1");
}
