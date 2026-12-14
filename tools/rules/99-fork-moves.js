// A change to power pricing must not stop the fork tool loading the current AI (#857).
{
  const tool = path.join(ROOT, 'tools/dev/fork-moves.js');
  const args = [tool, ROOT, '--move', 'fly', '--forced', '--rounds', '0', '--json'];
  const result = JSON.parse(require('child_process').execFileSync(process.execPath, args, { encoding: 'utf8' }));
  check('the move study patches the current AI before the first tick',
    result.move === 'fly' && result.forced && result.rounds === 0 && result.uses === 0);

  // Load the study as a zero-round script, so its own scorekeeper can play a tick or two on our boards.
  const study = vm.createContext({
    require: require('node:module').createRequire(tool), __dirname: path.dirname(tool),
    process: { argv: [process.execPath, tool, ROOT, '--rounds', '0'], env: {} }, console: { log() {} },
  });
  vm.runInContext(fs.readFileSync(tool, 'utf8'), study, { filename: tool });
  const { used, playOut, d, MAX_TIME, sig, ctx: fork } = vm.runInContext('({ used, playOut, d, MAX_TIME, sig, ctx })', study);

  // Sniper flashes for the cut only at its style's price (33-power-styles).
  const seen = STYLE_SEEN.sniper;
  const flashes = persona => {
    const memory = structuredClone(seen.memory), view = seenView(seen.view);
    fork.window.SnakeAI.decide(view, persona, memory, seeded(123));
    return memory.flash === view.tick;
  };
  const sniper = fork.window.SnakeAI.PERSONAS.sniper, plain = unstyled('sniper');
  check('the fork keeps the ordinary style discount', flashes(sniper) && !flashes(plain));
  fork.__force.pdash.add(seen.view.me.id + 1);
  fork.__force.dash.add(seen.view.me.id);
  check('another rival or the golden dash gets no say over a plain flash', !flashes(plain));
  fork.__force.pdash.add(seen.view.me.id);
  check('forcing the selected plain flash works without the style', flashes(plain));
  fork.__force.pdash.clear();
  fork.__force.dash.clear();

  const make = bodies => seededWhile(123, () => board(bodies));
  // Two leaps over the same cell. A bump clears both flights, even if neither snake dies.
  for (const n of [T.MIN_LENGTH, 7]) for (const held of [true, false]) {
    const east = line(11, 12, n);
    const g = make([[east, 'right'], [east.map(([y, x]) => [x, y]), 'down']]);
    for (const s of g.snakes) {
      s.leaps = 1;
      E.leap(g, s); E.leap(g, s);
      if (!held) E.letGo(g, s);
    }
    E.step(g);
    check(`a bump at takeoff (length ${n}) counts ${held ? 'both held flights' : 'neither quick hop'}`,
      g.snakes.every(s => !s.leaps && !s.flight && s.alive === (n > T.MIN_LENGTH) && used(g, s) === held));
  }

  const rows = n => make([2, 6, 10, 14].slice(0, n).map(y => [line(6, y, T.MIN_LENGTH), 'right']));
  const g = rows(4);
  const before = sig(g), rng = g.rng;
  g.rng = (rng ^ 1) >>> 0;
  check('the fork replay checks the round’s random stream', sig(g) !== before);
  g.rng = rng;
  g.snakes[0].nextStarve = 0;
  E.step(g);
  g.snakes[2].nextStarve = g.snakes[3].nextStarve = g.time;
  const out = playOut(g), firstOut = out.get(0), winner = out.get(1);
  check('the fork tick counts immediately, then two rivals out together tie behind the winner',
    g.snakes.map(s => out.get(s.id).place).join() === '4,1,2,2' && firstOut.alive === 0 && firstOut.cause === 'starved');
  const draw = rows(2);
  for (const s of draw.snakes) s.nextStarve = 0;
  E.step(draw);
  const tied = playOut(draw).get(0);
  check('tied first in a draw is no win, and a quick win is no early death',
    tied.place === 1 && d(winner, tied).win === 1 && d(winner, tied).out5 === 1);
  const late = rows(2);
  late.time = MAX_TIME;
  const stalled = playOut(late).get(0);
  check('a stalled survivor neither wins nor dies', d(stalled, winner).win === -1 && d(stalled, winner).out5 === 0);
  check('out before five seconds excludes the boundary',
    d({ ...firstOut, alive: 5000 }, { ...firstOut, alive: 4999 }).out5 === 1);
}
