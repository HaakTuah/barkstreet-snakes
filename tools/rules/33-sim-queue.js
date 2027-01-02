// Simulator queue (#862): an exited child can still answer signal zero.
{
  const joinQueue = require('./sim-queue.js');
  function withQueue(run) {
    const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'sim-queue-'));
    const states = new Map();
    function join(pid, now, platform = 'linux') {
      const proc = { pid, platform, kill(other, signal) {
        if (signal !== 0) throw new Error('expected a probe');
        const code = states.get(other);
        if (code === 'ESRCH' || code === 'EPERM') throw Object.assign(new Error(), { code });
      } };
      return joinQueue(dir, now, proc, other => {
        const state = states.get(other);
        if (state === 'unreadable') throw new Error('no procfs');
        return `Name:\tnode\nState:\t${state || 'R'}\n`;
      });
    }
    try { run(join, states, dir); } finally { fs.rmSync(dir, { recursive: true }); }
  }

  for (const state of ['ESRCH', 'Z (zombie)']) withQueue((join, states, dir) => {
    const holder = join(1, 1);
    check('the first simulator takes the lock', holder.take());
    join(2, 2);
    const first = join(4, 3), last = join(3, 4);
    states.set(1, state);
    states.set(2, state);
    check(`a later waiter leaves stale lock recovery to the oldest (${state})`, !last.take() && holder.owner() === 1);
    check(`the oldest live waiter passes a stale ticket and lock (${state})`, first.take() && first.owner() === 4);
    check('the next simulator cannot share the lock', !last.take() && first.owner() === 4);
    first.leave();
    check('the next simulator takes its turn on release', last.take() && last.owner() === 3);
    last.leave();
    check('the lock and all tickets are gone on exit', !last.owner() && !fs.readdirSync(path.join(dir, 'barkbite-sim-queue')).length);
  });

  for (const state of ['S (sleeping)', 'T (stopped)', 'EPERM', 'unreadable', 'Z (zombie)']) withQueue((join, states) => {
    const holder = join(1, 1);
    holder.take();
    states.set(1, state);
    const platform = state === 'Z (zombie)' ? 'darwin' : 'linux';
    const next = join(2, 2, platform);
    check(`a live or uncertain owner keeps its lock (${state}, ${platform})`, !next.take() && next.owner() === 1);
  });
}
