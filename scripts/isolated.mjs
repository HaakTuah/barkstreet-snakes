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

function pathName(name) {
  need(name.length <= 512 && !/[\x00-\x1f\x7f\ufffd]/.test(name) && !name.includes('::'));
  need(!name.split('/').some(p => ['', '.', '..', '.git', 'node_modules'].includes(p.toLowerCase())));
}

// Use only raw Git data. No shell counts, quoted filenames or partly read
// records can stand in for an affirmative decision to skip a test.
function changedPaths(data) {
  const fields = data.split('\0', 40002), paths = new Map();
  need(fields.pop() === '' && fields.length <= 40000 && fields.length % 2 === 0);
  for (let i = 0; i < fields.length; i += 2) {
    const status = fields[i], name = fields[i + 1];
    pathName(name);
    need(/^[ADMT]$/.test(status) && !paths.has(name));
    paths.set(name, status);
  }
  return paths;
}

function selection(paths, base, sha, read) {
  const pages = ['index.html', 'style/', 'fonts/', 'render/', 'game/', 'chatter/', 'audio/', 'online.js', 'net.js',
    'records.js', 'lineup.js', 'scores-screen.js', 'sw.js', 'update.js', 'version.js', 'tools/layout-test.js', 'tools/layout/',
    'tools/ui-test.js', 'tools/ui/', 'tools/parts.js', 'tools/browser.js', 'scripts/isolated.mjs', '.github/workflows/tests.yml'];
  const skip = /^(docs\/|tools\/dev\/(?!audit\/(uses|free-names)\.js$)|\.claude\/)|\.md$/;
  const pin = /(haaktuah\/agent-core\/\.github\/workflows\/[a-z0-9._-]+\.ya?ml@)[0-9a-f]{40}/gi;
  let code = false, copy = false, page = false;
  for (const [name, status] of paths) {
    if (pages.some(prefix => name.startsWith(prefix))) page = true;
    if (name.startsWith('core/scripts/')) copy = true;
    if (name.startsWith('core/') && name !== 'core/.node-version') continue;
    if (status === 'M' && name.startsWith('.github/workflows/')) {
      const normalized = rev => {
        const text = read(['cat-file', 'blob', rev + ':' + name]);
        need(!text.includes('\0'));
        return text.replace(pin, '$1\0');
      };
      const old = normalized(base), current = normalized(sha);
      if (old && old === current) continue;
    }
    if (!skip.test(name)) code = true;
  }
  return 'code=' + code + '\ncopy=' + (!code && copy) + '\npage=' + page + '\n';
}

export function selectChanges(base, sha, push, git) {
  need(typeof push === 'boolean');
  for (const id of [base, sha]) need(typeof id === 'string' && /^[0-9a-f]{40}$/.test(id));
  function read(args, input) {
    const r = git(args, input);
    need(!r.error && r.signal === null && r.status === 0 && Buffer.isBuffer(r.stderr) && !r.stderr.length);
    need(Buffer.isBuffer(r.stdout) && r.stdout.length <= 8 * MiB);
    const data = r.stdout.toString('utf8');
    need(!data.includes('\ufffd'));
    return data;
  }
  // The batch protocol distinguishes an absent previous commit from a failed lookup.
  if (push) {
    const type = read(['cat-file', '--batch-check=%(objecttype)'], base + '\n');
    if (type === base + ' missing\n') return 'code=true\ncopy=false\npage=true\n';
    need(type === 'commit\n');
  }
  // A move must count at both its old and new paths.
  const data = read(['diff', '--no-renames', '--no-ext-diff', '--no-textconv', '--name-status', '-z', base, sha, '--']);
  return selection(changedPaths(data), base, sha, read);
}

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
  need(/^\/usr\/(?:bin|lib64|lib\/x86_64-linux-gnu(?:\/pulseaudio)?)\/[\w.+-]+$/.test(file));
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
  need(typeof list === 'string' && Buffer.byteLength(list) <= 4 * MiB);
  const all = list.split('\0', 10002);
  need(all.pop() === '' && all.length > 0 && all.length <= 10000);
  let total = 0;
  return all.map(row => {
    const m = /^100(?:644|755) blob ([0-9a-f]{40}) +(\d+)\t([^\x00-\x1f\x7f\ufffd]+)$/.exec(row);
    need(m);
    pathName(m[3]);
    need((total += Number(m[2])) <= 48 * MiB);
    return { oid: m[1], size: Number(m[2]), name: m[3] };
  });
}

function write(file, data, mode = 0o444) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o755 });
  fs.writeFileSync(file, data, { flag: 'wx', mode });
}

export function copyBlobs(list, git, save) {
  // spawnSync also uses its output encoding to convert string input.
  const input = Buffer.from(list.map(f => f.oid + '\n').join(''), 'ascii');
  const bytes = git(['cat-file', '--batch'], { input, encoding: null, maxBuffer: 50 * MiB });
  need(Buffer.isBuffer(bytes));
  let pos = 0;
  for (const { oid, size, name } of list) {
    const header = oid + ' blob ' + size + '\n';
    need(bytes.toString('utf8', pos, pos + header.length) === header);
    pos += header.length;
    const blob = bytes.subarray(pos, pos + size);
    need(createHash('sha1').update('blob ' + size + '\0').update(blob).digest('hex') === oid);
    save(name, blob);
    pos += size;
    need(bytes[pos++] === 10);
  }
  need(pos === bytes.length);
}

function snapshot(work, sha, owned) {
  const git = (args, options) => execute('/usr/bin/git', ['--no-replace-objects', ...args], { cwd: process.cwd(), ...options });
  need(/^[0-9a-f]{40}$/.test(sha) && git(['rev-parse', 'HEAD']).trim() === sha);
  const tree = git(['rev-parse', 'HEAD^{tree}']).trim();
  need(/^[0-9a-f]{40}$/.test(tree));
  const list = files(git(['ls-tree', '-lrz', tree], { maxBuffer: 4 * MiB }));
  owned.stage = 'tracked blobs';
  copyBlobs(list, git, (name, blob) => write(work + '/' + name, blob));
  owned.stage = 'launcher identity';
  need(fs.readFileSync(work + '/scripts/isolated.mjs').equals(fs.readFileSync(import.meta.filename)));
  owned.stage = 'Node pin';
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
// GitHub runner image ubuntu26/20261220.41. See docs/developing.md, CI isolation.
export const fontPins = Object.freeze({
  '/usr/share/doc/fonts-liberation/copyright': 'f32df582a2aab128c07b2f7e36e7b928dc5f6bd82657b905c04f91459f9e5cf9',
  '/usr/share/doc/fonts-noto-color-emoji/copyright': '3720722d2046accb40e1696f096b57c658b0b47d74031b3d114cf7545b840b3c',
  '/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf': '50464e64aaadea741fb9516748aee296d570439406be11d63df22294e77ba867',
  '/usr/share/fonts/truetype/liberation/LiberationMono-BoldItalic.ttf': '291872531f0e8013df602c412fc570241860e41b1fa1b7972537c27a19024d4d',
  '/usr/share/fonts/truetype/liberation/LiberationMono-Italic.ttf': '35c3116d4366eb0e58494d8e432d4ee0c60c5735c7f775ffc096008bd2907c74',
  '/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf': 'd18235f1e874771f4eaec3ddd6ddb4db849d334bdc6930c5c2185d9344834e62',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf': 'b72c65e551d653b54217ffad0d1454ce0657e4e8d4a28bcc79e0acd2598f4bf3',
  '/usr/share/fonts/truetype/liberation/LiberationSans-BoldItalic.ttf': '64263238517af60213cdb469165fc7e9acd0c09c35f4155f924a379f97125a57',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf': '4ccb79043bd3a6d131b5a53901abb21261b1417f6052b38a9fa9716a4e5a3d81',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf': '075e71be4c58beda172ecb574a799308f04c3d054c6a5b7434954d3b0f1b28d8',
  '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf': 'bb033fae52dcbf67a55494a08829aaa788324624d72a195af7f93da3061c928f',
  '/usr/share/fonts/truetype/liberation/LiberationSerif-BoldItalic.ttf': '10ec0fa22bc6f12a239d600c051752884d155997aafd19ebc24c4f4a8d2b98d0',
  '/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf': 'c1882fbb05e78537b9c39dad3c07c4f231c987a3747b20c8745737aed50cd488',
  '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf': '350f4ffd773cae53560c63dca3d89a5070595614fde12f772bf43feb63d81064',
  '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf': '9fd0a3d0ce84d77e3185dfbae77bd1abf3926aa49a032e354d076c4f17151f10',
});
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
    need(file === 'node' || chromiumFiles.has(file) || library.test(file) || Object.hasOwn(fontPins, file));
    need(typeof sum === 'string' && /^[0-9a-f]{64}$/.test(sum));
    need(inputs.has(file) ? inputs.get(file) === sum : inputs.size < 384);
    inputs.set(file, sum);
  }
  let attribution;
  try {
    const finish = stage(add);
    need(inputs.has('node'));
    const owners = packages([...inputs.keys()].sort(), query);
    finish?.(owners);
    attribution = owners;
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
function runtime(dir, spec, pin, record, owned) {
  const root = dir + '/root', lib = '/usr/lib/x86_64-linux-gnu/';
  const binaries = new Set();
  function copy(src, dest = src, binary = false) {
    const file = src === import.meta.filename ? null : system(src);
    if (file) need(file.startsWith(lib) || file.startsWith('/usr/lib64/'));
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
  let fonts;
  if (spec.browser) {
    const installed = chromium(fs);
    spec.programs = installed.programs;
    for (const file of Object.keys(spec.programs)) record(file, browserSum(file, fs, budget));
    for (const binary of installed.binaries) binaries.add(binary);
    browserSupport(root, lib, copy, write);
    owned.stage = 'font data';
    fonts = prepareFonts(record, (file, sum) => readFont(file, sum, fs, budget));
    owned.stage = 'runtime';
  }
  dependencies(spec, binaries, root, copy);
  owned.stage = 'installed packages';
  return owners => {
    fonts?.(owners, (dest, bytes) => write(root + dest, bytes));
    owned.stage = 'runtime archive';
    execute('/usr/bin/tar', ['-cf', dir + '/runtime.tar', '--owner=0', '--group=0', '--numeric-owner', '-C', root, '.']);
  };
}

// Check notice markers after the digest. Preserve even unrelated terms.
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

// Linux x86-64 O_PATH (asm-generic/fcntl.h) pins an entry without opening
// a device or FIFO for I/O. Node's fs.constants does not always expose it.
const pathOnly = 0o10000000;
const { O_DIRECTORY, O_NOFOLLOW, O_NONBLOCK } = fs.constants;
const descriptor = fd => '/proc/self/fd/' + fd;

function sameFont(io, fd, file, before) {
  const after = io.fstatSync(fd, { bigint: true });
  need(io.readlinkSync(descriptor(fd)) === file);
  for (const field of ['dev', 'ino', 'uid', 'gid', 'mode', 'nlink', 'size', 'mtimeNs', 'ctimeNs'])
    need(before[field] === after[field]);
}

// Follow only our own kernel descriptor alias, never reopen a mutable path.
function fontBytes(io, handle, file, info, limit, check) {
  need(info.isFile() && info.nlink === 1n && info.size > 0n && info.size <= BigInt(limit));
  need([0o644n, 0o755n, 0o777n].includes(info.mode & 0o7777n));
  const fd = io.openSync(descriptor(handle), O_NONBLOCK);
  try {
    sameFont(io, fd, file, info);
    const bytes = Buffer.alloc(Number(info.size));
    for (let n = 0; n < bytes.length;) {
      check();
      const count = io.readSync(fd, bytes, n, bytes.length - n, null);
      need(count > 0);
      n += count;
    }
    need(io.readSync(fd, Buffer.alloc(1), 0, 1, null) === 0);
    sameFont(io, fd, file, info);
    return bytes;
  } finally { io.closeSync(fd); }
}

// The image can have writable /usr/share entries. Pin each component, reject
// links and device changes, then authenticate the captured data before use.
function fontPath(io, at, file, parts, device, limit, check) {
  const leaf = !parts.length;
  const fd = io.openSync(at, pathOnly | O_NOFOLLOW | (leaf ? 0 : O_DIRECTORY));
  try {
    const info = io.fstatSync(fd, { bigint: true });
    need(info.uid === 0n && info.gid === 0n && (device === undefined || device === info.dev));
    need(io.readlinkSync(descriptor(fd)) === file);
    if (leaf) return fontBytes(io, fd, file, info, limit, check);
    const mode = info.mode & 0o7777n;
    need(info.isDirectory() && (mode === 0o755n || (file !== '/usr' && mode === 0o777n)));
    const [name, ...rest] = parts, suffix = '/' + name;
    const bytes = fontPath(io, descriptor(fd) + suffix, file + suffix, rest, info.dev, limit, check);
    sameFont(io, fd, file, info);
    return bytes;
  } finally { io.closeSync(fd); }
}

export function readFont(file, sum, io, check) {
  need(typeof file === 'string' && Object.hasOwn(fontPins, file) && O_DIRECTORY && O_NOFOLLOW && O_NONBLOCK);
  trustedParents('/usr/share', io);
  const notice = file.endsWith('/copyright');
  const limit = notice ? 128 * 1024 : file.endsWith('/NotoColorEmoji.ttf') ? 16 * MiB : MiB;
  const bytes = fontPath(io, '/usr', '/usr', file.split('/').slice(2), undefined, limit, check);
  need(createHash('sha256').update(bytes).digest('hex') === sum);
  return bytes;
}

export function prepareFonts(record, read) {
  const inputs = Object.entries(fontPins).map(([file, sum]) => {
    const liberation = file.includes('liberation');
    const family = liberation ? 'liberation' : 'noto';
    const name = liberation ? 'fonts-liberation' : 'fonts-noto-color-emoji';
    const version = liberation ? '1:2.1.5-3build1' : '2.051-1build1';
    const bytes = read(file, sum);
    if (file.endsWith('/copyright')) fontNotice(family, bytes);
    record(file, sum);
    return { file, name, version, bytes, dest: '/fonts/' + family + '/' + path.basename(file) };
  });
  return (owners, save) => {
    for (const { file, name, version } of inputs) {
      const owner = owners.get(file);
      need(owner?.package === name && owner.arch === 'all' && owner.version === version);
    }
    for (const { dest, bytes } of inputs) save(dest, bytes);
  };
}

// NSS loads these modules at runtime. Keep their adjacent integrity files.
// Use only the named Ubuntu fonts. The game's own fonts remain in /work.
export function browserSupport(root, lib, copy, save) {
  for (const name of ['libsoftokn3', 'libfreebl3', 'libfreeblpriv3']) {
    copy(lib + name + '.so', lib + name + '.so', true);
    copy(lib + name + '.chk');
  }
  copy(lib + 'libnssckbi.so', lib + 'libnssckbi.so', true);
  // Keep Ubuntu's outline rendering defaults without importing host rules.
  const config = '<fontconfig><dir>/fonts</dir><cachedir>/tmp/fonts</cachedir><match target="pattern">' +
    '<edit name="hintstyle" mode="append"><const>hintslight</const></edit>' +
    '<edit name="rgba" mode="append"><const>rgb</const></edit>' +
    '<edit name="antialias" mode="append"><bool>true</bool></edit>' +
    '<edit name="lcdfilter" mode="append"><const>lcddefault</const></edit>' +
    '</match></fontconfig>';
  save(root + '/etc/fonts/fonts.conf', config);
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
  return spec.argv[0] === 'tools/net-test.js';
}

// The fixture only answers Chromium's bare IPv4 STUN Binding request (RFC
// 8489). Reflect the kernel's observed source, never a destination in data.
function bindingReply(bytes, peer) {
  need(peer.family === 'IPv4' && peer.address === '127.0.0.1');
  need(Number.isInteger(peer.port) && peer.port >= 1024 && peer.port <= 65535 && peer.port !== 19302);
  need(Buffer.isBuffer(bytes) && bytes.length === 20 && bytes.readUInt32BE(0) === 0x00010000);
  const cookie = 0x2112a442;
  need(bytes.readUInt32BE(4) === cookie);
  const reply = Buffer.alloc(32);
  reply.writeUInt32BE(0x0101000c, 0); // Binding success, one 12-byte attribute
  bytes.copy(reply, 4, 4); // cookie and transaction id
  reply.writeUInt32BE(0x00200008, 20); // XOR-MAPPED-ADDRESS
  reply.writeUInt16BE(1, 24); // reserved byte and IPv4 family
  reply.writeUInt16BE(peer.port ^ (cookie >>> 16), 26);
  reply.writeUInt32BE(0x7f000001 ^ cookie, 28);
  return reply;
}

// Each phase owns the cancellation of its deadline, even after expiry.
function scheduleDeadline(ms, expire) {
  const timer = setTimeout(expire, ms);
  return () => clearTimeout(timer);
}

// Only the main-thread guard below supplies a real socket, once. Keep one
// port just until the second distinct sender, during the first join alone.
export function connectionFixture(proc, create, schedule = scheduleDeadline) {
  need(proc.pid === 1 && proc.execPath === '/bin/node' && proc.argv[0] === '/bin/node');
  need(proc.argv.length === 2 && proc.argv[1] === '/work/tools/net-test.js');
  need(proc.execArgv.length === 2 && proc.execArgv[0] === '--import' && proc.execArgv[1] === '/guard.mjs');
  need(proc.env.CI === '1' && proc.env.CHROME === '/chrome/chrome' && proc.env.BARKBITE_LOOPBACK_ICE === '1');
  let used = false;
  return async run => {
    need(!used);
    used = true;
    const socket = create('udp4'), ready = Promise.withResolvers(), failure = Promise.withResolvers();
    let phase = 'waiting', first, count = 0, pending = 0, failed = false;
    const fail = () => { failed = true; failure.reject(new Error('loopback STUN failed')); };
    socket.on('error', fail);
    socket.on('message', (bytes, peer) => {
      if (failed || phase === 'closing') return;
      try {
        need(phase !== 'waiting' && ++count <= 256);
        const reply = bindingReply(bytes, peer);
        pending++;
        const port = peer.port;
        socket.send(reply, port, '127.0.0.1', (err, size) => {
          pending--;
          if (err || size !== 32) return fail();
          if (phase !== 'joining') return;
          first ??= port;
          if (port !== first) { first = undefined; phase = 'both'; }
        });
      } catch { fail(); }
    });
    const cancel = schedule(180000, fail);
    try {
      socket.bind({ address: '127.0.0.1', port: 19302, exclusive: true }, ready.resolve);
      await Promise.race([ready.promise, failure.promise]);
      const bound = socket.address();
      need(bound.family === 'IPv4' && bound.address === '127.0.0.1' && bound.port === 19302);
      await Promise.race([failure.promise, run({
        begin() { need(phase === 'waiting'); phase = 'joining'; },
        confirm() { need(phase === 'both'); phase = 'confirmed'; },
      })]);
      need(phase === 'confirmed');
    } finally {
      phase = 'closing';
      cancel();
      await closeBinding(socket, schedule);
      need(!failed && pending === 0);
    }
    return true;
  };
}

async function closeBinding(socket, schedule) {
  const closed = Promise.withResolvers();
  const cancel = schedule(3000, () => closed.reject(new Error('STUN close unconfirmed')));
  try {
    socket.once('close', closed.resolve);
    socket.close();
    await closed.promise;
  } finally { cancel(); }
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
  need(typeof out === 'string' && Buffer.byteLength(out) <= 2 * MiB);
  if (spec.sim) return fingerprint(out);
  const last = out.trimEnd().split('\n').at(-1);
  const name = spec.argv[0].split('/')[1].split('-')[0];
  const fixedEnd = { scope: 'all scope checks passed', records: 'all good', sw: 'all sw checks passed' };
  if (name === 'net') need(out.endsWith('\nok   no errors in the page\nok   loopback STUN replied to two ports and closed\n'));
  else if (name in fixedEnd) need(last === fixedEnd[name]);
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

// Failure reports are untrusted. Count complete records on the host and
// return only fixed labels or a position in the known Controls report.
function controlsHint(lines, stderr) {
  const checks = lines.slice(0, 89), metrics = lines.slice(89);
  const headings = [
    '  press to tick, turns: ', '  press to tick, jumps: ',
    '  touch-down to jump (taps held 30-400 ms; nothing to hop: on the lift): ',
    '  a chained turn, from the finger’s corner (0.6 px/ms): ',
    '  touch-down to a swipe registering, median ms by finger speed (px/ms): ',
  ];
  if (metrics.length !== 7 || metrics[0] !== '' || metrics[1] !== 'measured (virtual 60 Hz, 120 ms ticks):') return '';
  if (!headings.every((prefix, i) => metrics[i + 2].startsWith(prefix + '{') && metrics[i + 2].endsWith('}'))) return '';
  if (!metrics[3].includes('}  flashes: {') || !metrics[4].includes('}  with a hole ahead (held still: at TAP_JUMP_MS): {')) return '';
  if (!checks.every(line => /^(?:ok   |FAIL )\S/u.test(line))) return '';
  const failures = checks.filter(line => line.startsWith('FAIL '));
  if (!failures.length || stderr !== '\n' + failures.length + ' failed\n') return '';
  return 'Controls check ' + (checks.indexOf(failures[0]) + 1);
}

// Only the initial two-window join can have this timeout. Its first three
// observations are ordered. Either lobby may change before the other.
function joinHint(failure, stack) {
  const wait = ", waiting for friendWin.SnakeDebug.online()?.role === 'guest' && SnakeDebug.online().players.length === 2 && SnakeDebug.online()";
  if (stack.length !== 1 || !stack[0].endsWith(wait) ||
      !/^    at check \(<anonymous>:\d{1,8}:\d{1,8}\)$/.test(stack[0].slice(0, -wait.length))) return '';
  const bits = /^FAIL: Error: timed out \[join (1\?\?\?\?|11\?\?\?|111[1?]{2})\]$/.exec(failure)?.[1];
  if (!bits) return '';
  const seen = ['submit', 'offer', 'answer', 'guest role', 'host two'].filter((_, i) => bits[i] === '1');
  return 'Connections after room, observed: ' + seen.join(', ');
}

function connectionsHint(lines, stderr) {
  // b.ev can include the browser stack in the message. The wait helper
  // appends its condition to the last line. Never interpret those details.
  const [failure, ...stack] = stderr.slice(0, -1).split('\n', 34);
  if (!/^FAIL: \S/u.test(failure) || stack.length > 32 || !stack.every(line => /^ +at \S/u.test(line))) return '';
  const markers = [
    'ok   the relays out of reach: the room opens on the broker',
    'ok   a room opens on the relays alone (?way=relays), with a code',
    'ok   the friend joins by the code, through the relays, and the host’s lobby shows them',
    'ok   the round runs on the friend’s screen from the host’s ticks, and the host times the friend’s pongs',
  ];
  let next = 0;
  for (const line of lines) {
    if (!/^ok   \S/u.test(line) || line === 'ok   no errors in the page') return '';
    const index = markers.indexOf(line);
    if (index < 0) continue;
    if (index !== next) return '';
    next++;
  }
  if (stderr.includes('[join ')) return next === 2 && lines.at(-1) === markers[1] ? joinHint(failure, stack) : '';
  return next ? 'Connections after ' + ['broker', 'room', 'join', 'round'][next - 1] : '';
}

function reportHint(file, stdout, stderr) {
  for (const text of [stdout, stderr]) {
    if (typeof text !== 'string' || Buffer.byteLength(text) > 128 * 1024 || !text.endsWith('\n')) return '';
    if (/[\x00-\x09\x0b-\x1f\x7f-\x9f\u2028\u2029\ufffd]|::/u.test(text)) return '';
  }
  const lines = stdout.slice(0, -1).split('\n', 257);
  if (lines.length > 256) return '';
  if (file === 'tools/input-test.js') return controlsHint(lines, stderr);
  if (file === 'tools/net-test.js') return connectionsHint(lines, stderr);
  return '';
}

export function failureReason(spec, stage, err, aborted) {
  if (aborted) return 'cancelled or timed out';
  if (err.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER') return 'output limit';
  if (stage === 'isolated suite' && err.code === 1 && err.signal === null && err.killed === false) {
    const hint = reportHint(spec.argv[0], err.stdout, err.stderr);
    if (hint) return 'exit 1, untrusted hint: ' + hint;
  }
  return Number.isInteger(err.code) ? 'exit ' + err.code : 'unverified';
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
    const pin = snapshot(dir + '/work', sha, owned);
    owned.stage = 'runtime';
    fs.mkdirSync(dir + '/config');
    write(dir + '/resolver', '');
    write(dir + '/hosts', '127.0.0.1 localhost tests\n');
    inventory(add => runtime(dir, spec, pin, add, owned), args => execute('/usr/bin/dpkg-query', args), line => console.error(line));
    result = await isolatedRun(spec, dir, label, owned, docker, controller.signal);
  } catch (err) {
    const reason = failureReason(spec, owned.stage, err, controller.signal.aborted);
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
  if (isMainThread && preflight()) {
    const { createSocket } = await import('node:dgram');
    Object.defineProperty(process, 'barkbiteStun', { value: connectionFixture(process, createSocket) });
  }
} else if (import.meta.filename === process.argv[1] && process.argv[2] === '--changes') {
  try {
    need(process.env.GITHUB_JOB === 'changes' && process.argv.length === 4);
    need(process.versions.node === fs.readFileSync('core/.node-version', 'utf8').trim());
    const event = process.env.GITHUB_EVENT_NAME;
    need(event === 'pull_request' || event === 'push');
    const git = (args, input) => spawnSync('/usr/bin/git', ['--no-replace-objects', ...args],
      { env, input, maxBuffer: 8 * MiB, timeout: 30000, killSignal: 'SIGKILL' });
    fs.writeFileSync(1, selectChanges(process.argv[3], process.env.GITHUB_SHA, event === 'push', git));
  } catch {
    console.error('FAIL: tests.yml could not select the changed files. Mend: verify the checkout, Node pin and complete Git results.');
    process.exitCode = 1;
  }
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
