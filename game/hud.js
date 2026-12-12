// The game controller (see game/core.js): the HUD, the scoreboard and its tags, and the steering hint.

// ------------------------------------------------------------- the HUD

// Each snake's tag (dot, name, length, hunger bar). Values are written only
// when they change.
function buildTags() {
  tagsEl.textContent = '';
  for (const s of theGame.snakes) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="dot"></span>${s.persona ? '<button class="name" type="button"></button>' : '<span class="name"></span>'}<span class="sr-only"></span><span class="pow" aria-hidden="true" hidden></span><span class="len"></span><span class="hunger"><i></i></span>`;
    li.querySelector('.name').textContent = isMe(s) ? 'You' : s.name;
    li.title = s.persona ? `${s.name}: ${s.persona.blurb}` : isMe(s) ? 'You' : `${s.name}, a friend`;
    if (s.persona) li.dataset.blurb = `${s.name}: ${s.persona.blurb}`; // tapped (phones have no tooltips), or its name pressed with a key, it says how it plays
    const nameBtn = li.querySelector('button.name');
    if (nameBtn) { nameBtn.setAttribute('aria-expanded', 'false'); nameBtn.setAttribute('aria-controls', 'rival-note'); } // (its note, on the card)
    if (s.personaKey === 'capricious') li.querySelector('.dot').dataset.ring = ''; // its pink ring, as on the board
    const mark = Render.markOf(s.color);
    if (s.isPlayer && mark) li.querySelector('.dot').dataset.mark = mark;
    tagsEl.append(li);
    s.tag = { li, dot: li.querySelector('.dot'), state: li.querySelector('.sr-only'), len: li.querySelector('.len'), bar: li.querySelector('.hunger i'), pow: li.querySelector('.pow'), last: {} };
  }
}

// A snake's note, asked for from its tag (a click, a tap, or Enter on its
// name): how a rival plays and what it holds now, or your own powers. On a
// card (napping, your death's, the round's end, the start) it stands in
// for the card's words, under the rival's dot and name, until you're done
// with it: its tag again, its ×, Esc, a click or tap anywhere but a
// button, or the card going; another tag swaps it. Watching a round (no card up),
// it's a banner, up as long as it takes to read. While you're playing, or
// in a countdown, a tag says nothing (your eyes belong on the log; on a
// desktop, its tooltip still does).
const noteEl = $('rival-note'), noteDot = noteEl.querySelector('.dot'), noteWho = noteEl.querySelector('strong');
const noteHow = noteEl.querySelector('.how'), noteNow = noteEl.querySelector('.now'), cardEl = overlay.querySelector('.card');
let noted = null, bannered = null, noteShutAt = -1e9; // (whose note is on the card; whose is the banner; when a note last closed: the tap that closes one on a napping card doesn't wake it too)
tagsEl.addEventListener('click', e => {
  const li = e.target.closest?.('li'), s = li && theGame.snakes.find(o => o.tag?.li === li);
  if (!s || !(s.persona || isMe(s)) || state === 'countdown' || state === 'lobby') return;
  if (overlay.classList.contains('hidden')) {
    if (state !== 'running' || playerAlive()) return; // (playing: nothing)
    if (bannered === s && !toastEl.hidden && toastEl.dataset.kind === 'note') { bannered = null; return hideToast(true); } // (its tag again)
    const line = noteLine(s);
    bannered = s;
    toastEl.style.setProperty('--edge', isMe(s) ? Render.colorOf(s) : s.persona.ink || s.color);
    return toast(line, Math.min(TUNE.NOTE_MAX_MS, Math.max(TUNE.NOTE_MIN_MS, TUNE.NOTE_FIND_MS + line.length * TUNE.NOTE_CHAR_MS)), 'note', 'asked');
  }
  if (noted === s) return closeNote();
  openNote(s);
});
const youWords = s => s.alive ? yourPowerWords(s) : 'You’re out of this round.'; // (your powers, while you have a round to use them in)
// What the note says about them, and what changes as the round goes on.
const nowWords = s => {
  if (isMe(s)) return { how: youWords(s), extra: '' };
  let how = s.persona.blurb, extra = '';
  // Its tag has already been tapped. Give the habits up front.
  if (s.personaKey === 'wildcard') {
    if (!s.alive || !s.memory.mix) how = 'Draws two or three habits each round. Its first boast gives one away.';
    else {
      const words = { hungry: 'grabs food', reckless: 'takes risks', hunter: 'hunts', coward: 'keeps away', wallHugger: 'hugs walls',
        territorial: 'guards a home', tailRider: 'rides tails', showOff: 'dashes more often' };
      const list = s.memory.mix.map(t => words[t]), last = list.pop();
      how = `This round: ${list.join(', ')} and ${last}.`;
    }
  }
  if (s.alive) {
    if (s.personaKey === 'capricious' && s.memory.mood) extra = ` Doing its best ${CAST[s.memory.mood].name} now.`;
    const model = s.personaKey === 'copycat' && theGame.snakes.find(o => o.id === s.memory.modelId && o.alive);
    if (model) extra = ` Copying ${isMe(model) ? 'you' : model.name}${s.memory.style ? `, playing as ${CAST[s.memory.style].name} does` : ''}.`; // (the style it reads from how its model plays: see styleOf in ai/moods.js)
  }
  return { how, extra };
};
// The note in a line (a banner, and what a screen reader hears).
const noteLine = s => {
  const { how, extra } = nowWords(s);
  return isMe(s) ? how : `${s.name}: ${how}${extra}${powerWords(s)}`;
};
function openNote(s) {
  closeNote();
  noted = s;
  noteEl.style.setProperty('--edge', isMe(s) ? Render.colorOf(s) : s.persona.ink || s.color);
  noteDot.style.background = dotColor(s);
  noteWho.textContent = isMe(s) ? 'You' : s.name;
  noteNowFor(s);
  noteEl.hidden = false;
  cardEl.classList.add('noting');
  s.tag.li.classList.add('noted');
  s.tag.li.querySelector('button.name')?.setAttribute('aria-expanded', 'true');
  say(noteLine(s));
}
// What it holds now (kept up to date while the note's up: on your death's
// card the round goes on).
function noteNowFor(s) {
  const { how, extra } = nowWords(s);
  const now = isMe(s) ? '' : !s.alive ? 'Out of this round.' : (extra + powerWords(s)).trim();
  if (noteNow.textContent !== now) noteNow.textContent = now;
  if (noteNow.hidden !== !now) noteNow.hidden = !now; // (written only when it changes: this runs with the HUD)
  if (noteHow.textContent !== how) noteHow.textContent = how;
}
// The card's own words again. Focus on its × isn't lost with it: from the
// keyboard (byKey) it goes back to the name the note was asked for from,
// else to the card.
function closeNote(byKey = false) {
  if (!noted) return;
  const name = noted.tag?.li.querySelector('button.name'), inside = noteEl.contains(document.activeElement);
  noted.tag?.li.classList.remove('noted');
  name?.setAttribute('aria-expanded', 'false');
  noted = null;
  noteShutAt = performance.now();
  noteEl.hidden = true;
  cardEl.classList.remove('noting');
  if (!inside) return;
  const to = byKey && name || cardEl;
  to.focus({ preventScroll: true });
  if (to === name) tabbed = name; // (back as if Tabbed to: Enter there opens it again, rather than asking to start over)
}
$('note-close').addEventListener('click', e => closeNote(e.detail === 0));
document.addEventListener('pointerdown', e => { if (noted && !e.target.closest?.('#scoreboard, button, input, label, a, #records, #picker')) closeNote(); });

// A start card whose rivals' names wrap onto a second row can outgrow a
// small board (a 320 px phone, or one held sideways), and its buttons, held
// at the bottom, then cover a name or the tip under them. It makes room in
// steps: first the tip goes (each name's dotted line still says it's a
// button), then the card's lines sit closer. The steering hint always stays.
// Checked when the names or the window change, never because of its own steps.
let fitFor = '';
function fitStartCard() {
  const seen = !opponentsEl.hidden && opponentsEl.offsetHeight > 0, sig = seen ? `${opponentsEl.textContent}|${innerWidth}x${innerHeight}` : '';
  if (sig === fitFor) return;
  fitFor = sig;
  cardEl.classList.remove('snug', 'snugger');
  if (!seen) return;
  for (const step of ['snug', 'snugger']) {
    if (cardEl.scrollHeight <= cardEl.clientHeight + 1) break;
    cardEl.classList.add(step);
  }
}
new ResizeObserver(fitStartCard).observe(opponentsEl);
addEventListener('resize', fitStartCard);

// What the chips mean, in words (phones have no tooltips).
function yourPowerWords(s) {
  const how = (left, gold) => gold ? `${gold} golden` : left === 0 ? 'ready' : 'resting';
  return `${touchFirst ? 'A tap' : 'Space or a click'} jumps: ${how(Engine.leapIn(theGame, s), s.leaps)}. ${touchFirst ? 'A swipe ahead' : 'E, Shift, right-click or the key ahead'} dashes: ${how(Engine.flashIn(theGame, s), s.dashes)}.`;
}
// Golden powers held, as words: ['2 golden jumps', '1 golden flash'].
const goldWords = s => [s.leaps > 0 && `${s.leaps} golden jump${s.leaps === 1 ? '' : 's'}`, s.dashes > 0 && `${s.dashes} golden dash${s.dashes === 1 ? '' : 'es'}`].filter(Boolean);
const powerWords = s => { const held = goldWords(s); return (held.length ? ` Holding ${held.join(' and ')}.` : '') + (s.wrapUntil > theGame.time ? ' The edges wrap for it.' : ''); };

// The round's food season (2i), kept in sight after its banner: a lean or plentiful round has its mark under the
// board, the picture of its Field guide row, and a normal one has none (nor does any round before its Go).
let seasonShown = '';
function showSeason() {
  const kind = theGame.went && FLAVOR.seasonMark[theGame.season] ? theGame.season : '';
  if (kind === seasonShown) return;
  seasonShown = kind;
  seasonEl.hidden = !kind;
  seasonEl.title = kind && FLAVOR.seasonMark[kind];
  seasonEl.setAttribute('aria-label', seasonEl.title);
  seasonEl.replaceChildren(...(kind ? [guidePic(kind, Math.round(26 * (window.devicePixelRatio || 1)))] : []));
  fitColumn(); // (the row under the board has a mark more, or one less)
}

function updateHud(force = false) {
  showSeason();
  const score = player()?.eaten ?? 0;
  if (force || scoreEl.textContent !== String(score)) scoreEl.textContent = score;
  // Best follows your score live once you pass it (it's saved when your round ends).
  const shownBest = Math.max(best, score);
  if (force || bestEl.textContent !== String(shownBest)) {
    if (!force && score > best && !theGame.passedBest) { theGame.passedBest = true; bump(bestEl); }
    bestEl.textContent = shownBest;
  }
  // The leader (the longest snake, if one is longest) wears a crown.
  let lead = null, top = 0;
  for (const s of theGame.snakes) {
    if (!s.alive) continue;
    if (s.body.length > top) { top = s.body.length; lead = s; } else if (s.body.length === top) lead = null;
  }
  for (const s of theGame.snakes) {
    const t = s.tag, last = t.last;
    const dot = dotColor(s);
    const leading = s === lead;
    const len = s.alive ? String(s.body.length) : 'out';
    const left = s.alive ? Engine.hungerLeft(theGame, s) : 0;
    const full = s.alive ? Math.max(0, Math.min(1, left / (s.mealMs || TUNE.HUNGER_MS))) : 0; // (against the last meal: full after any, though one in a lean season lasts less)
    const bar = Math.round(full * 100);
    const starving = s.alive && Engine.hungerWarning(theGame, s) < 1; // (in the warning, as the toast and the growl have it)
    if (force || last.dot !== dot) { t.dot.style.background = dot; last.dot = dot; }
    if (force || last.len !== len) {
      t.len.textContent = len;
      if (!force && s.alive && last.len !== undefined) bump(t.len, TAG_BUMP);
      last.len = len;
    }
    // Powers, in words for screen readers (the chips themselves are hidden from them).
    const holds = !s.alive ? '' : goldWords(s).map(w => `, ${w}`).join('');
    const said = !s.alive ? ', ' : `${starving ? ', starving' : ''}${leading ? ', in the lead' : ''}${holds}${s.wrapUntil > theGame.time ? `, the edges wrap for ${isMe(s) ? 'you' : s.persona ? 'it' : 'them'}` : ''}, length `; // (for screen readers)
    if (force || last.said !== said) { t.state.textContent = said; last.said = said; }
    if (force || last.bar !== bar) { t.bar.style.transform = `scaleX(${bar / 100})`; last.bar = bar; }
    if (force || last.alive !== s.alive) {
      t.li.classList.toggle('dead', !s.alive);
      if (!force && !s.alive) knock(t.li);
      last.alive = s.alive;
    }
    if (force || last.leading !== leading) {
      t.li.classList.toggle('leader', leading);
      if (!force && leading) bump(t.li, CROWNED);
      last.leading = leading;
    }
    if (force || last.starving !== starving) { t.li.classList.toggle('starving', starving); last.starving = starving; }
    // Powers: a chip each, an ink icon and a count. Golden jumps (sky) and
    // golden flashes (ember) are Honey chips with the count held; the edges
    // wrapping, a loop and the seconds left in a Honey line. Your own tag
    // always shows your jump and your flash, each filling in its colour as
    // it rests and solid when it's ready.
    const mine = isMe(s) && s.alive;
    const wrapS = s.alive && s.wrapUntil > theGame.time ? Math.ceil((s.wrapUntil - theGame.time) / 1000) : 0;
    const jump = s.alive && (mine || s.leaps > 0), flash = s.alive && (mine || s.dashes > 0);
    const pow = jump || flash || wrapS ? `${jump ? s.leaps : '-'}|${flash ? s.dashes : '-'}|${wrapS}` : '';
    if (force || last.pow !== pow) {
      t.pow.innerHTML = (jump ? chip('jump', s.leaps, s) : '') + (flash ? chip('flash', s.dashes, s) : '') + (wrapS ? chip('wrap', wrapS, s) : '');
      t.pow.hidden = !pow;
      t.jump = t.pow.querySelector('.jump');
      t.flash = t.pow.querySelector('.flash');
      last.pow = pow;
      last.jump = last.flash = null; // (new chips: their rests are written afresh)
    }
    if (mine) {
      rest(t, 'jump', Engine.leapIn(theGame, s), TUNE.JUMP_STAMINA_MS, s.leaps);
      rest(t, 'flash', Engine.flashIn(theGame, s), TUNE.DASH_STAMINA_MS, s.dashes);
    }
    // Your stamina back up to a plain power: a flick round your head and a
    // tick (the jump's, or the flash's), unless you're holding golden ones.
    const jumpBack = mine && Engine.leapIn(theGame, s) === 0;
    const flashBack = mine && Engine.flashIn(theGame, s) === 0;
    if (!force && jumpBack && last.jumpBack === false && !s.leaps) { Render.ready(s, 'jump'); Sound.play('ready'); }
    if (!force && flashBack && last.flashBack === false && !s.dashes) { Render.ready(s, 'flash'); Sound.play('flashReady'); }
    last.jumpBack = jumpBack; last.flashBack = flashBack;
  }
  if (noted) noteNowFor(noted); // (a note on the card keeps up: your death's card has the round going on behind it)
}

// A power's chip (jump, flash or wrap): its icon and a count (golden ones
// held; the wrap's seconds left).
function chip(kind, n, s) {
  const gold = kind !== 'wrap' && n > 0;
  const title = kind === 'wrap' ? `The edges wrap round for ${isMe(s) ? 'you' : s.persona ? 'it' : 'them'}`
    : gold ? (kind === 'jump' ? 'Golden jumps: long ones, free' : 'Golden dashes: three cells at once') : '';
  return `<span class="chip ${kind}${gold ? ' gold' : ''}${isMe(s) ? ' mine' : ''}"${title ? ` title="${title}"` : ''}>${POW_ICON[kind]}${n ? `<b>${n}</b>` : ''}</span>`;
}
// Your own chip's rest: filling in tenths as the stamina comes back to its
// share (a write a few times a second, not every frame), solid when ready.
function rest(t, kind, left, full, gold) {
  const el = t[kind];
  if (!el) return;
  const now = gold ? 'gold' : left === 0 ? 'ready' : Math.floor((1 - left / full) * 10) * 10;
  if (t.last[kind] === now) return;
  t.last[kind] = now;
  el.classList.toggle('ready', now === 'ready');
  if (typeof now === 'number') el.style.setProperty('--fill', `${now}%`);
  if (!gold) el.title = `Your ${kind === 'flash' ? 'dash' : kind}${now === 'ready' ? ' is ready' : ' is resting'} (${kind === 'jump' ? (touchFirst ? 'tap' : 'Space or a click') : touchFirst ? 'swipe ahead' : 'E, Shift, right-click or the key ahead'})`;
}

// The chips' icons: small inline drawings in ink (no fallback-font glyphs).
// A jump arcs over; a flash is a streak with chevrons; the wrap, a loop.
const POW_ICON = {
  jump: '<svg viewBox="0 0 12 12"><path d="M1.5 10.5C2.5 3 9 2.5 10.5 9.5"/><path d="M8.2 8.4l2.3 1.4.8-2.5"/></svg>',
  flash: '<svg viewBox="0 0 12 12"><path d="M2 2.5 5.5 6 2 9.5M6.5 2.5 10 6l-3.5 3.5"/></svg>',
  wrap: '<svg viewBox="0 0 12 12"><path d="M10 6.5a4 4 0 1 1-1.4-3"/><path d="M9.2 1.4l-.4 2.3-2.3-.3"/></svg>',
};

// The scoreboard dot: the snake's current color,
// the flag for Wildcard, two-tone for Joker, veined marble for Mason, Mute's
// mood, Vulture's pink head (black would vanish), and Copycat's party pin.
const PERSONA_DOTS = {
  wildcard: 'linear-gradient(135deg, #3c3b6e 0 42%, #b22234 42% 56%, #fff 56% 70%, #b22234 70% 84%, #fff 84%)',
  joker: 'linear-gradient(90deg, #a21caf 50%, #f59e0b 50%)',
  mason: 'radial-gradient(circle at 68% 30%, #b05c68 0 14%, transparent 15%), radial-gradient(circle at 10% 115%, transparent 0 55%, #8a94a6 56% 66%, transparent 67%), #f1ece2', // (marble: a curl of grey vein and a rose fleck, no stripe straight across)
  ghost: 'radial-gradient(circle at 35% 35%, #f8fafc, #b8c4d4)', // (pale, but not an empty ring)
  star: 'radial-gradient(circle at 50% 50%, #f9c22e 0 28%, transparent 30%), conic-gradient(#ef4444, #f97316, #facc15, #22c55e, #3b82f6, #6366f1, #a855f7, #ef4444)', // (a rainbow round its sunflower star)
};
// Copycat's dot is the flag's red with a small yellow star, its party pin,
// whoever it's copying (its head keeps the pin, and a red rim round half its red): it keeps
// it apart from the cast's other reds, Sniper's, Colonist's and Wildcard's.
PERSONA_DOTS.copycat = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 10 10\'%3E%3Cpath d=\'M5 1.5L5.82 3.87L8.33 3.92L6.33 5.43L7.06 7.83L5 6.4L2.94 7.83L3.67 5.43L1.67 3.92L4.18 3.87z\' fill=\'%23ffde00\'/%3E%3C/svg%3E") center / 100% no-repeat, #de2910';
function dotColor(s) {
  if (s.personaKey === 'mute') return Render.colorOf(s); // (its mood, as it changes)
  return PERSONA_DOTS[s.personaKey] || s.persona?.ink || Render.colorOf(s);
}
// The same dots in the Hall of Fame and Your story, by a rival's name.
const dotByName = name => { for (const k in CAST) if (CAST[k].name === name) return PERSONA_DOTS[k] || null; return null; };

// Pause, mute and speed controls: shown and labelled for the current state.
function updateControls() {
  const canPause = !online && (state === 'running' || state === 'paused' || state === 'countdown');
  pauseBtn.disabled = !canPause;
  pauseBtn.setAttribute('aria-label', state === 'paused' ? 'Wake up' : 'Nap (pause)');
  pauseBtn.title = state === 'paused' ? 'Wake up (P)' : 'Nap (P)';
  pauseBtn.dataset.paused = String(state === 'paused');
  // (Watching, the speed can be set during the countdown too.)
  speedEl.hidden = !(spectating() && !online && (canPause || state === 'countdown'));
  for (const b of speedEl.querySelectorAll('button')) b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === speed));
  // Pressed means off (the icon gets its slash); the names stay put.
  muteBtn.setAttribute('aria-pressed', String(Sound.isMuted()));
  musicBtn.setAttribute('aria-pressed', String(!Sound.isMusicOn()));
  musicBtn.disabled = Sound.isMuted();
  voicesBtn.setAttribute('aria-checked', String(Sound.isVoicesOn()));
  voicesBtn.firstElementChild.textContent = Sound.isVoicesOn() ? 'On' : 'Off'; // (the state is aria-checked: the word is for eyes)
  voicesBtn.disabled = Sound.isMuted();
  // During a round the page holds still under your fingers (see the swipes).
  document.documentElement.classList.toggle('playing', (state === 'running' || state === 'countdown') && playerAlive());
  document.documentElement.classList.toggle('in-round', state === 'running' || state === 'countdown');
  document.documentElement.classList.toggle('frenzy', (state === 'running' || state === 'paused') && !!theGame && Engine.suddenDeath(theGame)); // (entry 6: the sky dims through the frenzy; set as it starts by the news)
  if (helpEl) updateHelp(); // (watching or playing: the help says what you can do)
  fitColumn(); // (on its side, watching: the help may give the chatter its room)
  keepAwake();
}

function setSpeed(n) {
  speed = n;
  if (!theGame.withPlayer) watchSpeed = n;
  const was = tickLen;
  tickLen = Engine.tickMs(theGame) / (spectating() ? speed : 1);
  acc *= tickLen / was; // (the same point between ticks: nothing jumps)
  updateControls();
}

// YOU over your snake, from the countdown till a few seconds in (or just
// after you steer), and beside its arrow how to steer, until you do.
function markYou(on) {
  Render.showYou(on);
  if (on && !theGame.steered && player()) showSteerHint(); else hideSteerHint();
}
const steerHintEl = $('steer-hint'), hintAt = { x: 0, y: 0 }, hintBox = { x: 0, y: 0, w: 0, h: 0 };
let steerHintOn = false;
function showSteerHint() {
  if (steerHintOn) return;
  steerHintEl.textContent = FLAVOR.steerHint;
  steerHintEl.classList.add('on');
  hintBox.w = steerHintEl.offsetWidth; hintBox.h = steerHintEl.offsetHeight; // (measured once a round: no layout reads in the loop)
  steerHintOn = true;
  hintSpot = 0;
  placeSteerHint();
}
function hideSteerHint() {
  if (!steerHintOn) return;
  steerHintOn = false;
  steerHintEl.classList.remove('on');
}
// Level with the YOU label: over your head (under it heading down, or by
// the top edge, as the arrow goes), on whichever side has room and no
// rival's speech bubble (else the other side, else level with your head's
// other side: a line a rival's just started saying stays readable). It
// rides along with your head (a transform: the compositor's work).
const bubbles = [], bubbleSize = new WeakMap(); // (the bubbles' boxes this frame; each one's size, measured once, as the chatter does)
let hintSpot = 0;
function placeSteerHint() {
  const me = player();
  if (!me?.alive || !boardPx) return hideSteerHint();
  Render.headPx(me, drawAlpha, boardPx, hintAt);
  const c = boardPx / GRID_SIZE, w = hintBox.w, h = hintBox.h;
  let sgn = me.dir.y > 0 ? 1 : -1;
  if (sgn < 0 ? hintAt.y < c * 2.6 : hintAt.y > boardPx - c * 2.6) sgn = -sgn;
  const right = hintAt.x + c * 1.3, left = hintAt.x - c * 1.3 - w;
  const sides = right + w <= boardPx - 4 ? [right, left] : [Math.max(4, left), right];
  const spots = [];
  for (const s of [sgn, -sgn]) for (const x of sides) if (x >= 4 && x + w <= boardPx - 4) spots.push({ x, y: Math.min(boardPx - h - 4, Math.max(4, hintAt.y + s * c * 2.5 - h / 2)) });
  bubbleBoxes();
  const clear = p => bubbles.every(b => p.x >= b.x + b.w + 4 || b.x >= p.x + w + 4 || p.y >= b.y + b.h + 4 || b.y >= p.y + h + 4);
  if (!(spots[hintSpot] && clear(spots[hintSpot]))) hintSpot = Math.max(0, spots.findIndex(clear)); // (it stays put while it can: no hopping to and fro)
  const spot = spots[hintSpot] || { x: sides[0], y: hintAt.y + sgn * c * 2.5 - h / 2 }; // (no spot clear: where it'd be anyway)
  hintBox.x = Math.round(spot.x);
  hintBox.y = Math.round(spot.y);
  steerHintEl.style.transform = `translate(${hintBox.x}px, ${hintBox.y}px)`;
}
// The rivals' speech bubbles on the board, as the chatter placed them (its
// transforms: no layout read but a new bubble's size, once).
function bubbleBoxes() {
  bubbles.length = 0;
  for (const el of boardEl.querySelectorAll('.bubble')) {
    const m = /translate\((-?[\d.]+)px, (-?[\d.]+)px\)/.exec(el.style.transform);
    if (!m) continue;
    let size = bubbleSize.get(el);
    if (!size) bubbleSize.set(el, size = { w: el.offsetWidth, h: el.offsetHeight });
    bubbles.push({ x: Number(m[1]), y: Number(m[2]), w: size.w, h: size.h });
  }
}
