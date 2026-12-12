// The game controller (see game/core.js). The book reads each row’s pictures, title and rule.
// The fourth item holds the lessons that teach it as you play. News and lessons share an order:
// which one gets the banner depends on everything else that happened that tick.
const Lessons = {
  atGo() {
    if (guesting() && online.seat < 0) toast(FLAVOR.watchingFirst, 3000);
    else if (touchFirst && theGame.withPlayer && !powersTold && (!helpEl.getClientRects().length || helpEl.getBoundingClientRect().bottom > innerHeight + 0.5)) { powersTold = true; toast(FLAVOR.powersFirst, 3000, 'you', 'lesson'); } // (the help under the board isn't shown, or isn't wholly on the screen; how to steer is beside YOU. A lesson's banner, not Go!'s big one: it fits, and keeps out of the heads' way)
    else toast(pick(theGame.withPlayer && online?.seat !== -1 ? FLAVOR.go : FLAVOR.goWatch), 1300, 'go');
    const season = theGame.season; // (2i: a lean or plentiful round says so, and its rule the first time)
    if (FLAVOR.season[season]) {
      toast(pick(FLAVOR.season[season]), 2800, season, 'round');
      if (!seasonsTold.has(season)) { seasonsTold.add(season); toast(FLAVOR.seasonRule(season), 3200, season, 'lesson', { follows: true }); }
    }
  },

  // Banners for the big moments of a round (one per tick, most important
  // first). Spawns are news once a round; what happens to you is a lesson
  // the first time; repeats are left to the board's own floaters.
  announce(dying) {
    for (const key of landLost()) if (!(theGame.lostLand ||= []).includes(key)) theGame.lostLand.push(key); // (its lesson, when news next gets to it)
    if (player() && dying.includes(player())) { // (your own death: its card is a moment away, and says it; nothing over the freeze-frame)
      if (!theGame.firstBlood) { theGame.firstBlood = true; Sound.play('stinger'); }
      return;
    }
    Lessons.news(dying);
    // Sudden death's trickle (once a round): round news that waits its turn,
    // after whatever this tick said.
    if (theGame.events.some(e => e.type === 'lastApples')) toast(FLAVOR.lastApples, 2800, '', 'round');
  },

  news(dying) {
    const alive = theGame.snakes.filter(s => s.alive);
    if (dying.length && !theGame.firstBlood) {
      theGame.firstBlood = true;
      Sound.play('stinger');
      if (alive.length !== 2) { const [text, opts] = firstOut(dying); return toast(text, 2800, 'kill', 'round', opts); } // (down to two: that's the bigger news, below)
    }
    const me = player();
    const once = key => !theGame.told?.[key] && ((theGame.told ||= {})[key] = true); // (the first time this round)
    // The woodpecker's acts (entry 6), each news as it starts, with its lesson
    // after it: it comes and watches (its gaze, the tell), its first mark
    // (food there flies to its ring), and the frenzy (sudden death).
    for (const e of theGame.events) if (e.type === 'woodpecker') {
      flashFrame('bird', true);
      toast(lineFor('woodpecker'), 2800, 'bird', 'round');
      if (me?.alive && once('watched')) toast(FLAVOR.youWatched, 3000, 'bird', 'lesson', { still: () => me.alive, follows: true }); // (its rule: it waits its turn, after the news, its moment the news's)
      return;
    }
    if (theGame.events.some(e => e.type === 'aim') && once('firstPecks')) {
      flashFrame('bird', true);
      toast(pick(FLAVOR.woodpeckerPecks), 2800, 'bird', 'round');
      if (me?.alive && once('fairPecks')) toast(FLAVOR.youWoodpecker, 3000, 'bird', 'lesson', { still: () => me.alive, follows: true });
      return;
    }
    if (Engine.suddenDeath(theGame) && once('frenzy')) {
      flashFrame('bird', true);
      updateControls(); // (the sky dims: html.frenzy, set there)
      Sound.play('stinger');
      return toast(pick(FLAVOR.woodpeckerFrenzy), 2800, 'bird', 'round');
    }
    if (dying.length && alive.length === 2) {
      const [a, b] = isMe(alive[0]) ? [alive[1], alive[0]] : alive;
      Sound.play('riser');
      return toast(`It’s down to ${who(a)} and ${who(b, true)}.`, 2800, 'kill', 'round');
    }
    const newsOnce = key => newsFree() && once(key); // (news that can't show now waits for its next chance, not spent on nothing)
    if (me?.alive) {
      const small = me.body.length <= TUNE.MIN_LENGTH;
      // Your first crash: the rule, first (landing at 3, the lesson says so too).
      if (theGame.events.some(e => e.type === 'crash' && e.snake === me) && once('crash')) {
        if (small) once('atThree');
        return toast(small ? FLAVOR.youCrashToThree : pick(FLAVOR.youCrash), 3000, 'warn', 'lesson', { still: () => me.alive });
      }
      const wrapLeft = me.wrapUntil - theGame.time;
      if (wrapLeft > 0 && wrapLeft <= TUNE.WRAP_WARN_MS && !theGame.toldWrapEnd) { theGame.toldWrapEnd = true; return toast(pick(FLAVOR.wrapEnding(Math.round(TUNE.WRAP_WARN_MS / 1000))), 1800, 'warn', 'lesson', { still: () => me.alive && me.wrapUntil > theGame.time }); }
      if (wrapLeft > TUNE.WRAP_WARN_MS) theGame.toldWrapEnd = false;
      const warned = Engine.hungerWarning(theGame, me) < 1; // (at your smallest, or a shrink from it, starving is the end: a little earlier, and at your smallest sharper)
      if (warned && !theGame.warnedHunger) { theGame.warnedHunger = true; Sound.play('hungerWarn'); return toast(small ? FLAVOR.youStarvingSmall : pick(FLAVOR.youHungry), 2800, 'warn', 'lesson', { still: () => me.alive }); }
      if (!warned) theGame.warnedHunger = false;
      if (small && theGame.time > 1000 && once('atThree')) return toast(pick(FLAVOR.youAtThree), 2600, 'warn', 'lesson', { still: () => me.alive && me.body.length <= TUNE.MIN_LENGTH });
    }
    // A flag or a capital the woodpecker pecked out (see landLost): its rule,
    // the first time each goes in a round, for everyone watching too (the
    // chatter may be off, and the rival's line with it): round news, that
    // waits its turn; the flag's fall and the land shrinking stay on the board.
    while (theGame.lostLand?.length) {
      const key = theGame.lostLand.shift();
      if (once(key)) return toast(FLAVOR[key], 2800, 'bird', 'round');
    }
    for (const e of theGame.events) {
      if (e.type === 'strike') flashFrame('storm', true);
      if (e.type === 'strike' && !theGame.struck && theGame.weather?.kind === 'storm') { theGame.struck = true; return toast(pick(FLAVOR.strike), 2200, 'fire'); } // (a storm's last bolt, landing in the rain after it: the bolt, flash and thunder say it)
      if (e.type === 'weather' && e.kind === 'storm') theGame.struck = false;
      if (e.type === 'weather' && FLAVOR.weather[e.kind]) { flashFrame(e.kind); return toast(pick((!playerAlive() && FLAVOR.weatherWatch[e.kind]) || FLAVOR.weather[e.kind]), 2800, e.kind); }
      if (e.type === 'rainbow') { flashFrame('gold', true); if (newsOnce('rainbow')) return toast(lineFor('rainbow'), 2800, 'gold'); }
      if (e.type === 'shut' && theGame.told?.digBurrow && newsFree()) { const took = theGame.events.some(o => o.type === 'burrow' && o.dug && Math.abs(o.x - e.x) + Math.abs(o.y - e.y) < TUNE.BURROW_SPACING); if (once(took ? 'burrowTaken' : 'burrowHeal')) return toast(took ? FLAVOR.burrowTaken : FLAVOR.burrowHeal, 2600, 'beetle', 'lesson'); } // (a dig by a burrow takes its place: that one starting to grow shut and the dug burrow come in the same tick) // (one starting to grow shut: once the burrow's lesson is told, the first time the banner's free for it, else the next one teaches it. A dig at the cap starts one growing shut on its burrow's tick, the shut first: that tick teaches the burrow)
      if (e.type === 'burrow' && e.dug && newsFree() && once('digBurrow')) return toast(once('dig') ? FLAVOR.digAndBurrow : FLAVOR.digBurrow, 2600, 'beetle', 'lesson'); // (its rule, the first time the banner's free for one: shown then, or the next one teaches it. Not taught the dig yet (it was far from you, or the banner was busy), it teaches both, the dig first)
      if (e.type === 'spawn' && e.kind === 'golden') { flashFrame('gold'); if (newsOnce('golden')) return toast(pick(FLAVOR.golden), 2800, 'gold'); }
      if (e.type === 'spawn' && e.kind === 'beetle' && e.gold) { flashFrame('gold'); if (newsOnce('goldBeetle')) return toast(lineFor('goldBeetle'), 2600, 'gold'); }
      if (e.type === 'spawn' && e.kind === 'beetle') { flashFrame('beetle'); if (newsOnce('beetle')) return toast(pick(FLAVOR.beetle), 2200, 'beetle'); }
      if (e.type === 'spawn' && e.kind === 'leaf') { flashFrame('gold'); if (newsOnce('leaf')) return toast(lineFor('leaf'), 2400, 'gold'); }
      if (e.type === 'spawn' && e.kind === 'goldcap') { flashFrame('gold'); if (newsOnce('goldcap')) return toast(lineFor('goldcap'), 2400, 'gold'); }
      if (e.type === 'knock' && e.kind === 'beetle' && e.tx == null && newsFree() && once('birdBeetle')) return toast(FLAVOR.birdBeetle, 2400, 'bird', 'lesson'); // (round six B, 2m: the first beetle the bird eats, anyone's to catch)
      if (e.type === 'peck' && theGame.woodpecker?.plan && newsFree() && once('outline')) return toast(FLAVOR.outline, 2600, 'bird', 'lesson'); // (part 2: its outline, as its first peck along one shows the rest of it nicked)
      if (e.type === 'aim' && theGame.woodpecker?.zone && newsFree() && once('fight')) return toast(FLAVOR.fight, 2600, 'bird', 'lesson'); // (part 2: its first fight, at the floor)
      if (e.type === 'aim' && theGame.woodpecker?.target?.length && !theGame.woodpecker.zone && newsFree() && !theGame.told?.isleStays && Engine.newIsles(theGame, theGame.woodpecker.target).size && once('isleStays')) return toast(FLAVOR.isleStays, 2600, 'bird', 'lesson'); // (3+: the first mark that leaves an island standing, as its rim shows it)
      if ((e.type === 'aim' ? theGame.woodpecker?.fall?.length : e.type === 'peck' && e.fall?.length) && newsFree() && once('cutLoose')) return toast(FLAVOR.cutLoose, 2600, 'bird', 'lesson'); // (2s: the first piece cut loose, as its mark shows it, or as it falls if the banner was busy)
      if (e.type === 'spill' && newsFree() && once('spillFirst')) { flashFrame('gold'); return toast(FLAVOR.spillFirst, 2800, 'gold', 'lesson'); } // (round six B, part 6: the first spill anyone sees)
      if (e.type === 'through' && newsFree() && once('portalFollow')) return toast(FLAVOR.portalFollow, 2600, 'gold', 'lesson'); // (round six B, part 5: the first time anyone follows anyone through a portal)
      if (e.type === 'peck' && me?.alive && e.under?.includes(me.id) && once('peckedUnder')) return toast(FLAVOR.youPeckedUnder, 2800, 'bird', 'lesson'); // (struck under your body: a bridge, not a cut)
      if (e.type === 'death' && e.snake.fatal === 'cut' && newsFree() && once('neckCut')) return toast(FLAVOR.neckCut, 2400, 'warn', 'lesson'); // (the first neck cut you see, anyone's)
      if (e.type === 'dig' && me?.alive && Math.abs(me.body[0].x - e.x) + Math.abs(me.body[0].y - e.y) <= DIG_NEAR && newsFree() && once('dig')) return toast(FLAVOR.youDig, 2600, 'beetle', 'lesson'); // (it's over in a second: shown now or kept for the next one, never left waiting)
      if (e.type === 'spat' && me?.alive && e.hit === me.id && once('spatOn')) { once('mushroom'); return toast(FLAVOR.youSpatOn(who(e.snake, true)), 2800, 'warn', 'lesson'); } // (round six B: hit by one; it teaches the aim, as a first mushroom would)
      if (!me || !isMe(e.snake || {}) && e.by !== me.id) continue; // (the rest is about you)
      if (e.type === 'squash' && once('squash')) return toast(FLAVOR.youSquash, 2600, 'you', 'lesson');
      if (e.type === 'eat' && e.gold) { flashFrame('gold', true); return toast(FLAVOR.youGoldBeetle(e.snake.leaps), 3000, 'gold', 'lesson'); }
      if (e.type === 'eat' && e.kind === 'spill') { flashFrame('gold', true); return toast(FLAVOR.youSpill(e.snake), 2800, 'gold', 'lesson'); }
      if (e.type === 'eat' && e.kind === 'leaf') { flashFrame('gold', true); return toast(FLAVOR.youLeaf(e.snake.dashes), 3200, 'gold', 'lesson'); }
      if (e.type === 'eat' && e.kind === 'goldcap') { flashFrame('gold', true); return toast(FLAVOR.youGoldcap(Math.round((me.wrapUntil - theGame.time) / 1000)), 3000, 'gold', 'lesson'); } // (a second one adds to the first: the real total)
      if (e.type === 'eat' && e.kind === 'beetle') flashFrame('beetle');
      if (e.type === 'eat' && e.kind === 'golden') { flashFrame('gold', true); if (TUNE.GOLDEN_SHIELD_MS && once('shield')) return toast(FLAVOR.youShield, 3000, 'gold', 'lesson'); } // (2u+: the bubble shows while you read)
      if (e.type === 'spat' && e.lx != null && once('spitWet')) return toast(FLAVOR.youSpitWet, 2400, 'warn', 'lesson'); // (2x: your first spit that lies: wet, you slide over it)
      if (e.type === 'eat' && e.kind === 'mushroom' && once('mushroom')) return toast(FLAVOR.youMushroomSpit, 2600, 'warn', 'lesson'); // (round six B: it comes back up, aimed by steering)
      if (e.type === 'eat' && e.snake.bank > 0 && once('charged')) return toast(FLAVOR.youCharged, 3000, 'you', 'lesson'); // (2u+: the first meal that banks stamina: you're charged as you read)
      if ((e.type === 'leap' && !e.gold || e.type === 'dash' && e.plain) && Engine.staminaStep(theGame, e.snake) === 0 && once('stamina')) return toast(FLAVOR.youStamina, 3000, 'you', 'lesson'); // (the first plain power that leaves you tired: the look shows while you read, and wakes as the bar comes back)
      if (e.type === 'dash' && e.snake === me) flashedEver = true; // (you know the key: no more telling)
      if (e.type === 'dash' && !e.plain && once('dash')) return toast(FLAVOR.youDashFirst, 2800, 'gold', 'lesson');
      const refused = e.type === 'fizzle' && (e.flash ? FLAVOR.fizzleFlash : FLAVOR.fizzle)[e.why];
      if (refused && once((e.flash ? 'fizzleFlash' : 'fizzle') + e.why)) return toast(refused, 1800, 'warn', 'lesson');
      if (e.type === 'cut' && e.by === me.id && isMe(e.snake)) { if (once('youDropTail')) return toast(FLAVOR.youDropTail, 2400, 'you', 'lesson'); continue; } // (your own tail: dropped)
      if (e.type === 'cut' && e.by === me.id && once('youCutFirst')) return toast(FLAVOR.youCutFirst, 2400, 'gold', 'lesson');
      if (e.type === 'cut' && e.by === me.id) return toast(FLAVOR.youSnip(who(e.snake, true)), 1800, 'gold');
      if (e.type === 'crash' && e.air && isMe(e.snake) && once('youBumped')) return toast(FLAVOR.youBumped, 2400, 'warn', 'lesson');
      if (e.type === 'leap' && e.gold && isMe(e.snake) && once('youGoldFly')) return toast(FLAVOR.youGoldFly, 2800, 'gold', 'lesson');
      if (e.type === 'crash' && e.failed && once('youFlashFailed')) return toast(FLAVOR.youFlashFailed, 2600, 'warn', 'lesson');
      if (e.type === 'cut' && e.by != null) return toast(FLAVOR.youSnipped(theGame.snakes[e.by]?.name || 'Someone'), 2200, 'warn', 'lesson');
      if (e.type === 'alight') { flashFrame('kill'); if (once('alight')) return toast(pick(FLAVOR.youAlight), 2600, 'fire', 'lesson'); } // (later burns: the flames and the -1s say it)
    }
    // A few seconds in, your flash ready and never used yet (this visit): its key, once a round.
    if (me?.alive && !flashedEver && theGame.time >= 6000 && Engine.flashIn(theGame, me) === 0 && newsFree() && once('flashKey')) return toast(FLAVOR.flashKey, 3200, 'you', 'lesson');
    if (me?.alive && me.leapArmed >= 0 && me.leapArmed === theGame.tick - 1 && !theGame.events.some(e => e.snake === me && (e.type === 'leap' || e.type === 'dash' || e.type === 'fizzle')) ) { // (it ran out: too early, with a hurdle on the line, or nothing to hop at all)
      const early = hurdleAhead(me, 8);
      if (once(early ? 'leapEarly' : 'leapNothing')) return toast(early ? FLAVOR.leapEarly : FLAVOR.leapNothing, 2600, 'you', 'lesson');
    }
    // Another snake lying across a pit near you: bridges, once.
    if (me?.alive && theGame.tick % 4 === 2 && newsFree() && !theGame.told?.bridge && bridgeNear(me) && once('bridge')) return toast(FLAVOR.bridgeFirst, 3000, 'you', 'lesson');
    // In a pocket smaller than you, your own body one thick in front and your flash ready: dropping your tail, once.
    if (me?.alive && !me.flight && theGame.tick % 4 === 1 && newsFree() && !theGame.told?.dropTail && !theGame.told?.youDropTail && Engine.flashIn(theGame, me) === 0 && tailToDrop(me) && once('dropTail')) return toast(FLAVOR.dropTail, 3000, 'you', 'lesson');
    // 2y, a landing to take: a flier's ring you could crawl to before it's down; and your own ring, a rival's head that could. Once each.
    if (me?.alive && !me.flight && theGame.tick % 4 === 1 && newsFree() && !theGame.told?.ringRace && ringsInReach(me).length && once('ringRace')) return toast(FLAVOR.ringRace, 2800, 'you', 'lesson');
    if (me?.alive && me.flight?.ring && theGame.tick % 2 === 0 && newsFree() && !theGame.told?.youRingRaced && theGame.snakes.some(o => o !== me && o.alive && !o.flight && ringsInReach(o).includes(me)) && once('youRingRaced')) return toast(FLAVOR.youRingRaced, 2800, 'warn', 'lesson');
    // A flier coming down on your line, within a leap now's reach, your jump ready: you could have cut it off. Once.
    if (me?.alive && !me.flight && theGame.tick % 4 === 3 && newsFree() && !theGame.told?.leapNow && Engine.leapIn(theGame, me) === 0 && fliersAhead(me) && once('leapNow')) return toast(touchFirst ? FLAVOR.leapNow.replace('Press', 'Tap') : FLAVOR.leapNow, 2800, 'you', 'lesson');
    // Boxed in, with a gap you could hop to an island and your jump ready: the island hop, once.
    if (me?.alive && !me.flight && theGame.tick % 4 === 0 && newsFree() && !theGame.told?.islandHop && Engine.leapIn(theGame, me) === 0 && islandNear(me) && once('islandHop')) return toast(FLAVOR.islandHop, 3000, 'you', 'lesson');
    for (const e of theGame.events) if (e.type === 'baked' && newsOnce('baked')) return toast(lineFor('baked'), 2600, 'fire');
  },
};

{
  const secs = ms => Math.round(ms / 1000);
  // A power's share of the stamina, in words, near enough: 'two fifths', 'three quarters'.
  const SHARES = [[1 / 4, 'a quarter'], [1 / 3, 'a third'], [2 / 5, 'two fifths'], [1 / 2, 'half'], [2 / 3, 'two thirds'], [3 / 4, 'three quarters'], [4 / 5, 'four fifths'], [1, 'all']];
  const share = ms => SHARES.find(([f]) => Math.abs(ms / TUNE.STAMINA_MS - f) < 0.04)?.[1] ?? `${Math.round(100 * ms / TUNE.STAMINA_MS)}%`;
  Lessons.rows = [
    // (How to play opens here: the round in four lines, before the things on the log.)
    ['The basics', [
      ['basic-win', 'Winning', 'Last snake wriggling wins. Score counts what you eat.'],
      ['basic-steer', 'Steering', `${touchFirst ? 'Swipe to steer' : 'Steer with the arrow keys or WASD'}. The turn you choose while you see stars is your first move back.`],
      ['basic-crash', 'Crashes', `Hitting the edge, a hole or any snake (even yourself) normally costs up to ${TUNE.CRASH_LOSS} tail segments, leaving at least ${TUNE.MIN_LENGTH}. You’re out if you crash at length\u00a0${TUNE.MIN_LENGTH} or won’t have room to turn when the stun ends.`, {
        // (Keep "length 3" together. A lesson can wait in the queue while you grow again.)
        youCrash: [`Steer in a stun. A crash kills at length\u00a0${TUNE.MIN_LENGTH} or with no exit.`, `Steer in a stun. Crashes kill at length\u00a0${TUNE.MIN_LENGTH} or with no exit.`],
        youCrashToThree: `Steer while you see stars. A crash at length\u00a0${TUNE.MIN_LENGTH} ends you.`,
        youAtThree: ['Down to\u00a03. One more crash and you’re out.', 'At\u00a03 now. The next crash is the last.'],
      }],
      ['basic-hunger', 'Hunger', `A hungry snake grows thin, then growls; one gone pale is shrinking. At ${TUNE.MIN_LENGTH} it starves. Your bar is under your name.`, {
        youHungry: ['Your tummy is rumbling. Time for a snack.', 'Getting peckish… find food soon.'],
        youStarvingSmall: 'Starving at\u00a03, with nothing to spare. Eat now.',
      }],
    ]],
    ['Food', [
      ['apple', 'Apple', `Worth 1, and a full tummy. ${inWords(TUNE.APPLES).replace(/^./, c => c.toUpperCase())} on the log at a time (a season can change that); leave one too long and it rots.`, {
        lastApples: 'The last apples are falling.',
      }],
      [['lean', 'plentiful'], 'Seasons', `Each round has its food season. A lean or plentiful one is named after Go, then marked under the board: a bitten apple for a lean one, a basket for plenty. Lean: ${inWords(Engine.seasonApples('lean'))} apple at a time after the first ${secs(TUNE.BEETLE_FIRST_MS)} s, fewer beetles, and shorter meals, so some snakes starve. Plenty: ${inWords(Engine.seasonApples('plentiful'))} apples and more beetles, so snakes grow long and the log crowds. A normal round has no mark.`, {
        seasonRule: k => k === 'lean' // (one idea, 60 characters at most, as every lesson)
          ? `Lean: ${inWords(Engine.seasonApples(k))} apple from 0:${Math.round(TUNE.BEETLE_FIRST_MS / 1000)}, fewer beetles, short meals.`
          : `Plenty: ${inWords(Engine.seasonApples(k))} apples, more beetles. Mind the crowd.`,
      }],
      ['golden', 'Golden apple', `Worth ${TUNE.GOLDEN_GROWTH}, a full bar of stamina, and a shield round your head for ${secs(TUNE.GOLDEN_SHIELD_MS)} s: it takes your next bump (no tail lost). Boxed in, it can’t save you. Everyone saw it land.`, {
        youShield: 'Golden apple: full stamina and a shield for one bump.', // (2u+: your first golden apple; the bubble round your head is the shield: see render/shield.js)
      }],
      ['beetle', 'Beetles', `Worth ${TUNE.BEETLE_GROWTH}, up to ${inWords(TUNE.BEETLE_MAX ?? 2)} out at once, even in sudden death. They scurry from heads at half your speed. A cornered one digs in: come straight at it and it’s gone, so be nearer, or cut it off from its burrow. They flee the woodpecker’s mark too, and it eats any still on it when it strikes.`, {
        birdBeetle: 'The woodpecker eats beetles too.', // (round six B, 2m: the first beetle you see the bird eat, one that didn't get off its mark in time)
        youDig: 'A cornered beetle digs in. Grab it before it’s gone!', // (the first one near enough your head to catch: see DIG_NEAR)
      }],
      ['dig', 'Burrows', `${TUNE.BURROW_FROM_DIG ? 'A beetle that digs in leaves a burrow, and any burrow near it grows shut, so burrows keep apart. ' : ''}Only ${inWords(TUNE.BURROW_MAX)} stay open: a new one shuts the one unused longest. Beetles can still dive into a shutting burrow, but none come out.`, {
        digBurrow: 'A beetle that digs in leaves a burrow behind.', // (the first burrow a dig leaves in a round, anywhere on the log, once the dig's own lesson is told)
        digAndBurrow: 'A cornered beetle digs in, leaving a burrow.', // (the same, when the dig's lesson hasn't been told yet: most digs are far from you, so this one teaches both, the dig first)
        burrowTaken: 'A new burrow by an old one: the old one grows shut.', // (the first burrow in a round that a dig near it starts growing shut, once the burrow's lesson is told: burrows keep BURROW_SPACING apart)
        burrowHeal: 'Old burrows grow shut: beetles go in, none come out.', // (the stalest: the one unused longest, as the Field guide has it. The first one starting to grow shut in a round, once the burrow's lesson is told)
      }],
      [['pellet', 'squash'], 'Beads', `What a crash knocks off, and what a dead snake leaves (${TUNE.CORPSE_EVERY === 2 ? 'every other segment' : TUNE.CORPSE_EVERY === 1 ? 'all of it' : `one segment in ${TUNE.CORPSE_EVERY}`}). Worth 1 each, and they rot. Your own beads you squash flat as you pass, so they feed nobody: run them over to keep them from the others.`, {
        youSquash: 'Your own beads feed nobody.', // (round six B: your first own bead squashed)
      }],
      [['baked', 'roast'], 'Baked and roast', `Food left in a fire bakes: worth ${TUNE.COOKED_GROWTH}, if you can take the heat. Then it’s ash.`],
      ['mushroom', 'Mushroom', `Poison: ${TUNE.SHRINK} off your tail (never below ${TUNE.MIN_LENGTH}). A second later it comes back up and flies straight ahead of you, up to ${inWords(TUNE.SPIT_REACH)}: steer to aim it at a head; a body in the way stops it. You slide over your own while it’s wet. Each time it comes back up it takes one more, up to ${TUNE.SHRINK_MAX}, a shade darker. Step out of a dotted green line.`, {
        youMushroomSpit: 'Bleh! Steer to aim it: it flies straight ahead.', // (round six B: your first mushroom, which comes back up)
        youSpitWet: 'Still wet: you slide over your own.', // (2x: the first time you spit one, as it lies)
        youSpatOn: name => `Ptoo! ${name} got you. Steer to spit it back.`, // (the first time one hits your head)
      }],
    ]],
    ['Golden things', [
      ['goldbeetle', 'Golden beetle', `${TUNE.LEAP_CHARGES} golden jumps that cost no stamina. Tap for a plain jump; hold it down and you fly all ${TUNE.GOLD_FLY} cells, steering in the air to land where it’s safe. You can carry up to ${TUNE.LEAP_MAX}.`, {
        youGoldBeetle: n => `Golden: ${n} long jump${n === 1 ? '' : 's'}, free. ${touchFirst ? 'Tap' : 'Space or a click'} to jump.`,
        youGoldFly: touchFirst ? 'Hold your finger down to fly 5 cells. Steer to land!' : 'Hold the jump to fly 5 cells. Steer to land!', // (your first golden jump)
      }],
      ['leaf', 'Golden leaf', `${TUNE.DASH_CHARGES} golden dashes: three cells at once, cutting through a body up to ${TUNE.DASH_THICK} thick and putting out every fire. Never at an edge or a hole: you blow up.`, {
        youLeaf: n => `${n} golden dash${n === 1 ? '' : 'es'}: ${touchFirst ? 'swipe ahead' : 'E or right-click'}. Never at edges or holes.`, // (the danger in it: the first one may be the one. One key and the mouse, to keep it to 60 characters: the Field guide names Shift)
        youDashFirst: 'Golden dashes cut bodies two thick and put out fire.',
      }],
      ['goldcap', 'Golden mushroom', `Up in the rain. The edges wrap round for you, ${secs(TUNE.WRAP_MS)} s a mushroom (up to ${secs(TUNE.WRAP_MAX_MS)}). Going off one opens a blue portal and an orange one: anyone may follow you through, for a moment.`, {
        youGoldcap: s => `A golden mushroom: ${s} seconds with no edges.`,
        wrapEnding: s => [`The edges are back in ${s} seconds.`, `Edges back in ${s} seconds.`],
        portalFollow: 'Anyone can follow you through a portal, for a moment.', // (round six B, part 5: the first time anyone follows anyone through a portal)
      }],
      ['spill', 'Spilled powers', `Knocked out (never just bumped), a snake drops the golden jumps and dashes it held where its head fell: a gold coin with its pips round it. Grab it before it fades and they’re yours, up to ${TUNE.LEAP_MAX} of each.`, {
        spillFirst: 'A snake knocked out drops its powers. Grab them!', // (round six B, part 6: the first spill anyone sees)
        youSpill: s => `Spilled powers: now ${[s.leaps ? `${s.leaps} golden jump${s.leaps === 1 ? '' : 's'}` : '', s.dashes ? `${s.dashes} golden dash${s.dashes === 1 ? '' : 'es'}` : ''].filter(Boolean).join(' and ')}.`, // (what you hold after the grab, not what it gave: full already, it gives nothing)
      }],
    ]],
    ['Your powers', [
      ['jump', 'Jump', `${touchFirst ? 'A tap' : 'Space or a click on the log'}: jump over snakes, holes or fire, up to ${TUNE.LEAP_REACH} cells, and land on the first free cell beyond. ${touchFirst ? 'Tap twice' : 'Press twice'} to jump now, even over open ground. ${touchFirst ? 'A tap' : 'A press'} made too early waits ${inWords(TUNE.LEAP_WINDOW)} moves for something to jump over, then gives up. A ring shows where you’ll land. Each jump takes ${share(TUNE.JUMP_STAMINA_MS)} of your stamina. Bump a flier in the air and you drop: onto a body or into a hole, you’re out. Lie on a flier’s ring before it lands and it’s out. Rivals will try that on you.`, {
        powersFirst: 'Tap jumps. Swipe ahead dashes.', // (a short phone's first Go: steering is beside YOU. One line on a 320 px phone, so it fits between the heads)
        leapNothing: 'Nothing to jump. Jumps clear a snake, a hole or fire.',
        leapEarly: `Too early: a jump waits ${TUNE.LEAP_WINDOW} moves, then gives up.`,
        leapNow: 'Press twice to jump now, anywhere.', // (the first time a flier comes down just ahead of you: you could have cut it off)
        youBumped: 'Bumped in mid-air! Down you go.', // (round six B: your first bump in the air)
        ringRace: 'A flier lands on its ring. Get there first and it’s out!', // (2y: the first time a flier's ring is in your reach before it comes down)
        youRingRaced: 'A rival could get to your ring first. Steer away!', // (2y: the first time a rival could reach your ring before you're down)
        fizzle: { resting: 'Your jump needs a moment.', landing: 'Nowhere to land.' },
      }],
      ['flash', 'Dash', `${touchFirst ? 'A swipe the way you’re going' : 'E, Shift, a right-click on the log or the key you’re going'}: two cells in a blink, for ${share(TUNE.DASH_STAMINA_MS)} of your stamina.`, {
        // Your flash, ready and never used yet: the key, once a round (until you've flashed).
        flashKey: touchFirst ? 'Your dash is ready: swipe the way you’re going.' : 'Your dash is ready: E, Shift, or the key you’re going.', // (what it does is the Field guide's: a lesson is 60 characters at most)
        // (A flash has nowhere to go only over a crash: straight back in, or blown up at the edge or a hole.)
        fizzleFlash: { resting: 'Your dash needs a moment.', landing: 'Nowhere to dash.' },
      }],
      ['cut', 'Cuts', 'A dash cuts through a body one thick when there’s free log beyond it, and the part behind falls to beads. Leave fewer than 3 in front and that snake is out. You can cut your own body, to drop your tail and fit a pocket. A body along the edge, or against a hole or another body, can’t be cut from that side.', {
        youCutFirst: 'A dash cuts through a thin body.', // (round six B: your first cut)
        neckCut: 'Snip! Too short to go on.', // (the first neck cut you see: a cut that left a snake fewer than 3 in front)
        dropTail: 'Dash through your own tail to drop it.', // (the first time you're in a pocket smaller than you, your dash ready and your own body one thick in front)
        youDropTail: 'Tail dropped: lighter, and out of the pocket.', // (your first own cut)
        youSnipped: name => `Snip. ${name} dashed right through you.`,
      }],
      ['failflash', 'Failed dash', `Dash into a head, a body too thick, the edge or a hole and it fails: ${TUNE.FAIL_LOSS} off your tail and a longer stun.`, {
        youFlashFailed: 'Too thick! A failed dash costs 5 off your tail.', // (your first failed flash)
      }],
      ['held', 'Golden powers', 'Gold round a snake: it holds golden powers. Sky dots are golden jumps, ember diamonds golden dashes.'],
      ['rests', 'Stamina', `The stamina ring round your head: one stamina for jump and dash, full again ${secs(TUNE.STAMINA_MS)} s after it runs dry, sooner the more you eat. The sky notch is a jump’s worth, the ember one a dash’s. Spend it on one and it’s not there for the other. Eat past full and it banks, up to ${TUNE.STAMINA_BANK} bars. Every snake wears its own: grayer and heavy-eyed when it can’t afford either, bright-eyed when it’s full, glowing warm with some banked.`, {
        youStamina: 'One stamina: jump or dash, your choice.', // (2u: the first plain jump or dash that leaves you tired, the spec's words; the ring round your head is the bar, and the looks are on every snake: see render/stamina.js)
        youCharged: 'Meals top up stamina. Past full, it banks: you glow.', // (2u+: the first meal that banks some above the full bar, the glow on your snake while you read: see render/stamina.js)
      }],
    ]],
    ['The log', [
      [['weather', 'rainbow'], 'Weather', `Weather comes in spells, the first about ${secs(TUNE.WEATHER_FIRST_MS)} s in. Sun: golden apples ${TUNE.SUN_GOLDEN} times as likely. Wind: a gust every ${TUNE.GUST_EVERY_MS / 1000} s drops an apple, up to ${inWords(TUNE.WINDFALL_MAX)} more than usual. Rain: ${inWords(TUNE.RAIN_MUSHROOMS)} more mushrooms come up. Storm, from ${secs(TUNE.STORM_FROM_MS)} s in: lightning every ${TUNE.STRIKE_MIN_MS / 1000} to ${TUNE.STRIKE_MAX_MS / 1000} s, never within ${inWords(TUNE.STRIKE_CLEARANCE)} cells of a head. The spot crackles for a second before it strikes. Snow, from ${secs(TUNE.SNOW_FROM_MS)} s in: ${inWords(Engine.seasonApples('normal', true))} apple at a time (${inWords(Engine.seasonApples('plentiful', true))} in a plentiful season), rotting twice as fast, and no new mushrooms or golden apples. Hunger comes ${TUNE.SNOW_HUNGER} times as fast. Rain and snow put fires out. Rain often follows a storm, and a rainbow sometimes follows rain, with a golden apple at its foot. In sudden death the sky clears for good.`],
      ['fire', 'Fire', 'Lightning lights it, and rain or snow puts it out. Crawl in and it takes 3 bites of tail.', {
        youAlight: ['On fire: 3 bites of tail, and at\u00a03 it ends you. Rain helps.', 'Burning, and losing bits of you. At\u00a03 it ends you.'],
      }],
      ['knock', 'Woodpecker', 'It comes in three acts. From about 1:00 it watches the log, a pale pool where it looks: where it looks last, it starts cutting. Then it cuts a piece out a few cells a peck, along a nicked line; the piece inside is faintly shaded while it cuts (whether it falls or stays: Islands). In its frenzy (sudden death) it cuts faster, down to the room the snakes need, then pecks at you: a head in its red strike ring crashes. It won’t shut you in if it can help it. Food in its mark flies to the ring it shows; a beetle still in it gets eaten.', {
        youWatched: 'The woodpecker’s watching… Mind where it looks.', // (entry 6: as it comes, its gaze a tell: its first cut starts where it looked last)
        youWoodpecker: 'Food in the woodpecker’s mark flies to the ring it shows.', // (once a round, as it starts pecking, once its own banner has had its time: the one idea you can act on, in one line on a phone; that it won't shut you in if it can help it is the Field guide's)
        outline: 'Cutting along the nicks: shaded falls, pale-ringed stays.', // (part 2: its first peck along an outline, the nicks showing the rest, the piece under a faint wash; 3+: whether it falls or stays, the next lessons)
        fight: 'Little log left: now it pecks at snakes. Dodge!', // (part 2: its first fight, at the floor: a head in the ring at the strike crashes)
      }],
      ['island', 'Islands', `What a strike cuts off stays only while it touches the edge and lies a jump away (${TUNE.LEAP_REACH} cells or fewer) from the rest of the log: an island, ringed pale. Anything else cut off falls with the strike, dark and streaked in its mark, so get off it. Before the frenzy, the piece the woodpecker cuts out at the edge stays; in the frenzy, its pieces fall, and an island falls once the log is out of a jump’s reach.`, {
        cutLoose: 'The shaded piece is cut loose and will fall. Get off it!', // (2s: the first mark that cuts a piece loose, or its strike)
        isleStays: 'Pale ring: this piece stays. Dark streaks: it falls.', // (3+: the first mark that leaves an island standing, its solid pale rim)
        islandHop: touchFirst ? 'Tap to jump up to three cells: enough to clear that hole.' : 'Space jumps up to three cells: enough to clear that hole.', // (the first time you're boxed in with a jumpable hole: round six B's island jump)
      }],
      ['hole', 'Holes', 'The woodpecker’s, once it starts pecking. Bumping one is a crash, like the edge; a peck right under your head is the end (in its fight, a crash).'],
      ['bridge', 'Bridges', 'A snake lying across a hole is a bridge: crawl onto its back there, or land on it from a jump. Get off onto bark before its tail passes, or you fall in.', {
        youPeckedUnder: 'Pecking under you! Only your head can fall in.', // (a body over a fresh hole bridges it)
        bridgeFirst: 'A snake across a hole is a bridge, until its tail passes.', // (the first time a snake lies across a hole near you: round six B's bridges)
      }],
      ['land', 'Borders', 'Sovereign’s realm and Colonist’s colonies. Cross one and its owner notices, and says so.'],
      ['lostflag', 'Lost flags', 'A flag the woodpecker pecks out is lost: the colony goes, and a capital moves.', {
        lostColony: 'The woodpecker took a flag: that colony’s lost.', // (a flag it pecks out, the first in a round; for watchers too)
        lostCapital: 'The woodpecker took a capital: its realm moves.',
      }],
    ]],
    ['Rivals who change', [
      ['capricious', 'Capricious', 'Does impressions of the others, every one before any again: their mark on its pink head, their line, their play.'],
      ['copycat', 'Copycat', 'Shadows whoever leads, in a pale copy of their colours, and plays as it has watched them play.'],
    ]],
    ['Online', [
      ['away', 'Gone quiet', `A friend whose connection goes quiet for ${TUNE.AWAY_MS / 1000} s, or who switches tabs, has an AI steer their snake until they’re back. It does the same for you. Any move of theirs takes the wheel straight back. A banner says they went quiet: after ${secs(TUNE.AWAY_TOAST_MS)} s for a connection, at once for a tab. A friend who leaves is steered by the AI for the rest of the round.`],
    ]],
  ];

  // Keep the same names for the narrator and SnakeDebug.flavor() (the phone and keyboard checks).
  for (const [, rows] of Lessons.rows) for (const [, , , words] of rows) Object.assign(FLAVOR, words);
}
