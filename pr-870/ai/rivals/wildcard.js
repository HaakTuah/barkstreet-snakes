// Wildcard: its look, its words and its weights, and its driver (the template every rival shares: ai/rivals.js).

PERSONAS.wildcard = {
  name: 'Wildcard', color: '#b22234', look: 'wildcard', driver: 'wildcard', // (red, white and blue)
  blurb: 'New habits each round. Tap its name as you nap or watch. Great hair.',
  kill: ['Nobody knows how, least of all Wildcard.', 'A total accident. It’s calling it genius.'],
  win: ['Tremendous. Nobody wins like this.', 'A landslide. The biggest ever.', 'Four more rounds!'],
  w: DRAB, // until its first move
};

// The first habit is the one Wildcard brags about. The weights must work
// the same either way round. A territorial snake pursues intruders only,
// so can neither hunt the whole board nor flee every head.
const wildcardMix = (() => {
  const traits = {
    hungry: { food: 12, eat: 300, pellet: 3, contested: 1, hurry: 1.5 },
    reckless: { margin: 2, headRisk: 450, zoneRisk: 30, distance: -8 },
    hunter: { aggression: 0.6, hunt: { squeeze: 3, chase: 7, lead: 4 } },
    coward: { space: 2, territory: 0.6, margin: 10, headRisk: 1500, zoneRisk: 400, distance: 8 },
    wallHugger: { thrill: 60 },
    territorial: { territory: 1.8, home: { ...PERSONAS.sovereign.w.home, max: 6 }, hunt: PERSONAS.sovereign.w.hunt },
    tailRider: { territory: 0.5, tail: 45 },
    showOff: { powers: { price: 0.35, risk: 350, everyWay: true } }, // (a discount on safe moves, never Star’s free hand)
  };
  const names = Object.keys(traits);
  const clashes = [['coward', 'reckless'], ['coward', 'hunter'], ['coward', 'tailRider'],
    ['territorial', 'coward'], ['territorial', 'hunter'], ['territorial', 'tailRider']];
  const fits = mix => !clashes.some(([a, b]) => mix.includes(a) && mix.includes(b));
  const valid = mix => Array.isArray(mix) && (mix.length === 2 || mix.length === 3)
    && new Set(mix).size === mix.length && [...mix].every(t => names.includes(t)) && fits(mix);
  function draw() {
    const n = aiDraw() < 0.5 ? 2 : 3, mix = [];
    while (mix.length < n) {
      const pool = names.filter(t => !mix.includes(t) && fits([...mix, t]));
      mix.push(pool[Math.floor(aiDraw() * pool.length)]);
    }
    return mix;
  }
  function weights(mix) {
    const w = Object.assign({ ...DRAB }, ...mix.map(t => traits[t]));
    // Hunger makes food worth the detour. Keep the cost of a head-on
    // in apples (as in powerPick), so the meal alone never buys nerve.
    if (mix.includes('hungry')) w.headRisk *= (w.food * w.foodRange + w.eat) / (DRAB.food * DRAB.foodRange + DRAB.eat);
    if (aiDraw() < 0.5) {
      const cast = Object.values(PERSONAS).filter(p => p.w.style);
      w.style = cast[Math.floor(aiDraw() * cast.length)].w.style;
    }
    return w;
  }
  return { draw, weights, valid };
})();

DRIVERS.wildcard = function () {
  if (!memory.mix || !memory.w) {
    memory.mix ||= wildcardMix.draw();
    memory.w = wildcardMix.weights(memory.mix);
  }
  intent.w = memory.w;
  if (intent.w.home) DRIVERS.sovereign();
  else if (intent.w.hunt) pickVictim(all, intent.w.hunt);
};
