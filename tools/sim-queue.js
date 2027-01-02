// Each run leaves a ticket (when it came, its pid). Without tickets, runs
// started back to back by abtest could keep jumping ahead of a waiting run.
const fs = require('fs');
const path = require('path');

const status = pid => fs.readFileSync(`/proc/${pid}/status`, 'utf8');
module.exports = function joinQueue(dir, now, proc = process, readStatus = status) {
  const lock = path.join(dir, 'barkbite-sim.lock'), queue = path.join(dir, 'barkbite-sim-queue');
  const ticket = path.join(queue, `${String(now).padStart(15, '0')}-${proc.pid}`);
  try { fs.mkdirSync(queue, { recursive: true }); fs.writeFileSync(ticket, ''); } catch {}
  const drop = () => { try { fs.unlinkSync(ticket); } catch {} };
  const owner = () => { try { return Number(fs.readFileSync(lock, 'utf8')); } catch { return 0; } };

  function alive(pid) {
    try { proc.kill(pid, 0); } catch (e) { return e.code === 'EPERM'; }
    // Signal zero also succeeds for an exited child still awaiting collection.
    // Keep the lock unless Linux positively identifies a zombie.
    if (proc.platform === 'linux') {
      try { return !/^State:[ \t]+Z\b/m.test(readStatus(pid)); } catch {}
    }
    return true;
  }

  function first() {
    let names;
    try { names = fs.readdirSync(queue).sort(); } catch { return true; }
    for (const n of names) {
      if (path.join(queue, n) === ticket) return true;
      if (alive(Number(n.split('-')[1]))) return false;
      try { fs.unlinkSync(path.join(queue, n)); } catch {}
    }
    return true; // Our ticket couldn't be written: wait by the lock alone.
  }

  function take() {
    // Only the oldest waiter may clear a stale lock. A second cleaner
    // could unlink the first waiter's new lock.
    if (!first()) return false;
    const pid = owner();
    if (pid && !alive(pid)) {
      if (!first() || owner() !== pid) return false;
      try { fs.unlinkSync(lock); } catch {}
    }
    try { fs.writeFileSync(lock, String(proc.pid), { flag: 'wx' }); } catch { return false; }
    drop();
    return true;
  }

  function leave() {
    drop();
    try { if (owner() === proc.pid) fs.unlinkSync(lock); } catch {}
  }
  return { take, owner, leave };
};
