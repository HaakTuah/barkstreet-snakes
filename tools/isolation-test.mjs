// Guard every test entry point and prove missing isolation or cleanup fails.
// Synthetic data only. This check never starts a container or executes game code.
// Last line: yes
// Done: reject broken test selection, missing isolation, invalid results or unverified cleanup in the fixtures.
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join, matchesGlob } from 'node:path';
import browser from './browser.js';
import {
  browserSum, browserSupport, chromium, remaining, clean, command, copyBlobs, files, fingerprint, fontNotice, fontPins,
  failureReason, inventory, options, outcome, prepareFonts, readFont, teardown, verify, connectionFixture, selectChanges
} from '../scripts/isolated.mjs';

const workflow = readFileSync(new URL('../.github/workflows/tests.yml', import.meta.url), 'utf8');
const suites = 'rules online net chatter records sw scope csp render input layout ui'.split(' ');

// Read the actual job predicates, carried fields and ordered checkout checks.
// No Actions expression or shell from the file is executed.
function events(jobs) {
  const pr = 'github.event.pull_request', draft = 'toJSON(' + pr + '.draft)';
  const selector = jobs.changes.split('    if: >-\n')[1].split('\n    runs-on:')[0].trim().replace(/\s+/g, ' ');
  const flag = selector.match(/toJSON\(github\.event\.pull_request\.draft\) == '([^']+)'/);
  for (const value of [false, true, undefined, null, 0, '', 'false', 'true'])
    assert.equal(JSON.stringify(value) === flag[1], value === false);
  const push = "github.event_name == 'push'", pull = "github.event_name == 'pull_request' && " + flag[0];
  assert.equal(selector, [
    "github.repository == 'HaakTuah/barkstreet-snakes' && github.repository_id == '1414779050'",
    'github.event.repository.full_name == github.repository && toJSON(github.event.repository.id) == github.repository_id',
    'github.sha',
    '((' + push + " && github.ref == 'refs/heads/main'",
    'github.event.ref == github.ref && github.event.after == github.sha && github.event.before) || (' + pull,
    pr + ".state == 'open'", `contains(fromJSON('["opened","synchronize","reopened","ready_for_review"]'), github.event.action)`,
    pr + '.number > 0 && github.event.number == ' + pr + '.number',
    "github.ref == format('refs/pull/{0}/merge', github.event.number)",
    'toJSON(' + pr + '.base.repo.id) == github.repository_id', pr + '.base.repo.full_name == github.repository',
    pr + '.head.repo.id > 0 && ' + pr + '.head.repo.full_name', pr + '.base.sha && ' + pr + '.head.sha))',
  ].join(' && '));
  const ready = '(' + push + ' || (' + pull + '))';
  for (const name of ['node', 'browser']) {
    const gate = jobs[name + '-gate'];
    assert.equal(gate.match(/^    if: (.*)$/m)[1], name === 'node' ? '&ready always() && ' + ready : '*ready');
    assert.equal(gate.match(/^    name: (.*)$/m)[1], '${{ ' + ready + " && '" + name + "' || " + draft +
      " == 'true' && 'draft, " + name + " expected' || 'unverified, " + name + " expected' }}");
  }
  const fields = { BEFORE: 'github.event.before', AFTER: 'github.event.after', PR_BASE: pr + '.base.sha',
    PR_HEAD: pr + '.head.sha', HEAD_ID: pr + '.head.repo.id', HEAD_NAME: pr + '.head.repo.full_name' };
  const step = jobs.changes.split('        id: pair\n        env:\n')[1];
  assert.match(step, /invalid\(\) \{\s+echo "FAIL: [^"\n]*Mend: [^"\n]*"\s+exit 1\s+\}/);
  assert.equal(step.split('        run: |')[0].trim(), Object.entries(fields)
    .map(([key, source]) => key + ': ${{ ' + source + ' }}').join('\n          '));
  const check = step.split('          }\n')[1].split('          # Mandatory')[0].trim().split('\n').map(line => line.trim());
  const sha = ' =~ ^[0-9a-f]{40}$', reject = test => '[[ ' + test + ' ]] || invalid';
  assert.deepEqual(check, [
    'actual=$(git --no-replace-objects rev-parse HEAD)', reject('"$GITHUB_SHA"' + sha + ' && "$actual" == "$GITHUB_SHA"'),
    'EXTERNAL=false', 'if [[ "$GITHUB_EVENT_NAME" == pull_request ]]; then', 'BASE=$PR_BASE',
    reject('"$BASE"' + sha + ' && "$PR_HEAD"' + sha),
    'parents=$(git --no-replace-objects rev-list --parents -n 1 HEAD)', reject('"$parents" == "$GITHUB_SHA $BASE $PR_HEAD"'),
    reject('"$HEAD_ID" =~ ^[1-9][0-9]*$ && "$HEAD_NAME" =~ ^[A-Za-z0-9_-]+/[A-Za-z0-9_.-]+$'),
    'if [[ "$HEAD_ID" == "$GITHUB_REPOSITORY_ID" ]]; then', reject('"$HEAD_NAME" == "$GITHUB_REPOSITORY"'),
    'else', reject('"${HEAD_NAME,,}" != "${GITHUB_REPOSITORY,,}"'), 'EXTERNAL=true', 'fi', 'else',
    reject('"$GITHUB_EVENT_NAME" == push && "$AFTER" == "$GITHUB_SHA" && "$BEFORE"' + sha), 'BASE=$BEFORE', 'fi',
  ]);
  const setup = jobs['node-tests'].match(/- uses: actions\/setup-node@[0-9a-f]{40} # v[\d.]+/)[0];
  const end = step.indexOf('          echo "base=');
  assert.ok(end > step.indexOf('git ls-tree') && step.slice(0, end).endsWith('          fi\n'));
  assert.deepEqual(step.slice(end).trim().split('\n').map(s => s.trim()), [
    'echo "base=$BASE" >> "$GITHUB_OUTPUT"', setup,
    'with:', 'node-version-file: core/.node-version', 'package-manager-cache: false',
    '- name: Select tests', 'id: what', 'env:', 'BASE: ${{ steps.pair.outputs.base }}',
    'run: node scripts/isolated.mjs --changes "$BASE" >> "$GITHUB_OUTPUT"',
  ]);
}

function triggersAndGates(text, jobs) {
  const triggers = text.split('\non:\n');
  assert.equal(triggers.length, 2);
  assert.deepEqual(triggers[1].split('\nconcurrency:')[0].split('\n').filter(line => line && !line.startsWith('#')), [
    '  push:', '    branches: [main]', '  pull_request:',
    '    types: [opened, synchronize, reopened, ready_for_review, converted_to_draft]',
  ]);
  // Match the first step of each gate. A later failure in a different step
  // cannot stand in for the shared rejection of incomplete selection.
  const first = gate => gate.split('    steps:\n      - ')[1].split('\n      - ')[0];
  const [condition, body] = first(jobs['node-gate']).split('\n        run: |\n');
  assert.equal(condition.replace(/\s+/g, ' '), '&selection name: Reject a cancelled run or incomplete selection if: >- ' +
    "cancelled() || needs.changes.result != 'success' || " + ['code', 'copy', 'page'].map(key =>
      "(needs.changes.outputs." + key + " != 'true' && needs.changes.outputs." + key + " != 'false')").join(' || '));
  assert.match(body, /^ +echo "::error::[^"\n]*" \\\n +"Mend: [^"\n]*"\n +exit 1$/);
  assert.equal(first(jobs['browser-gate']), '*selection');
  for (const gate of [jobs['node-gate'], jobs['browser-gate']]) assert.doesNotMatch(gate, /continue-on-error:/);
}

function coverage(text) {
  const jobs = Object.fromEntries([...text.matchAll(/^  ([a-z-]+):\n([\s\S]*?)(?=^  [a-z-]+:|(?![\s\S]))/gm)].map(m => [m[1], m[2]]));
  triggersAndGates(text, jobs);
  events(jobs);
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
  assert.ok(jobs.changes.includes('          set -euo pipefail\n'));
  const output = 'steps.what.outputs.';
  for (const key of ['code', 'copy', 'page']) assert.ok(jobs.changes.includes('      ' + key + ': $' + '{{ ' + output + key + ' }}'));
  const guard = jobs.changes.split('if [ "$EXTERNAL" = true ]; then')[1].split('\n          fi')[0];
  assert.ok(guard.includes(`git ls-tree -r HEAD | awk '$1 != "100644" && $1 != "100755" { exit 1 }' || {`));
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
{
  const base = '1'.repeat(40), sha = '2'.repeat(40);
  const ok = str => ({ status: 0, signal: null, stdout: Buffer.from(str), stderr: Buffer.alloc(0) });
  const diff = (...names) => ok(names.map(f => 'M\0' + f + '\0').join(''));
  const select = (...results) => selectChanges(base, sha, false, () => results.shift());
  for (const args of [['', sha, false], [base, null, true], [base, sha, 'false'], [base, sha + '0', false]])
    assert.throws(() => selectChanges(...args, () => diff()));
  const all = 'code=true\ncopy=false\npage=true\n', none = 'code=false\ncopy=false\npage=false\n';
  const code = none.replace('code=false', 'code=true'), copy = none.replace('copy=false', 'copy=true');
  for (const f of ['game/screen.js', 'game/input.js', 'version.js', 'scripts/isolated.mjs', 'tools/browser.js', 'render/é.js'])
    assert.equal(select(diff(f)), all);
  for (const f of ['tools/input/new part.js', 'tools/dev/audit/uses.js', 'tools/dev/audit/free-names.js', 'core/.node-version'])
    assert.equal(select(diff(f)), code);
  assert.equal(select(diff()), none);
  assert.equal(select(diff('docs/example.md', 'core/roles/a', 'tools/dev/check.js', '.claude/a', 'a.md')), none);
  assert.equal(select(diff('core/scripts/a', 'docs/a')), copy);
  assert.equal(select(diff('core/scripts/a', 'tools/a')), code);
  assert.equal(select(diff('core/scripts/a', 'game/notes.md')), copy.replace('page=false', 'page=true'));
  assert.equal(select(ok('D\0game/a\0A\0docs/a\0')), all);
  const pin = id => ok('uses: HaakTuah/agent-core/.github/workflows/a.yml@' + id + '\n');
  const test = diff('.github/workflows/tests.yml');
  assert.equal(select(test, pin(base), pin(sha)), none.replace('page=false', 'page=true'));
  assert.equal(select(test, pin(base), ok('changed')), all);
  assert.equal(select(diff('.github/workflows/core.yml'), pin(base), pin(sha)), none);
  assert.equal(select(test, pin(base), pin('<pin>')), all);
  assert.throws(() => select(test, pin(base), pin('\0')));
  assert.equal(select(ok('A\0.github/workflows/new.yml\0')), code);
  const many = Array.from({ length: 20000 }, (_, i) => 'docs/' + i);
  assert.equal(select(diff(...many)), none);
  assert.throws(() => select(diff(...many, 'docs/extra')));
  const largest = 'a'.repeat(8 * 1024 ** 2);
  assert.equal(select(test, ok(largest), pin(sha)), all);
  assert.throws(() => select(test, ok(largest + 'a'), pin(sha)));
  assert.equal(select(diff('docs/'.padEnd(512, 'a'))), none);
  assert.throws(() => select(diff('docs/'.padEnd(513, 'a'))));
  assert.equal(selectChanges(base, sha, false, args => {
    assert.deepEqual(args, ['diff', '--no-renames', '--no-ext-diff', '--no-textconv', '--name-status', '-z', base, sha, '--']);
    return diff();
  }), none);
  const push = result => selectChanges(base, sha, true, ([op], input) => {
    if (op === 'diff') return diff();
    assert.equal(op, 'cat-file');
    assert.equal(input, base + '\n');
    return result;
  });
  assert.equal(push(ok(base + ' missing\n')), all);
  assert.equal(push(ok('commit\n')), none);
  assert.throws(() => push(ok('')));
  assert.throws(() => push(ok('tag\n')));
  assert.throws(() => selectChanges(base, sha, false, () => { throw Error('read failed'); }), /read failed/);
  for (const bad of [{ status: 1 }, { status: 2 }, { status: null }, { error: Error() }, { signal: 'SIGKILL' },
    { stderr: Buffer.from('warning') }, { stdout: null }, { stdout: '0' }]) {
    assert.throws(() => select({ ...diff(), ...bad }));
    assert.throws(() => select({ ...diff('docs/a'), ...bad }));
    assert.throws(() => select(test, pin(base), { ...pin(sha), ...bad }));
    assert.throws(() => push({ ...ok(base + ' missing\n'), ...bad }));
  }
  for (const bad of ['0\n', '-1', '<tag>', 'M\0docs/a', 'M\0\0', 'X\0docs/a\0', 'M\0docs/a\ngame/b\0',
    'M\0../a\0', 'M\0docs/\ufffd\0', 'M\0docs/a\0M\0docs/a\0'])
    assert.throws(() => select(ok(bad)));
}
for (const [src, dest] of [["toJSON(github.event.pull_request.draft) == 'false'", '!github.event.pull_request.draft'],
  ['branches: [main]', 'branches: [other]'], [', ready_for_review', ''], [', converted_to_draft', ''],
  ['exit 1\n      - name: The selected Node', 'exit 0\n      - name: The selected Node'], ['- *selection', '- run: true'],
  ['github.event.pull_request.base.sha }}', 'github.event.before }}'], ['head.repo.id > 0', 'true'],
  ['$GITHUB_SHA $BASE $PR_HEAD', '$GITHUB_SHA $PR_HEAD $BASE'], ['EXTERNAL=true', 'EXTERNAL=false'],
  ['always() &&', ''], ['unverified, node expected', 'node'], ['*ready', 'always()'], ['exit 1', 'exit 0'],
  ['--seed 229654', '--seed 1'], ['--check --ahead', '--check'], ['test "$a" = "$b"', 'true'],
  ['job: 5', 'job: 4'], ['persist-credentials: false', 'persist-credentials: true'], ['scripts/isolated.mjs --changes', 'true'],
  ['actual=$(git', 'actual=$(false || git'], ['parents=$(git', 'parents=$(false || git'], ["page != 'false'", "page != ''"],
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
for (const bad of ['', null, 1, row('a', '<tag>'), row('a').slice(0, -1), row('a', '100644', -1), row('link', '120000'),
  row('nested', '160000'), row('big', '100644', 500000000)])
  assert.throws(() => files(bad));
{
  const name = 'a/'.repeat(255) + 'ab';
  const rows = Array.from({ length: 10000 }, (_, i) => row(String(i))).join('');
  const bytes = 48 * 1024 ** 2;
  const batch = n => row('a', '100644', bytes - 1) + row('b', '100755', n);
  assert.equal(files(row(name))[0].name, name);
  assert.throws(() => files(row(name + 'c')));
  assert.equal(files(rows).length, 10000);
  assert.throws(() => files(rows + row('extra')));
  assert.equal(files(batch(1)).length, 2);
  assert.throws(() => files(batch(2)));
  const wide = Array.from({ length: 8192 }, (_, i) => row(String(i).padEnd(512 - row('').length, 'a'))).join('');
  assert.equal(Buffer.byteLength(wide), 4 * 1024 ** 2);
  assert.equal(files(wide).length, 8192);
  assert.throws(() => files(wide.replace('\0', 'a\0')));
}

// Check the exact batch request and preserve NUL, invalid UTF-8 and a final
// newline in the first blob, distinct from Git's newline between records.
{
  const binary = 'dd729764d359d78852d453b4508d1f127eb9c61a', empty = 'e69de29bb2d1d6434b8b29ae775ad8c2e48c5391';
  const list = files('100644 blob ' + binary + ' 4\timage.bin\0' + '100644 blob ' + empty + ' 0\tempty\0');
  const data = Buffer.from([0, 255, 128, 10]), header = Buffer.from(binary + ' blob 4\n');
  const reply = Buffer.concat([header, data, Buffer.from('\n' + empty + ' blob 0\n\n')]);
  const saved = [];
  copyBlobs(list, (args, opts) => {
    assert.deepEqual(args, ['cat-file', '--batch']);
    assert.deepEqual(opts.input, Buffer.from(binary + '\n' + empty + '\n'));
    assert.equal(opts.encoding, null);
    assert.equal(opts.maxBuffer, 50 * 1024 ** 2);
    return reply;
  }, (name, bytes) => saved.push([name, bytes]));
  assert.deepEqual(saved, [['image.bin', data], ['empty', Buffer.alloc(0)]]);
  const corrupt = Buffer.from(reply);
  corrupt[header.length] ^= 1;
  for (const bad of [reply.toString(), corrupt, reply.subarray(1)])
    assert.throws(() => copyBlobs(list, () => bad, assert.fail), /isolation check failed/);
  for (const bad of [reply.subarray(0, -1), Buffer.concat([reply, Buffer.from('x')])])
    assert.throws(() => copyBlobs(list, () => bad, () => {}), /isolation check failed/);
}

// Invented marker samples, including unrelated package text and mixed
// whitespace. The bytes copied must retain those details too.
const notices = {};
for (const family of ['noto', 'liberation']) {
  const holder = family === 'liberation' ? 'Google and Red Hat' : 'Google';
  const sampleText = 'Fixture • copyright marker for ' + holder + '\r\nSIL OPEN FONT LICENSE, Version 1.1\n' +
    'PERMISSION & CONDITIONS\nTERMINATION\nDISCLAIMER\nOTHER DEALINGS IN THE\r\n FONT SOFTWARE.\nOther terms\t\n';
  notices[family] = Buffer.from(sampleText);
  assert.deepEqual(fontNotice(family, Buffer.from(sampleText)), Buffer.from(sampleText));
  assert.throws(() => fontNotice(family, undefined));
  for (const invalid of ['', sampleText.split('OTHER DEALINGS')[0], sampleText.replace('TERMINATION', ''),
    sampleText.replace('copyright', ''), sampleText.replace('Google', ''), sampleText.replace('Version 1.1', 'Version 1.0'),
    sampleText.replace('SIL OPEN FONT LICENSE', 'Other licence'), sampleText + '\0', sampleText + 'x'.repeat(128 * 1024)])
    assert.throws(() => fontNotice(family, Buffer.from(invalid)));
  if (family === 'liberation') assert.throws(() => fontNotice(family, Buffer.from(sampleText.replace('Red Hat', ''))));
}

// Check the entire file passed to the writer. No host configuration,
// additional search paths, family substitutions or size overrides.
{
  const written = [];
  browserSupport('/image', '/lib/', () => {}, (...args) => written.push(args));
  const defaults = [
    ['hintstyle', 'const', 'hintslight'], ['rgba', 'const', 'rgb'],
    ['antialias', 'bool', 'true'], ['lcdfilter', 'const', 'lcddefault'],
  ];
  const edits = defaults.map(([name, type, value]) =>
    `<edit name="${name}" mode="append"><${type}>${value}</${type}></edit>`);
  assert.deepEqual(written, [['/image/etc/fonts/fonts.conf',
    '<fontconfig><dir>/fonts</dir><cachedir>/tmp/fonts</cachedir>' +
    '<match target="pattern">' + edits.join('') + '</match></fontconfig>']]);
}

// Fixed public inventory from the image SBOM. Only invented bytes below.
{
  const files = Object.keys(fontPins).sort();
  const rows = files.map(file => file + ' ' + fontPins[file] + '\n').join('');
  assert.equal(files.length, 15);
  assert.equal(createHash('sha256').update(rows).digest('hex'), 'd5bd3a684c86e453d980d3480475e8571a4c256a28ce3476bbac77527deddd49');
  const data = Buffer.from([0, 255, 1]);
  const sum = '47ffa3ea45a70b8a41c2c0825df323c00a8b7a01c1ea06083cc41dddcc001123';
  function capture(file, change = {}) {
    const open = new Map();
    const parts = file.slice(1).split('/');
    let next = 10, offset = 0, reading = false;
    const io = {
      lstatSync: p => ({ isDirectory: () => true, uid: 0, mode: change.unsafe === p ? 0o777 : 0o755 }),
      openSync(at, flags) {
        const fd = next++, proc = '/proc/self/fd/';
        const depth = open.size;
        assert.ok(depth <= parts.length);
        reading = depth === parts.length;
        const path = '/' + parts.slice(0, depth + 1).join('/');
        const suffix = reading ? '' : '/' + parts[depth];
        assert.equal(at, depth ? proc + (fd - 1) + suffix : '/usr');
        if (path === change.missing) throw Error('missing');
        if (reading) {
          assert.equal(flags, 0o4000); // O_NONBLOCK
          assert.ok(!change.noRead);
        } else assert.equal(flags, 0o10000000 | 0o400000 | (path === file ? 0 : 0o200000));
        open.set(proc + fd, path);
        return fd;
      },
      readlinkSync: alias => change.redirect && offset ? '/different' : open.get(alias),
      fstatSync(fd, options) {
        assert.ok(options.bigint);
        const path = open.get('/proc/self/fd/' + fd), leaf = path === file;
        const linked = change.link === path;
        return { isDirectory: () => !leaf && !linked, isFile: () => leaf && !linked,
          uid: 0n, gid: 0n, mode: path === '/usr' && !change.writableUsr ? 0o755n : 0o777n,
          size: 3n, nlink: 1n, ino: 7n, dev: 5n, ctimeNs: 1n,
          ...leaf && change.info, ...reading && leaf && change.reopened, ...offset && leaf && change.after };
      },
      readSync(fd, buf, start, len) {
        assert.equal(open.get('/proc/self/fd/' + fd), file);
        assert.ok(reading && len > 0);
        const source = change.data ?? data;
        if (offset === source.length) return 0;
        buf[start] = source[offset++];
        return 1;
      },
      closeSync: fd => assert.ok(open.delete('/proc/self/fd/' + fd)),
    };
    try { return readFont(file, change.sum ?? sum, io, change.check ?? (() => {})); }
    finally { assert.equal(open.size, 0); }
  }
  for (const file of files) {
    assert.deepEqual(capture(file), data);
    assert.throws(() => capture(file, { missing: file }), /missing/);
    assert.deepEqual(capture(file, { info: { mode: 0o644n } }), data);
    const limit = file.endsWith('/copyright') ? 131072n : file.includes('/noto/') ? 16777216n : 1048576n;
    assert.throws(() => capture(file, { info: { size: limit + 1n }, noRead: true }), /isolation check failed/);
  }
  const file = files.at(-1);
  for (const link of ['/usr', '/usr/share', '/usr/share/fonts', '/usr/share/fonts/truetype', '/usr/share/fonts/truetype/noto', file])
    assert.throws(() => capture(file, { link, noRead: true }), /isolation check failed/);
  for (const info of [{ nlink: 2n }, { uid: 1n }, { gid: 1n }, { mode: 0o4755n }, { dev: 4n }, { size: 0n }])
    assert.throws(() => capture(file, { info, noRead: true }), /isolation check failed/);
  for (const change of [{ unsafe: '/usr' }, { unsafe: '/' }, { reopened: { ino: 9n } }, { after: { ctimeNs: 2n } },
    { writableUsr: true }, { redirect: true }, { data: data.subarray(1) }, { data: Buffer.alloc(4) }, { sum: fontPins[file] }])
    assert.throws(() => capture(file, change), /isolation check failed/);
  assert.throws(() => capture('/usr/share/another'), /isolation check failed/);
  for (const invalid of [null, '', '<font>', '../path', 100])
    assert.throws(() => readFont(invalid, sum, {}, () => {}), /isolation check failed/);
  assert.throws(() => capture(file, { check: () => { throw Error('deadline'); } }), /deadline/);

  // Use the same two package queries as the launcher. No partial copies.
  const liberation = 'fonts-liberation', noto = 'fonts-noto-color-emoji';
  const search = files.map(p => (p.includes('noto') ? noto : liberation) + ': ' + p + '\n').join('');
  const show = liberation + '\tall\t1:2.1.5-3build1\tinstalled\n' + noto + '\tall\t2.051-1build1\tinstalled\n';
  const copies = [], logs = [];
  function runFonts(owners, versions, samples = notices) {
    const answers = [owners, versions];
    inventory(add => {
      add('node', sum);
      const finish = prepareFonts(add, (p, pin) => {
        assert.equal(pin, fontPins[p]);
        return p.endsWith('/copyright') ? samples[p.includes('noto') ? 'noto' : 'liberation'] : data;
      });
      return packages => finish(packages, (dest, bytes) => copies.push([dest, bytes]));
    }, () => answers.shift(), line => logs.push(JSON.parse(line)));
  }
  for (const bad of [[search.replace(noto, liberation), show], [search, show.replace('all', 'amd64')],
    [search, show.replace('2.051', '2.050')], [search, show.replace('1:', '')], [search, show, { ...notices, noto: data }]]) {
    assert.throws(() => runFonts(...bad), /isolation check failed/);
    assert.equal(logs.at(-1).complete, false);
    assert.equal(copies.length, 0);
  }
  runFonts(search, show);
  assert.ok(logs.at(-1).complete);
  assert.deepEqual(copies, files.map(p => {
    const family = p.includes('noto') ? 'noto' : 'liberation';
    return ['/fonts/' + family + '/' + p.split('/').pop(), p.endsWith('/copyright') ? notices[family] : data];
  }));
}

// Mirror the runner installer using invented directory entries. A present
// but different second link is a conflict, even if the first is correct.
const base = '/usr/local/share/chromium/chrome-linux/';
const aliases = ['/usr/bin/chromium', '/usr/bin/chromium-browser'];
const regular = { isFile: () => true, uid: 0, mode: 0o644 };
const folder = { isDirectory: () => true, uid: 0, mode: 0o755 };
const executable = { ...regular, mode: 0o755 };
const link = { isSymbolicLink: () => true, uid: 0 };
const sample = {
  ...Object.fromEntries(['/', '/usr', '/usr/bin', '/usr/local', '/usr/local/share', '/usr/local/share/chromium',
    base.slice(0, -1), base + 'locales'].map(name => [name, folder])),
  ...Object.fromEntries(['resources.pak', 'chrome_100_percent.pak', 'chrome_200_percent.pak', 'locales/en-US.pak', 'icudtl.dat',
    'libEGL.so', 'v8_context_snapshot.bin'].map(name => [base + name, regular])),
  [aliases[0]]: link, [aliases[1]]: link, [base + 'chrome']: executable, [base + 'chrome_crashpad_handler']: executable,
  [base + 'chrome_sandbox']: executable, '/opt/google/chrome/chrome': executable,
};
function selected(change = {}, target = base + 'chrome') {
  const entries = { ...sample, ...change };
  return chromium({ lstatSync: p => entries[p], readlinkSync: p => p === aliases[1] ? target : base + 'chrome' });
}
const chosen = selected();
for (const alias of aliases) assert.deepEqual(selected({ [alias]: undefined }), chosen);
assert.equal(chosen.programs[base + 'chrome'], '/chrome/chrome');
assert.deepEqual(chosen.binaries, [base + 'chrome', base + 'chrome_crashpad_handler', base + 'libEGL.so']);
assert.ok(Object.keys(chosen.programs).every(p => p.startsWith(base) && !p.includes('sandbox')));
for (const target of ['/opt/google/chrome/chrome', '/usr/lib/chromium/chromium', '/tmp/chrome', base + 'other', aliases[0]])
  assert.throws(() => selected({}, target));
for (const change of [
  { [aliases[0]]: undefined, [aliases[1]]: undefined }, { [aliases[0]]: executable }, { [aliases[0]]: { ...link, uid: 1 } },
  { [base + 'chrome']: undefined }, { [base + 'chrome']: regular }, { [base + 'chrome']: { ...executable, mode: 0o4755 } },
  { [base + 'chrome']: { ...executable, uid: 1 } }, { [base + 'libEGL.so']: link }, { [base + 'icudtl.dat']: undefined },
  { [base + 'locales']: link }, { '/usr/local': { ...folder, mode: 0o775 } }, { '/usr/bin': { ...folder, uid: 1 } },
  { [base + 'chrome_crashpad_handler']: { ...executable, mode: 0o777 } },
]) assert.throws(() => selected(change));

// Invent the bytes, filenames and both database replies. No host queries.
{
  const chunks = ['a', 'bc', ''];
  let closed = 0;
  const io = {
    openSync: file => { assert.equal(file, base + 'chrome'); return 4; },
    readSync: (fd, buf) => buf.write(chunks.shift()),
    closeSync: fd => { assert.equal(fd, 4); closed++; }
  };
  const hash = browserSum(base + 'chrome', io, () => {});
  assert.equal(hash, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.throws(() => browserSum(base + 'chrome', io, assert.fail));
  assert.equal(closed, 2);

  const lib = '/usr/lib/x86_64-linux-gnu/', so = lib + 'libexample.so.1';
  const emoji = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf', notice = '/usr/share/doc/fonts-noto-color-emoji/copyright';
  const sources = ['node', ...Object.keys(chosen.programs), so, emoji, notice];
  const stage = add => [...sources, so].forEach(file => add(file, hash));
  const owner = 'libexample:amd64: ' + so + '\n', fonts = 'fonts-example: ' + emoji + '\nfonts-example: ' + notice + '\n';
  const search = fonts + owner, show = 'libexample:amd64\tamd64\t1:2.4~rc1-1+build1\tinstalled\nfonts-example\tall\t3\tinstalled\n';
  const log = [], calls = [];
  inventory(stage, args => { calls.push(args); return calls.length === 1 ? search : show; }, line => log.push(JSON.parse(line)));
  const format = '--showformat=${binary:Package}\\t${Architecture}\\t${Version}\\t${db:Status-Status}\\n';
  assert.deepEqual(calls, [['--search', '--', so, notice, emoji], ['--show', format, '--', 'fonts-example', 'libexample:amd64']]);
  const items = sources.sort().map(source => {
    if (source === so) return { source, sha256: hash, package: 'libexample:amd64', arch: 'amd64', version: '1:2.4~rc1-1+build1' };
    if ([notice, emoji].includes(source)) return { source, sha256: hash, package: 'fonts-example', arch: 'all', version: '3' };
    return { source, sha256: hash };
  });
  assert.deepEqual(log, [0, 8].map(offset => ({
    event: 'isolated-runtime', complete: true, offset, total: sources.length, items: items.slice(offset, offset + 8)
  })));
  function rejected(prepare, answers = []) {
    const output = [];
    assert.throws(() => inventory(prepare, () => answers.shift(), line => output.push(line)), /isolation check failed/);
    assert.ok(output.length > 0 && output.length <= 48);
    assert.ok(output.every(line => line.length <= 4096 && !line.includes('::') && !JSON.parse(line).complete));
    return output.flatMap(line => JSON.parse(line).items);
  }
  for (const invalid of [fonts, search + owner, search.trim(), fonts + owner.replace(so, emoji),
    search.replace(so, '/lib/libexample.so.1'), search.replace('libexample', 'two, libexample'),
    search.replace('libexample', '--flag'), search.replace('amd64', 'arm64'), search.replace('libexample', '::bad')])
    assert.deepEqual(rejected(stage, [invalid]), sources.map(source => ({ source, sha256: hash })));
  for (const invalid of ['', show + show, show.trim(), show.replace('installed', 'unpacked'), show.replace('1:2', '1::2'),
    show.replace('\tamd64', '\tall'), show.replace('fonts-example', 'libexample:amd64'), show.replace('fonts-example', 'other')])
    rejected(stage, [search, invalid]);
  for (const file of ['/home/test', '/tmp/runner', '/work/file', '/usr/bin/test', '/lib/liba.so', base + 'chrome_sandbox',
    lib + 'lib*.so', lib + 'lib::test.so', lib + '../libx.so', lib + 'lib' + 'x'.repeat(160) + '.so'])
    assert.deepEqual(rejected(add => add(file, hash)), []);
  assert.deepEqual(rejected(add => add('node', 'bad')), []);
  assert.deepEqual(rejected(add => add('node', hash)), [{ source: 'node', sha256: hash }]);
  assert.deepEqual(rejected(add => add(so, hash)), [{ source: so, sha256: hash }]);
  assert.deepEqual(rejected(add => { add(so, hash); add(so, '0'.repeat(64)); }), [{ source: so, sha256: hash }]);
  assert.equal(rejected(add => { for (let i = 0; i < 385; i++) add(lib + 'libx' + i + '.so', hash); }).length, 384);
}

const spec = command(['node', 'tools/input-test.js']);
const withBrowser = options({ ...spec, programs: chosen.programs }, '/temp', 'test=owned', 'image');
for (const [src, dst] of Object.entries(chosen.programs))
  assert.ok(withBrowser.includes('--mount=type=bind,src=' + src + ',dst=' + dst + ',readonly,bind-recursive=disabled'));
assert.ok(!withBrowser.some(arg => arg.includes('/opt/google/') || arg.includes('chrome_sandbox')));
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
assert.equal(remaining('1.00', 1), 1080000);
assert.throws(() => remaining('1.00', 1081));
for (const start of ['5', 'bad', '1234.00', '0.20']) assert.throws(() => remaining(start, 1081));
const exited = { Status: 'exited', ExitCode: 0 };
assert.equal(outcome(spec, exited, 'all passed (999999999 checks)'), 'Passed tools/input-test.js (999999999 checks)');
{
  const sim = command('node tools/simulate.js 1 --seed 229654 --check'.split(' '));
  const end = report('fingerprint 1000000006');
  const full = 'x'.repeat(2 * 1024 ** 2 - Buffer.byteLength(end)) + end;
  assert.equal(outcome(sim, exited, full), 'fingerprint 1000000006');
  assert.throws(() => outcome(sim, exited, 'x' + full));
  for (const bad of [null, 0, '', '<tag>', '../other', report('fingerprint ../other'), report('fingerprint <b>')])
    assert.throws(() => outcome(sim, exited, bad));
  assert.throws(() => outcome(sim, { ...exited, OOMKilled: true }, end));
}
assert.equal(outcome(spec, exited, '::warning::synthetic\nall passed (12 checks)\n'), 'Passed tools/input-test.js (12 checks)');
for (const bad of [{ Status: 'running' }, { ExitCode: 1 }, { ExitCode: 137 }, { Error: 'timeout' }, { OOMKilled: true }])
  assert.throws(() => outcome(spec, { ...exited, ...bad }, 'all passed (12 checks)'));
for (const text of ['', 'just output', 'all passed (0 checks)', 'all passed (1234567890 checks)', 'all passed (1 checks, job 2 of 5)'])
  assert.throws(() => outcome(spec, exited, text));
const net = command(['node', 'tools/net-test.js']);
const ice = '--env=BARKBITE_LOOPBACK_ICE=1';
// Exercise the launcher's environment and the driver's argument decision with
// invented input only. No suite is loaded and no browser or server starts here.
const entry = '/work/tools/net-test.js';
const chrome = '/chrome/chrome';
const normal = [
  '--headless=new', '--remote-debugging-port=0', '--user-data-dir=/tmp/profile',
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio',
  '--autoplay-policy=no-user-gesture-required', '--disable-renderer-backgrounding',
  '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
];
const ordinary = [...normal, '--no-sandbox', 'about:blank'];
const argsFor = (flag, path, file) => browser.launchArgs('/tmp/profile', { CI: '1', BARKBITE_LOOPBACK_ICE: flag, CHROME: path }, file, () => {});
assert.deepEqual(browser.launchArgs('/tmp/profile', {}, entry), [...normal, 'about:blank']);
for (const name of suites) {
  const file = name + '-test.js';
  const suite = command(['node', 'tools/' + file], name === 'layout' ? '1' : undefined);
  const flags = options(suite, '/temp', 't=owned', 'image');
  assert.equal(flags.includes(ice), name === 'net');
  if (name === 'net') assert.ok(flags.includes('--env=CHROME=' + chrome));
  assert.deepEqual(argsFor('1', chrome, '/work/tools/' + file),
    name === 'net' ? [...normal, '--allow-loopback-in-peer-connection',
      '--host-resolver-rules=MAP stun.l.google.com.:0 127.0.0.1, MAP stun1.l.google.com.:0 127.0.0.1',
      '--no-sandbox', 'about:blank'] : ordinary);
}
for (const flag of [undefined, '', '0', 'true', 1])
  assert.deepEqual(argsFor(flag, chrome, entry), ordinary);
for (const path of [undefined, '/usr/bin/chromium', chrome + '-other'])
  assert.deepEqual(argsFor('1', path, entry), ordinary);
for (const file of [undefined, 'net-test.js', join(import.meta.dirname, 'other', 'net-test.js'), entry + '.bak'])
  assert.deepEqual(argsFor('1', chrome, file), ordinary);
const launched = { pid: 1, execPath: '/bin/node', execArgv: ['--import', '/guard.mjs'], argv: ['/bin/node', entry],
  env: { CI: '1', BARKBITE_LOOPBACK_ICE: '1', CHROME: chrome } };
assert.deepEqual(browser.launchArgs('/tmp/profile', launched.env, entry), ordinary);
assert.throws(() => browser.checkedFixture(launched));
assert.throws(() => browser.checkedFixture({ ...launched, env: { CHROME: chrome } }));
assert.equal(browser.checkedFixture({ ...launched, env: {} }), undefined);
const scoped = { ...launched, barkbiteStun: () => {} };
assert.equal(browser.checkedFixture(scoped), scoped.barkbiteStun);
for (const key of ['CI', 'CHROME', 'BARKBITE_LOOPBACK_ICE']) {
  const changed = { ...scoped, env: { ...launched.env, [key]: undefined } };
  assert.throws(() => browser.checkedFixture(changed));
  assert.throws(() => connectionFixture(changed, () => {}));
}
for (const change of [{ pid: 2 }, { execPath: 'node' }, { execArgv: [] }, { execArgv: ['--import', '/other.mjs'] },
  { argv: ['node', entry] }, { execArgv: [...launched.execArgv, '--inspect'] },
  { argv: ['/bin/node', entry, 'more'] }, { argv: ['/bin/node', '/work/tools/ui-test.js'] }])
  assert.throws(() => connectionFixture({ ...launched, ...change }, () => {}));
// No socket or clock. Fixed transaction id and independently encoded
// IPv4 XOR-MAPPED-ADDRESS for the observed source port 50000.
const request = Buffer.from('000100002112a44200112233445566778899aabb', 'hex');
const answer = Buffer.from('0101000c2112a44200112233445566778899aabb002000080001e2425e12a443', 'hex');
async function bindings(fault) {
  const udp = new EventEmitter(), sent = [], scheduled = [], cancelled = [];
  let expire;
  let closed = 0, opened = 0, played = false;
  const socket = type => { assert.equal(type, 'udp4'); opened++; return udp; };
  const run = connectionFixture(launched, socket, (ms, onExpiry) => {
    assert.equal(expire, undefined);
    scheduled.push(ms);
    expire = onExpiry;
    return () => {
      assert.equal(expire, onExpiry);
      cancelled.push(ms);
      expire = undefined;
    };
  });
  assert.equal(opened, 0);
  udp.bind = (options, ready) => {
    assert.deepEqual(options, { address: '127.0.0.1', port: 19302, exclusive: true });
    if (fault === 'bind') udp.emit('error', new Error());
    else if (fault === 'bind timeout') expire();
    else ready();
  };
  udp.address = () => ({ family: 'IPv4', address: '127.0.0.1', port: fault === 'wrong port' ? 19303 : 19302 });
  udp.send = (bytes, port, ip, done) => {
    sent.push([bytes, port, ip]);
    if (fault === 'throw') throw new Error();
    if (fault !== 'pending' || sent.length < 3)
      done(fault === 'send' ? new Error() : null, fault === 'short' ? 31 : bytes.length);
  };
  udp.close = () => {
    closed++;
    if (fault === 'close') expire();
    else if (fault === 'close throws') throw new Error();
    else udp.emit('close');
  };
  const packet = (port, bytes = request, address = '127.0.0.1', family = 'IPv4') =>
    udp.emit('message', bytes, { address, port, family });
  const result = run(async join => {
    played = true;
    if (fault === 'early') packet(50000);
    join.begin();
    if (fault === 'timeout') { expire(); return new Promise(() => {}); }
    if (fault === 'suite') throw new Error('suite failed');
    if (fault?.bad) fault.bad(packet);
    packet(50000);
    packet(fault === 'repeat' ? 50000 : 50001);
    if (fault !== 'missing join') join.confirm();
    if (fault === 'pending') packet(50002);
    if (fault === 'later error') udp.emit('error', new Error());
    if (fault === 'second join') join.begin();
    if (fault === 'bound' || fault === 'overflow')
      for (let i = 2; i < (fault === 'bound' ? 256 : 257); i++) packet(50001);
  });
  if (!fault || fault === 'bound') {
    assert.equal(await result, true);
    assert.deepEqual(sent[0], [answer, 50000, '127.0.0.1']);
    assert.deepEqual(sent[1], [Buffer.from('0101000c2112a44200112233445566778899aabb002000080001e2435e12a443', 'hex'), 50001, '127.0.0.1']);
    assert.equal(sent.length, fault ? 256 : 2);
  } else await assert.rejects(result);
  if (fault?.bad) assert.equal(sent.length, 0);
  if (fault === 'early') assert.equal(sent.length, 0);
  if (fault === 'overflow') assert.equal(sent.length, 256);
  assert.equal(played, !['bind', 'bind timeout', 'wrong port'].includes(fault));
  assert.equal(closed, 1);
  assert.deepEqual(scheduled, [180000, 3000]);
  assert.deepEqual(cancelled, scheduled);
  assert.equal(expire, undefined);
  await assert.rejects(run(() => {}));
  assert.equal(opened, 1);
}
for (const fault of ['', 'bind', 'bind timeout', 'wrong port', 'send', 'short', 'throw', 'pending', 'suite', 'early', 'timeout', 'close', 'close throws', 'repeat',
  'missing join', 'later error', 'second join', 'bound', 'overflow']) await bindings(fault);
for (const bytes of [null, '', '<img>', '../file', Buffer.alloc(0), request.subarray(0, 19), Buffer.concat([request, Buffer.alloc(1)]),
  ...[0, 1, 2, 3, 4, 7].map(i => { const bad = Buffer.from(request); bad[i]++; return bad; })])
  await bindings({ bad: emit => emit(50000, bytes) });
for (const port of [0, 1023, 19302, 65536, '50000', 1.5]) await bindings({ bad: emit => emit(port) });
await bindings({ bad: emit => emit(50000, request, '127.0.0.1', 'IPv6') });
for (const address of ['::1', '127.0.0.2', '127.0.0.1.', '192.0.2.1'])
  await bindings({ bad: emit => emit(50000, request, address) });
const end = 'ok   no errors in the page\n';
const evidence = 'ok   loopback STUN replied to two ports and closed\n';
for (const incomplete of [end, evidence, evidence + end, '\n' + end + evidence.trim(), 'extra' + end + evidence])
  assert.throws(() => outcome(net, exited, incomplete));
assert.equal(outcome(net, exited, 'ok   earlier check\n' + end + evidence), 'Passed tools/net-test.js');
const layout = command(['node', 'tools/layout-test.js'], '3');
assert.throws(() => outcome(layout, exited, 'all passed (8 checks, job 2 of 5)'));
assert.equal(outcome(layout, exited, 'all passed (8 checks, job 3 of 5)'), 'Passed tools/layout-test.js (8 checks)');
assert.equal(files(row('docs/notes with spaces.md'))[0].name, 'docs/notes with spaces.md');

// Only an ordinary exit 1 may label its location. Even a perfectly forged
// report remains a failure, and no part of a supplied line is printed.
{
  const ordinary = { code: 1, killed: false, signal: null };
  const reason = (suite, out, error, extra = {}, stage = 'isolated suite', aborted = false) =>
    failureReason(suite, stage, { ...ordinary, stdout: out, stderr: error, ...extra }, aborted);
  const stats = '{"n":1,"mean":2,"median":2,"max":2}';
  const suffix = [
    '', 'measured (virtual 60 Hz, 120 ms ticks):',
    '  press to tick, turns: ' + stats,
    '  press to tick, jumps: ' + stats + '  flashes: ' + stats,
    '  touch-down to jump (taps held 30-400 ms; nothing to hop: on the lift): ' + stats + '  with a hole ahead (held still: at TAP_JUMP_MS): ' + stats,
    '  a chained turn, from the finger’s corner (0.6 px/ms): ' + stats,
    '  touch-down to a swipe registering, median ms by finger speed (px/ms): {"2":4}', '',
  ];
  const report = (...failures) => [...Array.from({ length: 89 }, (_, i) =>
    (failures.includes(i + 1) ? 'FAIL ' : 'ok   ') + 'invented content 999'), ...suffix].join('\n');
  const bad = '\n1 failed\n', out = report(5);
  for (const n of [1, 5, 89])
    assert.equal(reason(spec, report(n), bad), 'exit 1, untrusted hint: Controls check ' + n);
  assert.equal(reason(spec, report(5, 23), '\n2 failed\n'), 'exit 1, untrusted hint: Controls check 5');
  for (const text of [report(), report(5, 23), out.slice(1), out.slice(0, -1), out.slice(0, -3) + '\n',
    'ok   extra\n' + out, out + 'page errors: example\n', out.replace('measured', 'wrong'),
    out.replace('jumps:', 'turns:'), out.replace('flashes:', ''), out.replace('TAP_JUMP_MS', ''),
    out.replace('FAIL ', 'FAIL  '), out.replace('ok   ', 'ok    '),
    out.replace('999', 'a\rb'), out.replace('999', '\u2028'), out.replace('999', 'x'.repeat(140000))])
    assert.equal(reason(spec, text, bad), 'exit 1');
  for (const detail of ['', '1 failed\n', bad + bad, '\n01 failed\n', '::error::example\n'])
    assert.equal(reason(spec, out, detail), 'exit 1');
  const milestones = [
    'the relays out of reach: the room opens on the broker',
    'a room opens on the relays alone (?way=relays), with a code',
    'the friend joins by the code, through the relays, and the host’s lobby shows them',
    'the round runs on the friend’s screen from the host’s ticks, and the host times the friend’s pongs',
  ].map(s => 'ok   ' + s + '\n');
  const fail = 'FAIL: invented content\n', room = milestones[0] + 'ok   earlier check\n' + milestones[1];
  const location = 'exit 1, untrusted hint: Connections after room';
  for (const [stdout, stderr] of [
    [room + 'ok   x\n'.repeat(253), fail], [room, fail + '    at x\n'.repeat(32)],
    [room + 'ok   x'.padEnd(131071 - Buffer.byteLength(room), 'a') + '\n', fail],
    [room, 'FAIL: x'.padEnd(131071, 'a') + '\n'],
  ]) assert.equal(reason(net, stdout, stderr), location);
  assert.equal(reason(net, room + 'ok   x\n'.repeat(254), fail), 'exit 1');
  assert.equal(reason(net, room + 'ok   x'.padEnd(131072 - Buffer.byteLength(room), 'a') + '\n', fail), 'exit 1');
  assert.equal(reason(net, room, 'FAIL: x'.padEnd(131072, 'a') + '\n'), 'exit 1');
  for (const [i, label] of ['broker', 'room', 'join', 'round'].entries())
    assert.equal(reason(net, milestones.slice(0, i + 1).join(''), fail), 'exit 1, untrusted hint: Connections after ' + label);
  assert.equal(reason(net, room, fail), 'exit 1, untrusted hint: Connections after room');
  const timeout = 'FAIL: Error: timed out\n    at check (<anonymous>:1:2), waiting for invented condition\n';
  assert.equal(reason(net, room, timeout), 'exit 1, untrusted hint: Connections after room');
  const joinWait = "friendWin.SnakeDebug.online()?.role === 'guest' && SnakeDebug.online().players.length === 2 && SnakeDebug.online()";
  const hint = bits => timeout.replace('timed out', 'timed out [join ' + bits + ']').replace('invented condition', joinWait);
  const prefix = 'exit 1, untrusted hint: Connections after room, observed: ';
  for (const [bits, seen] of Object.entries({
    '1????': 'submit', '11???': 'submit, offer', '111??': 'submit, offer, answer',
    '1111?': 'submit, offer, answer, guest role', '111?1': 'submit, offer, answer, host two',
    '11111': 'submit, offer, answer, guest role, host two',
  })) assert.equal(reason(net, room, hint(bits)), prefix + seen);
  const detail = hint('111??');
  for (const bits of ['', '?????', '?1???', '1?1??', '11?1?', '1???1', '111', '111111', '11100', '111??] [join 11111',
    'sample-private', 'x'.repeat(140000)])
    assert.equal(reason(net, room, hint(bits)), 'exit 1');
  for (const text of [detail + detail, detail.slice(0, -1), detail.replace(joinWait, 'other'), detail.replace('timed out', 'invented'),
    detail.replace('at check', 'at other'), detail.replace(' (<anonymous>', ' sample-private (<anonymous>'),
    detail.replaceAll(']', '] sample-private'), detail.replaceAll(']', '] ::warning::x'), detail.replaceAll(']', ']\n    at other')])
    assert.equal(reason(net, room, text), 'exit 1');
  for (const text of [milestones[1], milestones[0], room + milestones[1], room + milestones[2], room + 'ok   extra\n', room + detail])
    assert.equal(reason(net, text, detail), 'exit 1');
  assert.equal(reason(net, room, detail, { killed: true }), 'exit 1');
  assert.equal(reason(net, room, detail, { signal: 'SIGKILL' }), 'exit 1');
  assert.equal(reason(net, room, detail, {}, 'isolated suite', true), 'cancelled or timed out');
  assert.equal(reason(net, room, detail, {}, 'completion check'), 'exit 1');
  assert.equal(reason(spec, room, detail), 'exit 1');
  assert.throws(() => outcome(net, exited, room + detail));
  assert.throws(() => outcome(net, { ...exited, ExitCode: 1 }, room + detail + 'ok   no errors in the page\n'));
  for (const text of [milestones[1], room + milestones[1], room + milestones[3], room.slice(0, -1),
    'other\n' + room, room + 'ok   no errors in the page\n', room + 'FAIL injected\n', 'ok   x\n'.repeat(257) + room, out])
    assert.equal(reason(net, text, fail), 'exit 1');
  for (const text of ['', '<tag>\n', '../file\n', 'FAIL: cut off', fail + fail, 'page errors: example\n', 'FAIL: ::warning::example\n',
    timeout + 'trailing\n', fail + '    at example\n'.repeat(33), fail + ' '.repeat(100000) + 'x\n'])
    assert.equal(reason(net, room, text), 'exit 1');
  for (const other of [spec, layout, command(['node', 'tools/ui-test.js'])])
    assert.equal(reason(other, room, fail), 'exit 1');
  assert.equal(reason(layout, out, bad), 'exit 1');
  for (const extra of [{ signal: 'SIGKILL' }, { killed: true }, { signal: undefined }, { stdout: null }, { stderr: null }])
    assert.equal(reason(net, room, fail, extra), 'exit 1');
  assert.equal(reason(net, room, fail, {}, 'completion check'), 'exit 1');
  assert.equal(reason(net, room, fail, {}, 'isolated suite', true), 'cancelled or timed out');
  assert.equal(reason(net, room, fail, { code: 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER' }), 'output limit');
  assert.equal(reason(net, room, fail, { code: 'unknown' }), 'unverified');
  for (const code of [0, 2, 137]) assert.equal(reason(net, room, fail, { code }), 'exit ' + code);
  assert.throws(() => outcome(net, { ...exited, ExitCode: 1 }, room + 'ok   no errors in the page\n'));
}

for (const failure of ['none', 'before import', 'pending', 'daemon', 'scratch']) {
  const state = { started: failure !== 'before import', pending: failure === 'pending' };
  const order = [];
  const result = teardown(state, async () => {
    order.push('daemon');
    if (failure === 'daemon') throw new Error();
  }, () => {
    order.push('scratch');
    if (failure === 'scratch') throw new Error();
  });
  if (['none', 'before import'].includes(failure)) await result;
  else await assert.rejects(result);
  assert.deepEqual(order, state.started ? ['daemon', 'scratch'] : ['scratch']);
  assert.equal(state.cleanup, failure === 'none' ? 'verified' : state.started ? 'uncertain' : 'never-started');
}

{
  const state = { started: false }, order = [];
  await assert.rejects(teardown(state, async () => order.push('daemon'), () => {
    order.push('scratch');
    throw new Error('scratch removal failed');
  }), /scratch removal failed/);
  assert.deepEqual(order, ['scratch']);
  assert.equal(state.cleanup, 'uncertain');
}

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
for (const entry of ['../other', '<tag>', id + '\n' + id, id + 'a', null, 0]) {
  const calls = [];
  await assert.rejects(clean(async args => { calls.push(args[1]); return entry; }, 'test=owned', {}));
  assert.deepEqual(calls, ['ls']);
}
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
