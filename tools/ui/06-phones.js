// -------------------------------------------------------------- phones
for (const [w, h] of [[390, 844], [320, 640]]) {
  // A tap anywhere down the middle of a 44 px target must still find that rival,
  // including at the row boundary and next to the sticky buttons (#791).
  async function seatTargets(where) {
    const result = await ev(`(() => {
      const card = document.querySelector('.overlay .card');
      const seats = [...card.querySelectorAll('.seat')].filter(s => s.getClientRects().length);
      const heights = seats.map(s => {
        const t = s.querySelector('strong').getBoundingClientRect();
        const x = t.left + t.width / 2, y = t.top + t.height / 2;
        const hit = dy => document.elementFromPoint(x, y + dy)?.closest('.seat') === s;
        let above = 0, below = 0;
        while (above < 23 && hit(-above - 0.5)) above++;
        while (below < 23 && hit(below + 0.5)) below++;
        return above + below;
      });
      return { heights, over: card.scrollHeight - card.clientHeight };
    })()`);
    check(result.heights.length === 3 && Math.min(...result.heights) >= 44 && result.over <= 1,
      where + ': each rival has 44 px to tap and the card fits', JSON.stringify(result));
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
  p = await P();
  check(p.book && p.tab === 'guide', `phone ${w}: a tap on the guide’s door opens the guide`, p.tab);
  await tap(await at('#records-close'));
  p = await P();
  check(p.how === 'How to play', `phone ${w}: the start card has How to play`, p.how);
  // A finger finds them: a seat is tapped 6 px above it where the names have the room (a card 375 px wide or more: with two rows, a seat's reach would take the name above), a tag 1 px into the gap below it (nothing moved).
  const reach = await ev(`(() => { const s = document.querySelector('.opponents .seat'), t = document.querySelector('.scoreboard li'), rs = s.getBoundingClientRect(), rt = t.getBoundingClientRect(); return { seat: document.elementFromPoint(rs.left + rs.width / 2, rs.top - 6)?.closest('.seat') === s, tag: document.elementFromPoint(rt.left + rt.width / 2, rt.bottom + 1)?.closest('li') === t }; })()`);
  check(reach.tag && reach.seat === (w === 390), `phone ${w}: a tag is tapped 1 px under it${w === 390 ? ', a seat 6 px above it' : ''}`, JSON.stringify(reach));
  const ownSeats = sel => ev(`[...document.querySelectorAll(${JSON.stringify(sel)})].filter(s => s.getClientRects().length).filter(s => { const t = s.querySelector('strong').getBoundingClientRect(); return [0.2, 0.5, 0.8].some(f => document.elementFromPoint(t.left + t.width * f, t.top + t.height / 2)?.closest('.seat') !== s); }).map(s => s.textContent.trim()).join()`);
  // Measure the pins, keeping the deal in the same seats (#899). The mixed trio used to wrap on pinning (#900).
  const dealt = (await seated()).split(',');
  const short = ['vulture', 'joker', 'mason'], longest = ['capricious', 'desperado', 'metagamer'];
  const cardFit = () => ev(`(() => {
    const seats = [...document.querySelectorAll('.opponents .seat')];
    return { h: document.querySelector('.overlay .card').scrollHeight,
      rows: new Set(seats.map(s => Math.round(s.getBoundingClientRect().top))).size,
      names: seats.map(s => s.querySelector('strong').textContent).join(),
      pins: [...document.querySelectorAll('.opponents .unpin')].map(pin => pin.dataset.seat),
      kept: sessionStorage.getItem('snake-visit-lineup') };
  })()`);
  const metagamerBetween = ['capricious', 'metagamer', 'desperado'];
  const trios = [dealt, short, longest, ['capricious', 'desperado', 'joker']];
  // Vulture, Desperado and Mason wrapped on the third pin. Metagamer between
  // the other long names pushed the last seat under Play on the shortest board.
  if (w === 320) trios.push(['vulture', 'desperado', 'mason'], metagamerBetween);
  for (const keys of trios) {
    const where = `phone ${w}, ${keys === dealt ? 'dealt ' : ''}${keys.join(', ')}`;
    if (keys !== dealt) {
      await load(); // (removing the visit's key alone leaves the last pins in memory)
      await ev(`SnakeDebug.setup(${JSON.stringify(keys)}); 'ok'`);
      if (keys === metagamerBetween) await shortBoards('unpinned ' + keys.join(', '));
      await b.sleep(300);
    }
    const before = await cardFit();
    check(keys.length === 3 && await seated() === keys.join() && before.pins.length === 0, where + ': three seats, none pinned', JSON.stringify(before));
    await seatTargets(where);
    check(await ownSeats('.opponents .seat') === '', where + ': a tap on each name lands on its own seat', await ownSeats('.opponents .seat'));
    if (keys === longest) {
      const fit = await ev(`(() => { const c = document.querySelector('.overlay .card'); return { over: c.scrollHeight - c.clientHeight, steps: ['snug', 'snugger'].filter(k => c.classList.contains(k)).join() }; })()`);
      check(fit.over <= 1 && (w === 390 ? fit.steps === '' : fit.steps !== ''), `phone ${w}: the start card with the longest names fits its board${w === 390 ? ', nothing dropped' : ', its tip dropped'}`, JSON.stringify(fit));
    }
    for (const [i, key] of keys.entries()) {
      await tap(await at(`.opponents .seat[data-seat="${i}"] strong`));
      await ev(`document.querySelector('#picker:not([hidden]) .pick[data-key="${key}"]').click(); 'ok'`);
      const after = await cardFit();
      check(after.names === before.names && await seated() === keys.join() &&
        after.pins.join() === ['0', '0,1', '0,1,2'][i] && after.kept === JSON.stringify(keys.map((k, n) => n <= i ? k : null)),
        where + ': pinning ' + key + ' keeps each rival in its seat', JSON.stringify(after));
      check(after.h === before.h && after.rows === before.rows, where + ': pinning ' + key + ' keeps the same rows and card height', JSON.stringify({ before, after }));
    }
    await b.sleep(keys === dealt ? 600 : 300); // (the card just rebuilt: a tap only counts once it has settled)
    const pinned = await cardFit();
    check(pinned.pins.length === 3 && pinned.h === before.h && pinned.rows === before.rows && pinned.names === before.names,
      where + ': three seats pinned, the card no taller and its seats on as many rows', JSON.stringify({ before, pinned }));
    await seatTargets(where + ', pinned');
    check(await ownSeats('.opponents .seat') === '', where + ': a tap on each pinned name lands on its own seat', await ownSeats('.opponents .seat'));
    if (w === 320 && keys !== dealt) await shortBoards(`pinned ${keys.join(', ')}`);
    if (keys === dealt || keys === short) {
      if (w === 320 && keys === short) await b.sleep(300); // (back upright after shortBoards)
      const [px, py] = await at('.opponents .unpin[data-seat="1"]');
      await tap([px + 8, py]);
      const unpinned = await cardFit();
      check(unpinned.pins.join() === '0,2' && unpinned.kept === JSON.stringify([keys[0], null, keys[2]]), where + ': a tap just beside a pin unpins its seat', JSON.stringify(unpinned));
    }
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
  check(await ownSeats('#lobby-players .seat') === '', `phone ${w}: in the room, a tap on each name lands on its own seat`, await ownSeats('#lobby-players .seat'));
  if (w === 320) await shortBoards('host room');
  await load();
  await tap(await at('#how'));
  p = await P();
  check(p.book && p.tab === 'guide' && p.firstHead === 'The basics', `phone ${w}: How to play opens the guide on The basics`, p.firstHead);
  await tap(await at('#records-close'));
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
