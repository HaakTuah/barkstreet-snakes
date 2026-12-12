// #763: even if the last game script is slow, Play waits for the board and early inputs do nothing.
// The script's load event gives us the gap before the next one runs, without racing a timer.
{
  const probe = await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `
    document.addEventListener('load', e => {
      if (e.target.getAttribute?.('src') !== 'game/book.js') return;
      const play = document.getElementById('start'), board = document.getElementById('game');
      window.beforeBoard = play.disabled && !play.getClientRects().length && document.getElementById('overlay-text').textContent.trim() !== '';
      for (const key of ['Enter', 'ArrowUp', 'g']) document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      for (const [type, clientX] of [['touchstart', 20], ['touchmove', 120], ['touchend', 120]]) {
        const touch = new Touch({ identifier: 1, target: board, clientX });
        board.dispatchEvent(new TouchEvent(type, { bubbles: true, changedTouches: [touch] }));
      }
      play.click();
      document.getElementById('guide-open').click();
      document.getElementById('mute').click();
      window.dispatchEvent(new Event('blur'));
    }, true);` });
  await load();
  await b.send('Page.removeScriptToEvaluateOnNewDocument', probe);
  check(await ev(`[...document.querySelectorAll('script[src]')].every(s => s.defer && !s.async && !s.type)`),
    'the browser can fetch the game scripts together and runs them in order');
  check(await ev(`window.beforeBoard && !vis(document.getElementById('records')) && SnakeDebug.state() === 'ready'`) && !b.errors.length,
    'the loading card offers no Play yet, and early keys, taps and blur leave the game ready');
  check(await ev(`(() => {
    const play = document.getElementById('start');
    if (!vis(play) || play.textContent !== 'Play') return false;
    play.click();
    return SnakeDebug.state() === 'countdown';
  })()`), 'Play works when the start card appears');
}
