// Guard every test entry point and prove missing isolation or cleanup fails.
// Synthetic data only. This check never starts a container or executes game code.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, matchesGlob } from 'node:path';
import browser from './browser.js';
import { remaining, clean, command, files, fingerprint, options, outcome, verify } from '../scripts/isolated.mjs';

const workflow = readFileSync(new URL('../.github/workflows/tests.yml', import.meta.url), 'utf8');
const suites = 'rules online net chatter records sw scope csp render input layout ui'.split(' ');
function coverage(text) {
  const jobs = Object.fromEntries([...text.matchAll(/^  ([a-z-]+):\n([\s\S]*?)(?=^  [a-z-]+:|(?![\s\S]))/gm)].map(m => [m[1], m[2]]));
  for (const name of ['changes', 'node-tests', 'headless', 'layout', 'ui']) {
    assert.equal(jobs[name].match(/uses: actions\/checkout@/g)?.length, 1);
    const depth = name === 'changes' ? '          fetch-depth: 0\n' : '';
    assert.match(jobs[name], new RegExp('uses: actions/checkout@[a-f0-9]{40}[^\\n]*\\n        with:\\n' + depth + '          persist-credentials: false\\n'));
    if (!depth) assert.match(jobs[name], /    steps:\n      - [*&]budget\n/);
  }
  const calls = text.split('\n').map(l => l.trim()).filter(l => /^run: .*node tools\/.*-test\.js$/.test(l));
  assert.deepEqual(calls, suites.map(s => 'run: exec node scripts/isolated.mjs node tools/' + s + '-test.js'));
  for (const [i, call] of calls.entries()) {
    assert.ok(jobs[i < 6 ? 'node-tests' : i < 10 ? 'headless' : suites[i]].includes(call));
    command(call.split(' ').slice(4), call.includes('layout-test') ? '1' : undefined);
  }
  assert.deepEqual([...jobs.layout.matchAll(/- job: (.+)/g)].map(m => m[1]), ['1', '2', '3', '4', '5']);
  assert.match(jobs.layout, /fail-fast: false/);
  assert.ok(jobs.layout.includes('LAYOUT_JOB: $' + '{{ matrix.job }}'));
  const sim = jobs['node-tests'].split('set -o pipefail')[1].trim().split('\n').slice(1).map(l => l.trim());
  assert.deepEqual(sim, [
    'for run in "1 --seed 229654" "2 --seed 293006" "1 --seed 372196"; do',
    'a=$(node scripts/isolated.mjs node tools/simulate.js $run --check | grep fingerprint)',
    'b=$(node scripts/isolated.mjs node tools/simulate.js $run --check --ahead | grep fingerprint)',
    'echo "$run: plain $a, ahead $b"', 'test -n "$a"', 'test "$a" = "$b"', 'done',
  ]);
  const cut = name => new RegExp(jobs.changes.split('          ' + name + '=$(')[1].split(" '")[1].split("'")[0]);
  const page = cut('page'), skipCode = cut('code');
  for (const f of ['game/screen.js', 'game/input.js', 'version.js', 'scripts/isolated.mjs', 'tools/browser.js']) {
    assert.ok(page.test(f));
    assert.ok(!skipCode.test(f));
  }
  assert.ok(skipCode.test('docs/example.md') && !page.test('docs/example.md'));
  assert.ok(!skipCode.test('tools/input/new part.js') && !page.test('tools/input/new part.js'));
  const guard = jobs.changes.split('if [ "$EXTERNAL" = true ]; then')[1].split('\n          fi')[0];
  const sensitive = guard.split('git diff --quiet --no-renames "$BASE" HEAD --')[1].split('|| {')[0]
    .replace(/[\\']/g, '').trim().split(/\s+/);
  const held = f => sensitive.some(p => p.startsWith(':(glob)') ? matchesGlob(f, p.slice(7)) : f === p || f.startsWith(p + '/'));
  for (const f of ['game/input.js', 'game/screen.js', 'version.js', 'tools/input/new part.js', 'docs/example.md']) assert.ok(!held(f));
  for (const f of ['scripts/isolated.mjs', '.github/workflows/tests.yml', 'index.html', 'core/.node-version', 'tools/.npmrc',
    'tools/browser.js', 'tools/package.json', 'tools/package-lock.json', 'tools/dev/audit/uses.js', 'tools/isolation-test.mjs',
    'tools/node_modules/x/y', 'node_modules/x/y', 'package.json', 'types/globals.d.ts'])
    assert.ok(held(f), f);
}
coverage(workflow);
for (const [src, dest] of [['--seed 229654', '--seed 1'], ['--check --ahead', '--check'], ['test "$a" = "$b"', 'true'],
  ['job: 5', 'job: 4'], ['persist-credentials: false', 'persist-credentials: true'], ['scripts/isolated\\.mjs|', ''],
  ['tools/browser.js tools/', 'tools/'], ['tools/dev/audit tools/', 'tools/']]) assert.throws(() => coverage(workflow.replace(src, dest)));
for (const name of [...suites.map(s => s + '-test'), 'simulate'])
  assert.throws(() => coverage(workflow.replace('scripts/isolated.mjs node tools/' + name, 'tools/' + name)));

for (const seed of ['1 --seed 229654', '2 --seed 293006', '1 --seed 372196'])
  for (const extra of [[], ['--ahead']]) assert.ok(command(['node', 'tools/simulate.js', ...seed.split(' '), '--check', ...extra]).sim);
for (const args of ['node tools/schema.js', 'node tools/sw-test.js --help', 'node tools/simulate.js 1 --seed 229654',
  'node tools/simulate.js 1 --seed 123 --check', 'node tools/layout-test.js', 'node --eval code', 'node tools/../tools/sw-test.js'])
  assert.throws(() => command(args.split(' ')));
for (const n of ['0', '6', 'all', '1 2']) assert.throws(() => command(['node', 'tools/layout-test.js'], n));
for (const n of ['1', '2', '3', '4', '5']) assert.equal(command(['node', 'tools/layout-test.js'], n).layout, n);
// The simulator prints a console.table between the numeric line and the verdict.
const table = [
  '┌─────────┬────────┬────────┬──────┐',
  '│ (index) │ name   │ rounds │ win% │',
  '├─────────┼────────┼────────┼──────┤',
  "│ 0       │ 'Fern' │ 1      │ 100  │",
  "│ 1       │ 'Reed' │ 1      │ 0    │",
  '└─────────┴────────┴────────┴──────┘',
].join('\n');
const report = (line, suffix = 'check ok\n') => 'deaths: wall 100%\n' + line + '\n' + table + '\n' + suffix;
for (const value of [0, 123, 1000000006]) {
  const line = 'fingerprint ' + value;
  assert.equal(fingerprint(report(line)), line);
}
for (const line of ['', 'fingerprint 1000000007', 'fingerprint 99999999999', 'fingerprint 01', 'fingerprint -1',
  'fingerprint 2.5', 'fingerprint 1\r::error::', 'not fingerprint 1', 'fingerprint 1 ', 'fingerprint 2\nfingerprint 3',
  'fingerprint 123\nfingerprint 123', 'check ok\nfingerprint 123'])
  assert.throws(() => fingerprint(report(line)));
for (const suffix of ['', 'check o', 'check ok', 'check ok\r\n', 'check ok\n\n', 'check ok\ntrailing',
  'check ok\ncheck ok\n', 'check ok\nfingerprint 123\n', 'fingerprint 123\ncheck ok\n'])
  assert.throws(() => fingerprint(report('fingerprint 123', suffix)));
assert.throws(() => fingerprint('check ok\nfingerprint 123\n' + table + '\n'));

const oid = 'a'.repeat(40);
const row = (name, mode = '100644', size = 1) => mode + ' blob ' + oid + '  ' + size + '\t' + name + '\0';
assert.equal(files(row('game/input.js') + row('version.js') + row('tools/input/part.js')).length, 3);
for (const bad of ['../secret', '.git/config', 'x/.git/hooks', 'x//foo', '/absolute', 'node_modules/test.js', '::annotation'])
  assert.throws(() => files(row(bad)));
for (const bad of ['', row('link', '120000'), row('nested', '160000'), row('big', '100644', 500000000)])
  assert.throws(() => files(bad));

const spec = command(['node', 'tools/input-test.js']);
const args = options(spec, '/temp', 'test=owned', 'image');
for (const arg of ['--pull=never', '--network=none', '--read-only', '--cap-drop=ALL', '--security-opt=no-new-privileges=true',
  '--user=65532:65532', '--pids-limit=320', '--log-driver=none', '--memory=3g', '--cpus=2', '--shm-size=512m'])
  assert.ok(args.includes(arg));
const config = {
  Image: 'image', State: { Status: 'created' },
  Config: { User: '65532:65532', WorkingDir: '/work', Env: ['PATH=/bin', 'HOME=/tmp', 'HOSTNAME=tests', 'CI=1', 'LANG=C.UTF-8',
    'CHROME=/chrome/chrome'], Cmd: ['/bin/node', '--import', '/guard.mjs', 'tools/input-test.js'] },
  HostConfig: {
    ReadonlyRootfs: true, Privileged: false, CapDrop: ['ALL'], SecurityOpt: ['no-new-privileges=true'], NetworkMode: 'none',
    IpcMode: 'private', CgroupnsMode: 'private', NanoCpus: 2e9, Memory: 3 * 2 ** 30, MemorySwap: 3 * 2 ** 30,
    PidsLimit: 320, ShmSize: 512 * 2 ** 20, LogConfig: { Type: 'none' },
    Ulimits: [{ Name: 'core', Hard: 0, Soft: 0 }, { Name: 'nofile', Hard: 4096, Soft: 4096 }],
    Tmpfs: { '/tmp': 'rw,noexec,nodev,nosuid,size=512m,mode=1777' },
  },
  Mounts: [['work', '/work'], ['node', '/bin/node'], ['hosts', '/etc/hosts'], ['resolver', '/etc/resolv.conf']].map(([from, Destination]) =>
    ({ Source: '/temp/' + from, Destination, Type: 'bind', RW: false })),
};
verify(config, spec, '/temp', 'image');
for (const change of [
  c => c.Config.Env.push('SECRET=synthetic'), c => c.Config.User = '0', c => c.HostConfig.Privileged = true,
  c => c.HostConfig.CapAdd = ['ALL'], c => c.HostConfig.SecurityOpt = [], c => c.HostConfig.NetworkMode = 'bridge',
  c => c.HostConfig.PidMode = 'host', c => c.HostConfig.Memory = 0, c => c.HostConfig.PidsLimit = 0,
  c => c.HostConfig.ReadonlyRootfs = false, c => c.Mounts.push({}), c => c.Mounts[0].RW = true, c => c.Config.Cmd.push('extra'),
]) {
  const c = structuredClone(config);
  change(c);
  assert.throws(() => verify(c, spec, '/temp', 'image'));
}
assert.equal(remaining('1.00', 1079), 2000);
for (const start of ['5', 'bad', '1234.00', '0.20']) assert.throws(() => remaining(start, 1081));
const exited = { Status: 'exited', ExitCode: 0 };
assert.equal(outcome(spec, exited, '::warning::synthetic\nall passed (12 checks)\n'), 'Passed tools/input-test.js (12 checks)');
for (const bad of [{ Status: 'running' }, { ExitCode: 1 }, { ExitCode: 137 }, { Error: 'timeout' }, { OOMKilled: true }])
  assert.throws(() => outcome(spec, { ...exited, ...bad }, 'all passed (12 checks)'));
for (const text of ['', 'just output', 'all passed (0 checks)', 'all passed (1234567890 checks)', 'all passed (1 checks, job 2 of 5)'])
  assert.throws(() => outcome(spec, exited, text));
const net = command(['node', 'tools/net-test.js']);
const ice = '--env=BARKBITE_LOOPBACK_ICE=1';
// Exercise the launcher's environment and the driver's argument decision with
// invented input only. No suite is loaded and no browser or server starts here.
const entry = join(import.meta.dirname, 'net-test.js');
const chrome = '/chrome/chrome';
for (const name of suites) {
  const file = name + '-test.js';
  const suite = command(['node', 'tools/' + file], name === 'layout' ? '1' : undefined);
  const flags = options(suite, '/temp', 't=owned', 'image');
  assert.equal(flags.includes(ice), name === 'net');
  if (name === 'net') assert.ok(flags.includes('--env=CHROME=' + chrome));
  assert.deepEqual(browser.peerConnectionArgs('1', chrome, join(import.meta.dirname, file)),
    name === 'net' ? ['--allow-loopback-in-peer-connection'] : []);
}
for (const flag of [undefined, '', '0', 'true', 1])
  assert.deepEqual(browser.peerConnectionArgs(flag, chrome, entry), []);
for (const executable of [undefined, '/usr/bin/chromium', chrome + '-other'])
  assert.deepEqual(browser.peerConnectionArgs('1', executable, entry), []);
for (const file of [undefined, 'net-test.js', join(import.meta.dirname, 'other', 'net-test.js'), entry + '.bak'])
  assert.deepEqual(browser.peerConnectionArgs('1', chrome, file), []);
assert.equal(outcome(net, exited, 'ok   no errors in the page\n'), 'Passed tools/net-test.js');
const layout = command(['node', 'tools/layout-test.js'], '3');
assert.throws(() => outcome(layout, exited, 'all passed (8 checks, job 2 of 5)'));
assert.equal(outcome(layout, exited, 'all passed (8 checks, job 3 of 5)'), 'Passed tools/layout-test.js (8 checks)');
assert.equal(files(row('docs/notes with spaces.md'))[0].name, 'docs/notes with spaces.md');

const id = 'b'.repeat(64), image = 'sha256:' + id, owned = { container: id, image };
const responses = [id, '', '', image, '', ''], removed = [];
await clean(async argv => {
  if (argv[1] === 'ls') assert.ok(argv.includes('--filter=label=test=owned'));
  else removed.push(argv);
  return responses.shift();
}, 'test=owned', owned);
assert.deepEqual(removed, [['container', 'rm', '-f', id], ['image', 'rm', image]]);
await assert.rejects(clean(async () => id, 'test=owned', owned));
await assert.rejects(clean(async () => '', 'test=owned', owned));
await assert.rejects(clean(async () => { throw new Error('unavailable'); }, 'test=owned', owned));
// The first scan misses an interrupted operation. A later one finds it.
// Even after removal we cannot prove no more daemon activity.
for (const kind of ['image', 'container']) {
  let sweep = 0, deleted = false;
  await assert.rejects(clean(async ([which, op]) => {
    if (which !== kind || sweep < 2 || deleted) return '';
    if (op === 'rm') deleted = true;
    return owned[kind];
  }, 'test=owned', { pending: true }, () => sweep++));
  assert.ok(deleted);
}
console.log('ok   isolated commands, selection, tracked paths, resource limits, results and cleanup');
