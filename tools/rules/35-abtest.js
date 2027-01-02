// Head-to-head identity (#871): seat order must not change fractional survival times.
{
  const { sidesOf, judge } = require('./abtest.js');
  const times = [245482.52453189113, 245482.52453189113, 100236.7052941762, 201562.52453189113];
  const half = parity => ({ per: Object.fromEntries(times.map((aliveMs, i) =>
    ['seat' + i, { rounds: 1, aliveMs, flashes: 1, deaths: {}, versus: +(i % 2 === parity) }])) });
  const even = half(0), odd = half(1);
  const { A, B } = sidesOf(even, odd);
  check('swapped seats give exactly the same fractional total', A.aliveMs === B.aliveMs && !Number.isInteger(A.aliveMs));
  const rows = (a, b) => judge([a], [b], { groups: ['side', 'powers'] }).results;
  check('identical play gives zero differences and intervals', rows(A, B).every(({ m }) => m.diff === 0 && m.lo === 0 && m.hi === 0));

  const step = 2 ** -33; // One representable step at this total.
  even.per.seat0.aliveMs += step;
  const changed = sidesOf(even, odd);
  check('a real difference of one step survives', changed.B.aliveMs - changed.A.aliveMs === step);
  const diff = key => rows(changed.A, changed.B).find(({ row }) => row.key === key).m.diff;
  check('living longer raises survival and lowers flashes per minute', diff('side.alive') > 0 && diff('flashes') < 0);
}
