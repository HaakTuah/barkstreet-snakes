// Tests execute the submitted game's code, including in Node. Hosted jobs alone do not
// separate that code from the runner. Use only on a disposable Linux VM, with the
// workflow, launcher and every host-side input independently trusted before scheduling.
// Last line: yes
// Done: fail the step on any missing control, lost result, timeout or unconfirmed cleanup.
import { execFile, spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { isMainThread } from 'node:worker_threads';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const MiB = 1024 ** 2;
const env = { PATH: '/usr/bin:/bin', LC_ALL: 'C', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' };
const suites = ['rules', 'online', 'net', 'chatter', 'records', 'sw', 'scope', 'csp', 'render', 'input', 'layout', 'ui'];
const rounds = ['1 --seed 229654', '2 --seed 293006', '1 --seed 372196'];
function need(ok) { if (!ok) throw new Error('isolation check failed'); }

export function command(args, layout) {
  const [node, file, ...rest] = args;
  const sim = file === 'tools/simulate.js';
  need(node === 'node' && args.every(a => /^[\w./-]+$/.test(a)));
  if (sim) {
    need(rounds.includes(rest.slice(0, 3).join(' ')) && ['--check', '--check --ahead'].includes(rest.slice(3).join(' ')));
  } else need(!rest.length && suites.some(s => file === 'tools/' + s + '-test.js'));
  need(file === 'tools/layout-test.js' ? /^[1-5]$/.test(layout) : layout === undefined);
  const browser = ['net', 'scope', 'csp', 'render', 'input', 'layout', 'ui'].some(s => file === 'tools/' + s + '-test.js');
  return { sim, browser, layout, argv: [file, ...rest] };
}

export function fingerprint(stdout) {
  // The report prints its table after the fingerprint. Only --check prints the final verdict.
  const lines = stdout.split('\n'), found = lines.filter(line => line.includes('fingerprint'));
  need(found.length === 1 && /^fingerprint (0|[1-9]\d{0,9})$/.test(found[0]) && Number(found[0].slice(12)) < 1000000007);
  need(stdout.endsWith('\ncheck ok\n') && lines.indexOf('check ok') === lines.length - 2);
  return found[0];
}

function trustedParents(file, io) {
  for (let p = path.dirname(file); ; p = path.dirname(p)) {
    const info = io.lstatSync(p);
    need(info.isDirectory() && info.uid === 0 && !(info.mode & 0o6022) && (info.mode & 1));
    if (p === '/') return;
  }
}

function trustedFile(file, io, executable = false) {
  trustedParents(file, io);
  const info = io.lstatSync(file);
  need(info.isFile() && info.uid === 0 && !(info.mode & 0o6022) && (info.mode & 4));
  if (executable) need(info.mode & 1);
  return file;
}

// Resolve Ubuntu's /lib links before passing a system file to the loader.
function system(src) {
  const file = fs.realpathSync(src);
  if (src === '/usr/bin/dpkg-query') need(file === src);
  need(/^\/usr\/(?:bin|lib64|lib\/x86_64-linux-gnu(?:\/pulseaudio)?|share\/fonts\/truetype\/(?:liberation|noto))\/[\w.+-]+$/.test(file));
  return trustedFile(file, fs);
}

// The runner image makes these two links to its Chromium snapshot. Require
// a direct link and validate the target separately, all the way up to /.
const chromiumDir = '/usr/local/share/chromium/chrome-linux/';
const packs = ['resources.pak', 'chrome_100_percent.pak', 'chrome_200_percent.pak', 'icudtl.dat', 'locales/en-US.pak'];
const helpers = ['chrome_crashpad_handler', 'libEGL.so', 'libGLESv2.so', 'libvk_swiftshader.so', 'libvulkan.so.1'];
const snapshots = ['v8_context_snapshot.bin', 'snapshot_blob.bin', 'vk_swiftshader_icd.json'];
const chromiumFiles = new Set(['chrome', ...packs, ...helpers, ...snapshots].map(name => chromiumDir + name));
export function chromium(io) {
  let found = false;
  for (const link of ['/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    trustedParents(link, io);
    const info = io.lstatSync(link, { throwIfNoEntry: false });
    if (!info) continue;
    need(info.isSymbolicLink() && info.uid === 0 && io.readlinkSync(link) === chromiumDir + 'chrome');
    found = true;
  }
  need(found);
  const programs = {}, binaries = [];
  function include(name, binary = false, executable = false) {
    const file = trustedFile(chromiumDir + name, io, executable);
    need(!file.includes(','));
    programs[file] = '/chrome/' + name;
    if (binary) binaries.push(file);
  }
  include('chrome', true, true);
  for (const name of packs) include(name);
  for (const name of helpers)
    if (io.lstatSync(chromiumDir + name, { throwIfNoEntry: false })) include(name, true, name === 'chrome_crashpad_handler');
  for (const name of snapshots)
    if (io.lstatSync(chromiumDir + name, { throwIfNoEntry: false })) include(name);
  return { programs, binaries };
}

export function remaining(start, now) {
  need(/^\d+\.\d+$/.test(start) && Number(start) <= now);
  const ms = Math.floor((18 * 60 - (now - Number(start))) * 1000);
  need(ms > 0);
  return ms;
}

const budget = () => remaining(process.env.TEST_START, Number(fs.readFileSync('/proc/uptime', 'utf8').split(' ')[0]));

function execute(file, args, options = {}) {
  const r = spawnSync(system(file), args, { cwd: '/', env, encoding: 'utf8', maxBuffer: MiB, timeout: Math.min(budget(), 30000), killSignal: 'SIGKILL', ...options });
  need(!r.error && r.status === 0);
  if (file === '/usr/bin/dpkg-query') need(!r.stderr);
  return r.stdout;
}

// No working tree, archive filters, symlinks, submodules or untracked package installs.
export function files(list) {
  const all = list.split('\0');
  need(all.pop() === '' && all.length > 0 && all.length <= 10000);
  let total = 0;
  return all.map(row => {
    const m = /^100(?:644|755) blob ([0-9a-f]{40}) +(\d+)\t([^\x00-\x1f\x7f\ufffd]+)$/.exec(row);
    need(m && m[3].length <= 512 && !m[3].includes('::') && !m[3].split('/').some(p => ['', '.', '..', '.git', 'node_modules'].includes(p.toLowerCase())));
    need((total += Number(m[2])) <= 48 * MiB);
    return { oid: m[1], size: Number(m[2]), name: m[3] };
  });
}

function write(file, data, mode = 0o444) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o755 });
  fs.writeFileSync(file, data, { flag: 'wx', mode });
}

function snapshot(work, sha) {
  const git = (args, options) => execute('/usr/bin/git', ['--no-replace-objects', ...args], { cwd: process.cwd(), ...options });
  need(/^[0-9a-f]{40}$/.test(sha) && git(['rev-parse', 'HEAD']).trim() === sha);
  const tree = git(['rev-parse', 'HEAD^{tree}']).trim();
  need(/^[0-9a-f]{40}$/.test(tree));
  const list = files(git(['ls-tree', '-lrz', tree], { maxBuffer: 4 * MiB }));
  const bytes = git(['cat-file', '--batch'], { input: list.map(f => f.oid + '\n').join(''), encoding: 'buffer', maxBuffer: 50 * MiB });
  let pos = 0;
  for (const { oid, size, name } of list) {
    const header = oid + ' blob ' + size + '\n';
    need(bytes.toString('utf8', pos, pos + header.length) === header);
    pos += header.length;
    const blob = bytes.subarray(pos, pos + size);
    need(createHash('sha1').update('blob ' + size + '\0').update(blob).digest('hex') === oid);
    write(work + '/' + name, blob);
    pos += size;
    need(bytes[pos++] === 10);
  }
  need(pos === bytes.length && fs.readFileSync(work + '/scripts/isolated.mjs').equals(fs.readFileSync(import.meta.filename)));
  const version = fs.readFileSync(work + '/core/.node-version', 'utf8').trim();
  need(version === process.versions.node);
  const sums = fs.readFileSync(work + '/core/scripts/node.sh', 'utf8').split('\n');
  const line = sums.find(l => l.trimStart().startsWith(version + '-x86_64) arch=x64 sum='));
  const sum = line?.match(/sum=([0-9a-f]{64}) /)?.[1];
  const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  need(sum && hash('/proc/self/exe') === sum && hash(process.execPath) === sum);
  console.error('Testing commit ' + sha + ' tree ' + tree + ' Node ' + version);
  return sum;
}

// Record only the fixed browser files and resolved public system sources.
// Never record a loader line, staging path, checkout file or process environment.
const library = /^\/usr\/(?:lib64|lib\/x86_64-linux-gnu(?:\/pulseaudio)?)\/(?:lib|ld-)[\w.+-]+\.(?:so(?:\.[\w.+-]+)?|chk)$/;
const font = /^\/usr\/share\/fonts\/truetype\/(?:liberation\/Liberation(?:Mono|Sans|Serif)-(?:Regular|Bold|Italic|BoldItalic)|noto\/NotoColorEmoji)\.ttf$/;
const notices = ['/usr/share/doc/fonts-liberation/copyright', '/usr/share/doc/fonts-noto-color-emoji/copyright'];
function rows(text, count) {
  const lines = text.split('\n');
  need(lines.pop() === '' && lines.length === count);
  return lines;
}

// Query the host database once for literal canonical /usr paths, once for
// their exact installed owners. Reject diversions, missing and shared files.
function packages(paths, query) {
  const files = paths.filter(file => file !== 'node' && !chromiumFiles.has(file));
  need(files.length);
  const owners = new Map(), versions = new Map();
  for (const row of rows(query(['--search', '--', ...files]), files.length)) {
    const m = /^([a-z0-9][a-z0-9+.-]{1,79}(?::(?:amd64|all))?): (\/usr\/.*)$/.exec(row);
    need(m && files.includes(m[2]) && !owners.has(m[2]));
    owners.set(m[2], m[1]);
  }
  const names = [...new Set(owners.values())].sort();
  need(new Set(names.map(name => name.split(':')[0])).size === names.length);
  const format = '--showformat=${binary:Package}\\t${Architecture}\\t${Version}\\t${db:Status-Status}\\n';
  for (const row of rows(query(['--show', format, '--', ...names]), names.length)) {
    const fields = row.split('\t'), [name, arch, version, status] = fields;
    need(fields.length === 4 && names.includes(name) && !versions.has(name) && status === 'installed');
    need(['amd64', 'all'].includes(arch) && (!name.includes(':') || name.endsWith(':' + arch)));
    need(version.length <= 96 && /^(?:\d+:)?[0-9][a-zA-Z0-9.+~-]*$/.test(version));
    versions.set(name, { package: name, arch, version });
  }
  return new Map(files.map(file => [file, versions.get(owners.get(file))]));
}

export function inventory(stage, query, emit) {
  const inputs = new Map();
  function add(file, sum) {
    need(typeof file === 'string' && file.length <= 160 && !file.includes('..'));
    need(file === 'node' || chromiumFiles.has(file) || library.test(file) || font.test(file) || notices.includes(file));
    need(typeof sum === 'string' && /^[0-9a-f]{64}$/.test(sum));
    need(inputs.has(file) ? inputs.get(file) === sum : inputs.size < 384);
    inputs.set(file, sum);
  }
  let attribution;
  try {
    stage(add);
    need(inputs.has('node'));
    attribution = packages([...inputs.keys()].sort(), query);
  } finally {
    const keys = [...inputs.keys()].sort(), complete = !!attribution;
    for (let offset = 0; offset < Math.max(1, keys.length); offset += 8) {
      const items = keys.slice(offset, offset + 8).map(source => ({
        source, sha256: inputs.get(source), ...attribution?.get(source)
      }));
      emit(JSON.stringify({ event: 'isolated-runtime', complete, offset, total: keys.length, items }));
    }
  }
}

// Browser files are bound, never copied. Hash them with constant memory and
// the same deadline as the rest of setup, without running the browser.
export function browserSum(file, io, check) {
  need(chromiumFiles.has(file));
  const hash = createHash('sha256'), block = Buffer.alloc(MiB);
  const fd = io.openSync(file, 'r');
  try {
    for (;;) {
      check();
      const n = io.readSync(fd, block, 0, block.length, null);
      if (!n) return hash.digest('hex');
      hash.update(block.subarray(0, n));
    }
  } finally { io.closeSync(fd); }
}

// Import only the installed runtime. ldd sees trusted binaries only, never a file
// supplied by the checkout. No shell, package manager, Chrome setuid helper or home.
function runtime(dir, spec, pin, record) {
  const root = dir + '/root', lib = '/usr/lib/x86_64-linux-gnu/';
  const binaries = new Set();
  function copy(src, dest = src, binary = false) {
    const file = src === import.meta.filename ? null : system(src);
    if (file) {
      if (src.startsWith('/usr/share/fonts/')) need(file === src);
      else need(file.startsWith(lib) || file.startsWith('/usr/lib64/'));
    }
    const source = file ?? src;
    const stat = fs.statSync(source);
    need(stat.isFile() && !(stat.mode & 0o6000));
    const bytes = fs.readFileSync(source);
    write(root + dest, bytes, binary ? 0o555 : 0o444);
    if (file) record(file, createHash('sha256').update(bytes).digest('hex'));
    if (binary) binaries.add(src);
  }
  // Keep large executables out of repeated imports. Stage the pinned Node
  // under a neutral path so its bind never names the runner's tool cache.
  fs.copyFileSync(process.execPath, dir + '/node', fs.constants.COPYFILE_EXCL);
  fs.chmodSync(dir + '/node', 0o555);
  need(createHash('sha256').update(fs.readFileSync(dir + '/node')).digest('hex') === pin);
  record('node', pin);
  binaries.add(dir + '/node');
  copy(import.meta.filename, '/guard.mjs');
  write(root + '/etc/passwd', 'test:x:65532:65532:test:/tmp:/bin/false\n');
  write(root + '/etc/group', 'test:x:65532:\n');
  write(root + '/etc/nsswitch.conf', 'hosts: files\n');
  if (spec.browser) {
    const installed = chromium(fs);
    spec.programs = installed.programs;
    for (const file of Object.keys(spec.programs)) record(file, browserSum(file, fs, budget));
    for (const binary of installed.binaries) binaries.add(binary);
    browserSupport(root, lib, copy, record);
  }
  dependencies(spec, binaries, root, copy);
  execute('/usr/bin/tar', ['-cf', dir + '/runtime.tar', '--owner=0', '--group=0', '--numeric-owner', '-C', root, '.']);
}

// The markers catch missing or cut-off notices. Authenticity depends on
// the trusted runner package. Preserve all its bytes, including other terms.
export function fontNotice(family, bytes) {
  need(family === 'liberation' || family === 'noto');
  need(Buffer.isBuffer(bytes) && bytes.length <= 128 * 1024);
  const text = bytes.toString('utf8').replace(/\s+/g, ' ').toLowerCase();
  need(!/[\0\ufffd]/.test(text) && text.includes('copyright') && text.includes('google'));
  if (family === 'liberation') need(text.includes('red hat'));
  need(/sil open font license,? version 1\.1\b(?!\.\d)/.test(text));
  for (const part of ['permission & conditions', 'termination', 'disclaimer', 'other dealings in the font software'])
    need(text.includes(part));
  return bytes;
}

function copyFontNotice(root, family, record) {
  const file = family === 'liberation' ? notices[0] : notices[1];
  trustedFile(file, fs);
  need(fs.statSync(file).size <= 128 * 1024);
  const bytes = fontNotice(family, fs.readFileSync(file));
  write(root + '/fonts/' + family + '/copyright', bytes);
  record(file, createHash('sha256').update(bytes).digest('hex'));
}

// NSS loads these modules at runtime. Keep their adjacent integrity files.
// Use only the named Ubuntu fonts. The game's own fonts remain in /work.
function browserSupport(root, lib, copy, record) {
  for (const name of ['libsoftokn3', 'libfreebl3', 'libfreeblpriv3']) {
    copy(lib + name + '.so', lib + name + '.so', true);
    copy(lib + name + '.chk');
  }
  copy(lib + 'libnssckbi.so', lib + 'libnssckbi.so', true);
  write(root + '/etc/fonts/fonts.conf', '<fontconfig><dir>/fonts</dir><cachedir>/tmp/fonts</cachedir></fontconfig>');
  const fonts = '/usr/share/fonts/truetype/';
  copyFontNotice(root, 'liberation', record);
  for (const face of ['Sans', 'Serif', 'Mono']) for (const style of ['Regular', 'Bold', 'Italic', 'BoldItalic']) {
    const name = 'liberation/Liberation' + face + '-' + style + '.ttf';
    copy(fonts + name, '/fonts/' + name);
  }
  const emoji = 'noto/NotoColorEmoji.ttf';
  if (fs.existsSync(fonts + emoji)) {
    copyFontNotice(root, 'noto', record);
    copy(fonts + emoji, '/fonts/' + emoji);
  }
  need(fs.existsSync(root + '/fonts'));
}

function dependencies(spec, binaries, root, copy) {
  const libs = new Set();
  for (const file of binaries) {
    const list = execute('/usr/bin/ldd', [file]);
    need(!list.includes('not found'));
    for (const [, name] of list.matchAll(/(?:=> |\t)(\/\S+) \(0x/g)) {
      need(/^\/(?:usr\/)?lib(?:64)?\/[\w./+-]+$/.test(name) || name.startsWith(path.dirname(file) + '/'));
      if (/^\/(?:usr\/)?lib(?:64)?\/(?:x86_64-linux-gnu\/(?:pulseaudio\/)?)?[\w.+-]+$/.test(name)) libs.add(name);
      else need(Object.hasOwn(spec.programs ?? {}, name));
    }
  }
  for (const src of libs) if (!fs.existsSync(root + src)) copy(src, src, true);
}

const fixed = { PATH: '/bin', HOME: '/tmp', HOSTNAME: 'tests', LANG: 'C.UTF-8', CI: '1' };
const environment = spec => ({ ...fixed, ...(spec.argv[0] === 'tools/net-test.js' && { BARKBITE_LOOPBACK_ICE: '1' }), ...(spec.browser && { CHROME: '/chrome/chrome' }), ...(spec.layout && { LAYOUT_JOB: spec.layout }) });
const entries = obj => Object.entries(obj).map(([k, v]) => k + '=' + v);
const same = (a, b) => a.length === b.length && a.every(x => b.includes(x)) && b.every(x => a.includes(x));
const binds = (spec, dir) => Object.entries({ [dir + '/work']: '/work', [dir + '/node']: '/bin/node', [dir + '/resolver']: '/etc/resolv.conf',
  [dir + '/hosts']: '/etc/hosts', ...spec.programs });
export function options(spec, dir, label, image) {
  return ['create', '--pull=never', '--label', label, '--hostname=tests', '--user=65532:65532', '--workdir=/work',
    '--network=none', '--ipc=private', '--cgroupns=private', '--read-only', '--cap-drop=ALL', '--security-opt=no-new-privileges=true',
    '--cpus=2', '--memory=3g', '--memory-swap=3g', '--pids-limit=320', '--ulimit=core=0:0', '--ulimit=nofile=4096:4096',
    '--tmpfs=/tmp:rw,noexec,nodev,nosuid,size=512m,mode=1777', '--shm-size=512m', '--log-driver=none',
    ...entries(environment(spec)).map(v => '--env=' + v),
    ...binds(spec, dir).map(([from, to]) => '--mount=type=bind,src=' + from + ',dst=' + to + ',readonly,bind-recursive=disabled'),
    image, '/bin/node', '--import', '/guard.mjs', ...spec.argv];
}

export function verify({ Config: c, HostConfig: h, Mounts: mounts, Image, State }, spec, dir, image) {
  need(Image === image && State.Status === 'created' && c.User === '65532:65532' && c.WorkingDir === '/work');
  need(same(c.Env, entries(environment(spec))) && !c.Entrypoint?.length && !c.Volumes);
  need(JSON.stringify(c.Cmd) === JSON.stringify(['/bin/node', '--import', '/guard.mjs', ...spec.argv]));
  verifyPrivileges(h);
  verifyLimits(h);
  need(mounts.length === binds(spec, dir).length && binds(spec, dir).every(([from, to]) =>
    mounts.some(m => m.Source === from && m.Destination === to && m.Type === 'bind' && m.RW === false)));
}

function verifyPrivileges(h) {
  need(h.ReadonlyRootfs && !h.Privileged && !h.CapAdd?.length && same(h.CapDrop, ['ALL']) && same(h.SecurityOpt, ['no-new-privileges=true']));
  need(!h.PidMode && !h.UTSMode && h.IpcMode === 'private' && h.CgroupnsMode === 'private' && h.NetworkMode === 'none');
  need(!h.Devices?.length && !h.DeviceRequests?.length);
}

function verifyLimits(h) {
  need(h.Ulimits.some(u => u.Name === 'core' && u.Hard === 0 && u.Soft === 0));
  need(h.Ulimits.some(u => u.Name === 'nofile' && u.Hard === 4096 && u.Soft === 4096));
  need(h.NanoCpus === 2e9 && h.Memory === 3072 * MiB && h.MemorySwap === h.Memory && h.PidsLimit === 320);
  need(h.ShmSize === 512 * MiB && h.LogConfig.Type === 'none');
  need(Object.keys(h.Tmpfs).length === 1 && h.Tmpfs['/tmp'] === 'rw,noexec,nodev,nosuid,size=512m,mode=1777');
}

// Node imports this copy inside the container before reading the suite.
function preflight() {
  const spec = command(['node', path.relative('/work', process.argv[1]), ...process.argv.slice(2)], process.env.LAYOUT_JOB);
  need(process.getuid() === 65532 && process.getgid() === 65532 && process.cwd() === '/work');
  need(same(entries(process.env), entries(environment(spec))) && same(Object.keys(os.networkInterfaces()), ['lo']));
  const status = fs.readFileSync('/proc/self/status', 'utf8');
  need(/^NoNewPrivs:\s+1$/m.test(status) && /^Seccomp:\s+2$/m.test(status));
  for (const cap of ['Inh', 'Prm', 'Eff', 'Bnd', 'Amb']) need(new RegExp('^Cap' + cap + ':\\s+0+$', 'm').test(status));
  need(fs.readFileSync('/etc/resolv.conf').length === 0 && !fs.existsSync('/work/.git'));
  const limit = file => fs.readFileSync('/sys/fs/cgroup/' + file, 'utf8').trim();
  const [quota, period] = limit('cpu.max').split(' ').map(Number);
  need(quota > 0 && quota === 2 * period && limit('memory.max') === String(3072 * MiB));
  need(limit('memory.swap.max') === '0' && limit('pids.max') === '320');
  for (const dir of ['/tmp', '/dev/shm']) {
    const stats = fs.statfsSync(dir);
    need(stats.bsize * stats.blocks === 512 * MiB);
  }
}

// An interrupted create/import can finish after the client disappears. Settle
// acknowledged operations first. Sweep by unique label again on lost replies,
// but never treat even an empty second sweep as proof in that case.
export async function clean(docker, label, owned, delay) {
  const sweep = async (kind, expected) => {
    const list = () => docker([kind, 'ls', '-aq', '--no-trunc', '--filter=label=' + label]);
    const id = (await list()).trim();
    need(!expected || id === expected);
    if (id) {
      need((kind === 'image' ? /^sha256:[0-9a-f]{64}$/ : /^[0-9a-f]{64}$/).test(id));
      await docker([kind, 'rm', ...(kind === 'container' ? ['-f'] : []), id]);
    }
    need(!(await list()).trim());
  };
  if (owned.pending) {
    for (let i = 0; i < 3; i++) {
      await delay();
      for (const kind of ['container', 'image']) await sweep(kind).catch(() => {});
    }
    throw new Error('lost daemon acknowledgement');
  }
  await sweep('container', owned.container);
  await sweep('image', owned.image);
}

// A known completion line detects truncation or empty successes. It cannot
// attest to the behaviour under test. Never print a line supplied by a suite.
export function outcome(spec, state, out) {
  need(state.Status === 'exited' && state.ExitCode === 0 && !state.OOMKilled && !state.Error);
  if (spec.sim) return fingerprint(out);
  const last = out.trimEnd().split('\n').at(-1);
  const name = spec.argv[0].split('/')[1].split('-')[0];
  const fixedEnd = { scope: 'all scope checks passed', records: 'all good', sw: 'all sw checks passed', net: 'ok   no errors in the page' };
  if (name in fixedEnd) need(last === fixedEnd[name]);
  else if (name === 'online') need(last.startsWith('ok: crossed, once at least:') && out.includes('guest matched the host every tick'));
  else if (name === 'rules' || name === 'chatter') need(/^all good \([1-9]\d* checks\)$/.test(last));
  else {
    const summary = /^all passed \(([1-9]\d{0,8}) checks(?:, job ([1-5]) of 5)?\)$/.exec(last);
    need(summary && summary[2] === spec.layout);
    return 'Passed ' + spec.argv[0] + ' (' + summary[1] + ' checks)';
  }
  return 'Passed ' + spec.argv[0];
}

async function isolatedRun(spec, dir, label, owned, docker, signal) {
  owned.stage = 'import';
  signal.throwIfAborted();
  owned.started = owned.pending = true;
  const image = (await docker(['image', 'import', '--change=LABEL ' + label, dir + '/runtime.tar'])).trim();
  need(/^sha256:[0-9a-f]{64}$/.test(image));
  owned.image = image;
  owned.pending = false;
  signal.throwIfAborted();
  owned.stage = 'create';
  owned.pending = true;
  const id = (await docker(options(spec, dir, label, image))).trim();
  need(/^[0-9a-f]{64}$/.test(id));
  owned.container = id;
  owned.pending = false;
  owned.stage = 'container controls';
  const inspect = async () => JSON.parse(await docker(['container', 'inspect', id]))[0];
  verify(await inspect(), spec, dir, image);
  owned.stage = 'isolated suite';
  const out = await docker(['start', '--attach', id]);
  owned.stage = 'completion check';
  return outcome(spec, (await inspect()).State, out);
}

// A failed daemon sweep must still remove scratch. Neither a failed removal
// nor a lost daemon acknowledgement can be recorded as verified.
export async function teardown(owned, remove, erase) {
  owned.cleanup = 'uncertain';
  try {
    if (owned.started) await remove();
  } finally { erase(); }
  need(!owned.pending);
  owned.cleanup = owned.started ? 'verified' : 'never-started';
}

async function run(spec, sha, owned) {
  need(process.platform === 'linux' && process.arch === 'x64' && process.env.RUNNER_ENVIRONMENT === 'github-hosted');
  need(process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REPOSITORY === 'HaakTuah/barkstreet-snakes');
  const cli = system('/usr/bin/docker');
  const label = 'snakes.test=' + randomUUID();
  const controller = new AbortController(), cancel = () => controller.abort();
  const timer = setTimeout(cancel, budget());
  let dir, result;
  const docker = async (args, cleanup) => {
    if (!cleanup) controller.signal.throwIfAborted();
    // Do not detach from a mutation on cancellation. Await its returned ID,
    // bounded by the job deadline. A lost reply requires VM disposal.
    const signal = cleanup ?? (owned.pending ? undefined : controller.signal);
    const timeout = cleanup ? 3000 : Math.min(budget(), args[0] === 'start' ? 18 * 60000 : 90000);
    const r = await promisify(execFile)(cli, ['--config=' + dir + '/config', '--host=unix:///var/run/docker.sock', ...args],
      { env, cwd: '/', timeout, signal, killSignal: 'SIGKILL', maxBuffer: 2 * MiB });
    if (args[0] !== 'start') need(!r.stderr.trim());
    return r.stdout;
  };
  process.on('SIGINT', cancel);
  process.on('SIGTERM', cancel);
  try {
    process.umask(0o022);
    dir = fs.mkdtempSync('/tmp/snakes-');
    const pin = snapshot(dir + '/work', sha);
    owned.stage = 'runtime';
    fs.mkdirSync(dir + '/config');
    write(dir + '/resolver', '');
    write(dir + '/hosts', '127.0.0.1 localhost tests\n');
    inventory(add => runtime(dir, spec, pin, add), args => execute('/usr/bin/dpkg-query', args), line => console.error(line));
    result = await isolatedRun(spec, dir, label, owned, docker, controller.signal);
  } catch (err) {
    const reason = controller.signal.aborted ? 'cancelled or timed out' :
      err.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER' ? 'output limit' : Number.isInteger(err.code) ? 'exit ' + err.code : 'unverified';
    console.error('Isolation failed during ' + owned.stage + ' (' + reason + ').');
    throw new Error();
  } finally {
    await teardown(owned, () => {
      const limit = AbortSignal.timeout(6500);
      return clean(args => docker(args, limit), label, owned, () => new Promise(resolve => setTimeout(resolve, 400)));
    }, () => {
      try {
        if (dir) {
          fs.rmSync(dir, { recursive: true });
          need(!fs.lstatSync(dir, { throwIfNoEntry: false }));
        }
      } finally {
        clearTimeout(timer);
        process.off('SIGINT', cancel);
        process.off('SIGTERM', cancel);
      }
    });
  }
  controller.signal.throwIfAborted();
  budget();
  console.log(result);
}

if (import.meta.filename === '/guard.mjs') {
  if (isMainThread) preflight();
} else if (import.meta.filename === process.argv[1]) {
  const start = performance.now(), job = process.env.GITHUB_JOB, sha = process.env.GITHUB_SHA;
  const owned = { stage: 'tracked files', cleanup: 'never-started' };
  let spec, passed = false;
  try {
    need(['node-tests', 'headless', 'layout', 'ui'].includes(job) && /^[0-9a-f]{40}$/.test(sha));
    spec = command(process.argv.slice(2), process.env.LAYOUT_JOB);
    await run(spec, sha, owned);
    passed = true;
  }
  catch {
    console.error('FAIL: scripts/isolated.mjs could not verify the test and cleanup. Mend: discard the VM, check the failing stage and runtime limits, fix the cause and verify on a fresh hosted runner.');
    process.exitCode = 1;
  }
  finally {
    if (spec) console.error(JSON.stringify({ event: 'isolated-test', job, sha, file: spec.argv[0], layout: spec.layout,
      args: spec.argv.slice(1), elapsedMs: Math.round(performance.now() - start), cleanup: owned.cleanup, passed }));
    else console.error(JSON.stringify({ event: 'isolated-cleanup', cleanup: owned.cleanup }));
  }
}
