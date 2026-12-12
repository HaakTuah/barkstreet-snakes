// ---------------------------------------------------------------- 3b: the rivals who change (Capricious, Copycat, Wildcard)

{ // Capricious deals its moods from a shuffled deck of every other rival (not Drab, its dithering, nor itself): each
  // once before any comes back, never the same twice running, a moment undecided between them, and each mood starts
  // without what the last one remembered (its realm, its flag, its victim).
  const g = board([[line(5, 5, 5), 'right'], [line(5, 18, 5), 'right']]);
  const s = g.snakes[0], memory = {}, seen = [];
  let undecided = 0, kept = false;
  seededWhile(31, () => {
    for (let t = 0; t < 40; t++) {
      const view = { ...E.aiView(g, s), timeMs: 1000 + t * 16000 };
      AI.decide(view, AI.PERSONAS.capricious, memory);
      if (memory.mood) { if (seen[seen.length - 1] !== memory.mood) seen.push(memory.mood); if (memory.mood === 'sovereign') memory.home = { x: 1, y: 1, radius: 3 }; }
      else { undecided++; if (memory.home) kept = true; }
    }
  });
  const first = seen.slice(0, 16), others = AI.POOL.filter(k => k !== 'capricious' && k !== 'drab');
  check('Capricious does every other rival, each once before any comes back, with a moment undecided between',
    first.length === 16 && new Set(first).size === 16 && others.every(k => first.includes(k)) && seen.every((m, i) => i === 0 || m !== seen[i - 1]) && undecided >= 15, JSON.stringify({ seen, undecided }));
  check('a mood\'s memory (Sovereign\'s realm) is gone when it ends', !kept);
}

{ // Copycat's eye reads a snake by what it does, from its id, body and heading alone (nothing says who is a person):
  // a long straight runner is read as Mason, a snake chasing its own tail round a ring as Ouroboros.
  const N = T.GRID, watch = (path, len) => {
    const obs = {};
    for (let t = len; t < path.length; t++) {
      const body = path.slice(t - len + 1, t + 1).reverse().map(([x, y]) => ({ x, y }));
      const [hx, hy] = path[t], [px, py] = path[t - 1];
      AI.watchStyles(obs, [{ id: 7, body, dir: { x: hx - px, y: hy - py } }, { id: 8, body: [{ x: 0, y: N - 1 }], dir: D.right }], t);
    }
    return AI.styleOf(obs[7]);
  };
  const straight = [];
  for (let lap = 0; lap < 8; lap++) { const y = 3 + (lap % 8) * 2; for (let x = 2; x < N - 2; x++) straight.push([lap % 2 ? N - 1 - x : x, y]); straight.push([lap % 2 ? 2 : N - 3, y + 1]); }
  const ring = [];
  const loop = [[10, 10], [11, 10], [12, 10], [13, 10], [13, 11], [13, 12], [13, 13], [12, 13], [11, 13], [10, 13], [10, 12], [10, 11]]; // (round a 4 x 4 square)
  while (ring.length < 400) ring.push(loop[ring.length % loop.length]);
  const a = watch(straight, 6), b = watch(ring, 11);
  // Through the AI's own view: Copycat, having watched snake 7 run long and straight, takes it as its model once it
  // leads, and plays as Mason does. (The view says nothing of who 7 is: a person or a rival making these moves is
  // read the same.)
  const obs = {};
  for (let t = 6; t < straight.length; t++) {
    const body = straight.slice(t - 5, t + 1).reverse().map(([x, y]) => ({ x, y }));
    const [hx, hy] = straight[t], [px, py] = straight[t - 1];
    AI.watchStyles(obs, [{ id: 7, body, dir: { x: hx - px, y: hy - py } }], t);
  }
  const memory = { watch: obs };
  AI.decide(aiView({ tick: 1000, me: aiMe(line(6, 20, 5), 'right'), others: [aiRival(7, line(12, 4, 12), 'right'), aiRival(8, line(20, 14, 4), 'right')] }), AI.PERSONAS.copycat, memory);
  check('Copycat, in play, takes a leader it has watched run long and straight as its model, and plays as Mason does', memory.modelId === 7 && memory.style === 'mason', JSON.stringify({ model: memory.modelId, style: memory.style }));
  check('Copycat reads a long straight runner as Mason, and a snake round its own tail as Ouroboros', a === 'mason' && b === 'ouroboros', JSON.stringify({ a, b }));
}

{ // Wildcard's opening boast names the first of two or three compatible
  // traits. It keeps both the mix and its separate draw of a power style.
  const view = aiView({ me: aiMe(line(6, 12, 5), 'right'), others: [aiRival(1, line(20, 2, 5), 'right')] });
  const wild = AI.PERSONAS.wildcard, cast = Object.values(AI.PERSONAS).filter(p => p.w.style);
  const deal = (draw, mix) => {
    const m = { mix };
    AI.decide(view, wild, m, draw);
    return m;
  };
  const traits = ['hungry', 'reckless', 'hunter', 'coward', 'wallHugger', 'territorial', 'tailRider', 'showOff'];
  const rounds = () => {
    const draw = seeded(37);
    return Array.from({ length: 120 }, () => deal(draw).mix);
  };
  const mixes = rounds(), first = mixes.map(m => m[0]);
  check('Wildcard deals every habit first, some pairs and some triples, repeatably',
    traits.every(t => first.includes(t)) && [2, 3].every(n => mixes.some(m => m.length === n)) && JSON.stringify(mixes) === JSON.stringify(rounds()));
  const clashes = m => (m.includes('coward') && (m.includes('reckless') || m.includes('hunter') || m.includes('tailRider')))
    || (m.includes('territorial') && (m.includes('coward') || m.includes('hunter') || m.includes('tailRider')));
  check('every deal fits its note, with no repeats, timid hunters or clashing targets',
    mixes.every(m => AI.validMix(m) && new Set(m).size === m.length && m.every(t => traits.includes(t)) && !clashes(m)));
  const m = deal(() => 0); // (even a constant stream always fills a valid mix)
  const { mix, w } = m;
  AI.decide(view, wild, m, () => 0.9);
  check('another move keeps the mix and style', m.mix === mix && m.w === w && cast.some(p => p.w.style === w.style));
  const show = ['hunter', 'showOff'];
  check('even a show-off borrows a cast power style only half the time',
    deal(() => 0.499, show).w.style === cast[Math.floor(0.499 * cast.length)].w.style && !deal(() => 0.5, show).w.style);
  const target = deal(() => 0.5, show), home = deal(() => 0.5, ['territorial', 'showOff']);
  check('the hunter pursues a distant head, the home guard waits for an intruder',
    target.victimId === 1 && !target.home && home.home && home.victimId === null);
  const cap = { moodUntil: 0, deck: ['wildcard'] };
  AI.decide(view, AI.PERSONAS.capricious, cap, () => 0);
  const playing = cap.mood === 'wildcard' && AI.validMix(cap.mix) && cap.w;
  AI.decide({ ...view, timeMs: cap.moodUntil }, AI.PERSONAS.capricious, cap, () => 0);
  check('Capricious draws a mix to do Wildcard, then forgets it with its weights', playing && !cap.mood && !cap.mix && !cap.w);
}

{ // A show-off spends a flash on a cut to reach an apple, but still pays
  // something for it. Star alone would flash for the two open apples in 07.
  const flash = (mix, others, xs) => {
    const v = aiView({ me: aiMe(line(6, 12, 5), 'right', { flashIn: 0 }), others, food: xs.map(x => ({ x, y: 12, kind: 'food', expires: 999 })) });
    const m = { mix };
    const d = AI.decide(v, AI.PERSONAS.wildcard, m, () => 0.75);
    return m.flash === v.tick && d === D.right;
  };
  const cut = [aiRival(1, Array.from({ length: 6 }, (_, j) => [7, 9 + j]), 'up')];
  const free = [aiRival(1, line(20, 2, 5), 'right')];
  const plain = ['reckless', 'hunter'], showing = [...plain, 'showOff'];
  check('the same hunter flashes through a rival only when showing off',
    !flash(plain, cut, [9]) && flash(showing, cut, [9]) && flash([...showing].reverse(), cut, [9]));
  check('even a hungry show-off leaves the open-ground flash to Star', !flash(['hungry', 'showOff'], free, [10, 11]));
}

{ // The sure head-on of 13: changing just the mix alters the gamble.
  const contest = (trait, hungerLeft) => {
    const view = aiView({ age: 1, food: [{ x: 11, y: 10, kind: 'food', expires: 999 }],
      me: aiMe(line(10, 10, 6), 'right', { hungerLeft, starveIn: hungerLeft + 5000 }),
      others: [aiRival(1, line(13, 10, 5, 1), 'left')] });
    return AI.decide(view, AI.PERSONAS.wildcard, { mix: [trait, 'wallHugger'] }, () => 0.75) === D.right;
  };
  check('a reckless Wildcard gambles over food when hungry, a timid or just greedy one backs off',
    !contest('reckless', 99999) && contest('reckless', 4000) && !contest('coward', 4000) && !contest('hungry', 4000));
}

{ // Keep the same two habits, power style and board. Only the third
  // habit can change the first step.
  const picks = (y, rival, meal, partner = 'hungry') => extra => {
    const view = aiView({ me: aiMe(line(9, y, 5), 'right'), others: [rival],
      food: meal ? [{ x: meal, y, kind: 'food', expires: 999 }] : [] });
    const mix = ['showOff', partner];
    if (extra) mix.push(extra);
    return AI.decide(view, AI.PERSONAS.wildcard, { mix }, () => 0.75);
  };
  const far = aiRival(1, line(20, 12, 8), 'right');
  const food = picks(1, far, 14, 'hunter'), wall = picks(1, far);
  check('hungry follows the row of the apple instead of turning in for room', food() === D.down && food('hungry') === D.right);
  check('a wall-hugger keeps by the edge even without an apple along it', wall() === D.down && wall('wallHugger') === D.right);
  const meeting = picks(12, aiRival(1, line(19, 12, 5, 1), 'left'));
  const passing = picks(12, aiRival(1, line(11, 9, 5, 1), 'left'));
  check('a coward turns away from an approaching head', meeting() === D.right && meeting('coward') === D.up);
  check('a reckless snake veers towards a passing head', passing() === D.right && passing('reckless') === D.up);
  const tail = picks(12, aiRival(1, line(17, 14, 8), 'right'), 12, 'hunter');
  const short = picks(12, aiRival(1, line(17, 14, 4), 'right'), 12, 'hunter');
  check('a tail-rider turns off the path to the apple for a tail passing close by',
    tail() === D.right && tail('tailRider') === D.down && short('tailRider') === D.right);
}
