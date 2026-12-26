// -------------------------------------------------------------- phones
for (const [w, h] of [[390, 844], [320, 640]]) {
  // A point lookup can differ from the target Chrome delivers a touch to. Keep both (#903).
  const points = `
    const name = el => el && (el.id ? '#' + el.id : [el.localName, ...el.classList].join('.'));
    const owner = el => ({ target: name(el), button: name(el?.closest('button')),
      dialog: name(el?.closest('[role=dialog]')), seat: el?.closest('.seat')?.dataset.seat });
    const context = () => ({ focus: name(document.activeElement), inert: document.querySelector('main').inert,
      dialogs: [...document.querySelectorAll('[role=dialog]:not([hidden])')].map(name) });
    const point = (x, y, selector, expected) => {
      const el = document.elementFromPoint(x, y);
      return { x, y, own: el?.closest(selector) === expected, ...owner(el) };
    };`;

  // Observe just the existing × tap. Read the card and where a tap on How would land together.
  const watchGuide = () => ev(`(() => {
    ${points}
    const events = [], listeners = new AbortController();
    const record = e => {
      const p = e.changedTouches?.[0] || e;
      events.push({ type: e.type, trusted: e.isTrusted, x: p.clientX, y: p.clientY, ...owner(e.target) });
    };
    for (const type of ['touchstart', 'touchend', 'touchcancel', 'click'])
      window.addEventListener(type, record, { capture: true, passive: true, signal: listeners.signal });
    const snapshot = () => {
      const { state, card, how, book, tab, firstHead, closeOn, focus } = __probe();
      const button = document.getElementById('how'), r = button.getBoundingClientRect();
      const howHit = point(r.x + r.width / 2, r.y + r.height / 2, 'button', button);
      return { state, card, how, book, tab, firstHead, closeOn, focus, howHit, picker: !document.getElementById('picker').hidden,
        inert: document.querySelector('main').inert, inCard: document.querySelector('#overlay .card').contains(document.activeElement),
        enabled: button.matches(':enabled') };
    };
    window.__guideReturn = () => {
      listeners.abort();
      delete window.__guideReturn;
      return { events, ...snapshot() };
    };
    return snapshot();
  })()`);
  const cardReturned = p => p.state === 'ready' && p.card && p.how === 'How to play' &&
    !p.book && !p.picker && !p.inert && p.inCard && p.enabled && p.howHit.own;
  async function closeGuide(what) {
    const requested = await at('#records-close');
    await tap(requested);
    const after = await ev('__guideReturn()');
    const clicks = after.events.filter(e => e.type === 'click' && e.trusted);
    const oneClose = clicks.length === 1 && clicks[0].button === '#records-close';
    check(oneClose && cardReturned(after), what, JSON.stringify({ requested, oneClose, ...after }));
  }

  // A tap anywhere down the middle of a 44 px target must still find that rival,
  // including at the row boundary and next to the sticky buttons (#791).
  async function seatTargets(where) {
    const result = await ev(`(() => {
      ${points}
      const card = document.querySelector('.overlay .card');
      const seats = [...card.querySelectorAll('.seat')].filter(s => s.getClientRects().length);
      const misses = [];
      const heights = seats.map(s => {
        const t = s.querySelector('strong').getBoundingClientRect();
        const x = t.left + t.width / 2, y = t.top + t.height / 2;
        const hit = dy => {
          const p = point(x, y + dy, '.seat', s);
          if (!p.own) misses.push({ name: s.textContent.trim(), ...p });
          return p.own;
        };
        let above = 0, below = 0;
        while (above < 23 && hit(-above - 0.5)) above++;
        while (below < 23 && hit(below + 0.5)) below++;
        return above + below;
      });
      return { heights, over: card.scrollHeight - card.clientHeight, misses, ...context() };
    })()`);
    const { heights, over } = result;
    const ok = heights.length === 3 && Math.min(...heights) >= 44 && over <= 1;
    check(ok, where + ': each rival has 44 px to tap and the card fits', JSON.stringify(ok ? { heights, over } : result));
  }

  // The shortest boards, upright with the browser bars showing, then sideways.
  async function shortBoards(where) {
    for (const [width, height] of [[320, 440], [375, 440], [568, 320]]) {
      await b.viewport(width, height, { scale: 2, mobile: true });
      await b.sleep(300);
      await seatTargets(`phone ${width}x${height}, ${where}`);
    }
    await b.viewport(w, h, { scale: 2, mobile: true });
  }

  await b.viewport(w, h, { scale: 2, mobile: true });
  await load();
  const row = await ev(headerRows), named = w >= 371;
  check(row.rows.join(' / ') === 'title Score Best / pause music mute guide-open records-open fullscreen' && row.guide === named && !row.trophy && !row.sideways,
    `phone ${w}: the title with Score and Best, then the six buttons on a row of their own, the guide’s door beside the trophy (${named ? 'by its name' : 'its open book'}), the full screen last`, JSON.stringify(row));
  await ev(grow);
  const row1000 = await ev(headerRows);
  check(row1000.rows.join(' / ') === row.rows.join(' / ') && row1000.height === row.height, `phone ${w}: with Score and Best at 1000, the header keeps its rows`, JSON.stringify(row1000));
  await load();
  await tap(await at('#guide-open'));
  p = await watchGuide();
  check(p.book && p.tab === 'guide', `phone ${w}: a tap on the guide’s door opens the guide`, JSON.stringify(p));
  check(!cardReturned(p), `phone ${w}: the open guide still covers the start card`, JSON.stringify(p));
  await closeGuide(`phone ${w}: the start card has How to play`);
  // A finger finds them: a seat is tapped 6 px above it where the names have the room (a card 375 px wide or more: with two rows, a seat's reach would take the name above), a tag 1 px into the gap below it (nothing moved).
  const reach = await ev(`(() => {
    ${points}
    const s = document.querySelector('.opponents .seat'), t = document.querySelector('.scoreboard li');
    const rs = s.getBoundingClientRect(), rt = t.getBoundingClientRect();
    const above = point(rs.left + rs.width / 2, rs.top - 6, '.seat', s);
    const below = point(rt.left + rt.width / 2, rt.bottom + 1, 'li', t);
    return { seat: above.own, tag: below.own, above, below, ...context() };
  })()`);
  check(reach.tag && reach.seat === (w === 390), `phone ${w}: a tag is tapped 1 px under it${w === 390 ? ', a seat 6 px above it' : ''}`, JSON.stringify(reach));
  const ownSeats = sel => ev(`(() => {
    ${points}
    const seats = [...document.querySelectorAll(${JSON.stringify(sel)})].filter(s => s.getClientRects().length);
    const misses = [];
    for (const s of seats) {
      const t = s.querySelector('strong').getBoundingClientRect();
      for (const f of [0.2, 0.5, 0.8]) {
        const p = point(t.left + t.width * f, t.top + t.height / 2, '.seat', s);
        if (!p.own) misses.push({ name: s.textContent.trim(), ...p });
      }
    }
    return seats.length === 3 && !misses.length ? '' : JSON.stringify({ seats: seats.length, misses, ...context() });
  })()`);
  // Three picked rivals, each pinned: the pins take next to no room (the card no taller), and a tap beside one still unpins it.
  const cardFit = () => ev(`(() => { const c = document.querySelector('.overlay .card'); return { h: c.scrollHeight, rows: new Set([...document.querySelectorAll('.opponents .seat')].map(s => Math.round(s.getBoundingClientRect().top))).size }; })()`);
  const unpinned = await cardFit();
  await ev(`for (const [i, k] of [[0, 'vulture'], [1, 'joker'], [2, 'mason']]) { document.querySelector('.seat[data-seat="' + i + '"]').click(); document.querySelector('#picker .pick[data-key="' + k + '"]').click(); } 'ok'`);
  const pinned = await cardFit();
  check(await ev(`document.querySelectorAll('.opponents .unpin').length`) === 3 && pinned.h === unpinned.h && pinned.rows === unpinned.rows, `phone ${w}: three seats pinned, the card no taller and its seats on as many rows`, JSON.stringify({ unpinned, pinned }));
  await b.sleep(600); // (the card just rebuilt: a tap only counts once it has settled)
  await seatTargets(`phone ${w}, pinned`);
  const [px, py] = await at('.opponents .unpin[data-seat="1"]');
  await tap([px + 8, py]);
  check(await ev(`document.querySelectorAll('.opponents .unpin').length + ':' + sessionStorage.getItem('snake-visit-lineup')`) === '2:["vulture",null,"mason"]', `phone ${w}: a tap just beside a pin unpins its seat`);
  await ev(`sessionStorage.clear(); 'ok'`);
  await load();
  // The longest names, wrapped onto two rows: the start card still fits its board (the tip goes first, then its lines sit closer).
  await ev(`SnakeDebug.setup(['capricious', 'desperado', 'metagamer']); 'ok'`);
  await b.sleep(300);
  await seatTargets(`phone ${w}, longest names`);
  const fit = await ev(`(() => { const c = document.querySelector('.overlay .card'); return { over: c.scrollHeight - c.clientHeight, steps: ['snug', 'snugger'].filter(k => c.classList.contains(k)).join() }; })()`);
  check(fit.over <= 1 && (w === 390 ? fit.steps === '' : fit.steps !== ''), `phone ${w}: the start card with the longest names fits its board${w === 390 ? ', nothing dropped' : ', its tip dropped'}`, JSON.stringify(fit));
  const longMisses = await ownSeats('.opponents .seat');
  check(longMisses === '', `phone ${w}: with the longest names, a tap on each name lands on its own seat`, longMisses);
  // Compare the same three names before and after pinning, on one row and two.
  for (const keys of [['vulture', 'joker', 'mason'], ['capricious', 'desperado', 'metagamer']]) {
    await ev(`SnakeDebug.setup(${JSON.stringify(keys)}); 'ok'`);
    await b.sleep(300);
    const before = await cardFit();
    await ev(`for (const [i, k] of ${JSON.stringify(keys)}.entries()) {
      document.querySelector('.opponents .seat[data-seat="' + i + '"]').click();
      document.querySelector('#picker .pick[data-key="' + k + '"]').click();
    } 'ok'`);
    await b.sleep(300);
    const after = await cardFit();
    check(await ev(`document.querySelectorAll('.opponents .unpin').length`) === 3 && after.h === before.h && after.rows === before.rows,
      `phone ${w}: pinning ${keys.join(', ')} keeps the same rows and card height`, JSON.stringify({ before, after }));
    await seatTargets(`phone ${w}, pinned ${keys.join(', ')}`);
    if (w === 320) await shortBoards(`pinned ${keys.join(', ')}`);
    await ev(`sessionStorage.removeItem('snake-visit-lineup'); 'ok'`);
  }
  await load();
  // The room the host opens (a stand-in for the network): its four seats in a row of names, the card within its board.
  await ev(`SnakeDebug.setup(['capricious', 'desperado', 'metagamer']); SnakeNet.host = async () => ({ code: 'MOSSY', send() {}, broadcast() {}, admit() {}, quietFor: () => 0, rtt: () => 0, drop() {}, close() {} }); document.getElementById('friends').click(); 'ok'`);
  await b.sleep(300);
  await ev(`document.getElementById('start').click(); 'ok'`);
  await wait(`!document.getElementById('lobby-players').hidden`);
  await b.sleep(300); // (measure at full size after the card rises)
  await seatTargets(`phone ${w}, host room`);
  check(await ev(`document.querySelector('#lobby-status[role="status"]:empty')?.getClientRects().length === 1`),
    `phone ${w}: the room's status is rendered before its first announcement`);
  const room = await ev(`(() => { const c = document.querySelector('.overlay .card'); return { over: c.scrollHeight - c.clientHeight, seats: document.querySelectorAll('#lobby-players li').length }; })()`);
  check(room.over <= 1 && room.seats === 4, `phone ${w}: the room's card, four seats, fits its board`, JSON.stringify(room));
  const roomMisses = await ownSeats('#lobby-players .seat');
  check(roomMisses === '', `phone ${w}: in the room, a tap on each name lands on its own seat`, roomMisses);
  if (w === 320) await shortBoards('host room');
  await load();
  await tap(await at('#how'));
  p = await watchGuide();
  check(p.book && p.tab === 'guide' && p.firstHead === 'The basics', `phone ${w}: How to play opens the guide on The basics`, JSON.stringify(p));
  await closeGuide(`phone ${w}: closing the guide from How to play returns to the start card`);
  await fresh(['ouroboros', 'metagamer', 'gobbler']);
  await tap(await at('#pause'));
  await b.sleep(300);
  const pn = await P();
  await tap(await tagAt('Ouroboros'));
  p = await P();
  check(p.note.startsWith('Ouroboros') && !p.text, `phone ${w}: a tap on a tag puts its note on the napping card`, p.note.slice(0, 30));
  await b.sleep(4000);
  p = await P();
  check(p.note.startsWith('Ouroboros'), `phone ${w}: still there 4 s later`);
  await tap(await at('#overlay-title'));
  p = await P();
  check(!p.note && p.text === pn.text && p.state === 'paused', `phone ${w}: a tap on the card closes it, and doesn’t wake`);
  await tap(await tagAt('Ouroboros'));
  await tap(await at('#note-close'));
  p = await P();
  check(!p.note && p.state === 'paused', `phone ${w}: its × closes it`);
  await tap(await tagAt('Ouroboros'));
  await tap(await at('#start'));
  p = await P();
  check(!p.note && p.state !== 'paused', `phone ${w}: Wake up wakes, and the note goes with the card`, p.state);
  // (a round that ends behind your death's card shows the round's end instead, with no Watch button and no banner: the try is made again)
  const dead = await onYourDeathCard(['ouroboros', 'metagamer', 'gobbler'], '', async () => {
    await tap(await tagAt('Gobbler'));
    const noted = await P();
    await tap(await at('#watch'));
    await tap(await tagAt('Metagamer'));
    return { noted, banner: await P() };
  });
  if (dead) {
    check(dead.noted.note.startsWith('Gobbler'), `phone ${w}: your death’s card takes a note`, dead.noted.note.slice(0, 30));
    check(dead.banner.kind === 'note' && dead.banner.toast.startsWith('Metagamer'), `phone ${w}: watching, a tap on a tag is a banner`, dead.banner.toast);
  } else check(false, `phone ${w}: the round ended behind your death’s card in all 3 rounds, so its note and the banner were not checked`, `now ${(await P()).state}: ${(await P()).title}`);
  await fresh(['ouroboros', 'metagamer', 'gobbler']);
  await ev(fire);
  await wait(`cardUp() && !you().alive`);
  await b.sleep(900);
  await tap(await at('#how'));
  p = await P();
  check(p.book && p.spot === 'fire' && p.spotIn && p.closeOn, `phone ${w}: burned up, the card’s link opens the guide at Fire, lit and in view, its × on the screen`, `${p.spot} / in view: ${p.spotIn} / scrolled ${p.pageTop} / ×: ${p.closeOn}`);
  await tap(await at('#records-close'));
  p = await P();
  check(!p.book, `phone ${w}: a tap on the book’s × closes it`);
}
// A small phone on its side (568x320): the friends card's code row, Join and all, within the card.
await b.viewport(568, 320, { scale: 2, mobile: true });
await load();
await ev(`document.getElementById('friends').click(); 'ok'`);
await b.sleep(300);
const joinRow = await ev(`(() => { const c = document.querySelector('.overlay .card').getBoundingClientRect(), j = document.querySelector('#lobby-join button').getBoundingClientRect(); return { over: Math.round(j.right - c.right) }; })()`);
check(joinRow.over < 0, 'phone 568 on its side: the friends card’s Join button sits within the card', JSON.stringify(joinRow));
await load();
