// #837, floor rule 12. A good build on its own must never authorize a root publication.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { verify } from '../scripts/pages-green.mjs';

const workflow = readFileSync(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8');
const publisher = workflow.split('\n  publish:\n')[1];

const env = {
  GITHUB_REPOSITORY: 'sample/board', GITHUB_SHA: 'c'.repeat(40),
  GITHUB_REF: 'refs/heads/main', GITHUB_EVENT_NAME: 'push'
};
const target = env.GITHUB_SHA, other = 'd'.repeat(40);
const skipped = 'layout (${{ matrix.what }})';

function fixture() {
  const runs = [], jobs = [], repo = { full_name: env.GITHUB_REPOSITORY };
  function add(file, names, event = 'push') {
    const suite = runs.length + 1;
    const run = {
      id: suite + 100, check_suite_id: suite, run_attempt: 1, event, path: `.github/workflows/${file}.yml`,
      repository: repo, head_repository: repo, head_sha: target, head_branch: 'main', status: 'completed', conclusion: 'success'
    };
    runs.push(run);
    for (const name of names) jobs.push({
      id: jobs.length + 1, app: { id: 15368 }, check_suite: { id: suite }, name, head_sha: target,
      status: 'completed', conclusion: [skipped, 'ui'].includes(name) ? 'skipped' : 'success'
    });
    return run;
  }
  const job = name => jobs.find(row => row.name === name);
  const tests = add('tests', ['changes', 'node', 'browser', 'node-tests', 'headless', 'ui', skipped]);
  add('core', ['core / core']);
  add('copies', ['copies / copies']);
  add('personal-terms', ['check / check']);
  add('codeql', ['analyze / Analyze (actions)', 'analyze / Analyze (javascript-typescript)']);
  add('pages', ['green']).status = job('green').status = 'in_progress';
  add('preview', ['preview / publish'], 'workflow_run').conclusion = job('preview / publish').conclusion = 'skipped';
  add('security-review', ['queue / prove'], 'issue_comment').conclusion = job('queue / prove').conclusion = 'skipped';
  const tip = { ref: env.GITHUB_REF, object: { type: 'commit', sha: target } };
  const legacy = { sha: target, state: 'pending', total_count: 0, statuses: [] };
  function read(route) {
    const [path, query] = route.split('?'), args = new URLSearchParams(query);
    const page = (list, field) => {
      assert.equal(args.get('per_page'), '100');
      const start = ((args.get('page') ?? 1) - 1) * 100;
      return structuredClone({ total_count: list.length, [field]: list.slice(start, start + 100) });
    };
    switch (path) {
      case 'repos/sample/board/actions/runs':
        assert.equal(args.get('head_sha'), target);
        assert.equal(args.get('branch'), 'main');
        return page(runs, 'workflow_runs');
      case `repos/sample/board/commits/${target}/check-runs`:
        assert.equal(args.get('filter'), 'latest');
        return page(jobs, 'check_runs');
      case `repos/sample/board/commits/${target}/status`: return legacy;
      case 'repos/sample/board/git/ref/heads/main': return tip;
      default: assert.fail('unexpected request');
    }
  }
  return { runs, jobs, job, tests, add, read, tip, legacy };
}

test('the root publisher alone can write and rechecks the commit at push', () => {
  assert.match(publisher, /needs: \[build, green\]/, 'a build alone must not start the publisher');
  assert.doesNotMatch(workflow.split('\n  publish:\n')[0], /: write/);
  assert.match(workflow, /run: node scripts\/pages-green\.mjs --wait/);
  assert.match(publisher, /pre-push[\s\S]*node "\$GITHUB_WORKSPACE\/scripts\/pages-green.mjs"[\s\S]*core\.hooksPath/);
  assert.match(publisher, /git ls-remote --exit-code origin refs\/heads\/main/);
  assert.match(publisher, /bash core\/scripts\/site-publish.sh root site/);
});

test('the writer checkout leaves no credentials and only origin gets the publishing helper', () => {
  const checkout = publisher.split('      - uses: actions/setup-node@')[0];
  assert.match(checkout, /^ +persist-credentials: false$/m);
  assert.match(publisher, /GIT_CONFIG_KEY_1=credential\.helper GIT_CONFIG_VALUE_1=''/);
  assert.match(publisher, /GIT_CONFIG_KEY_2="credential\.\$origin\.helper" GIT_CONFIG_VALUE_2='!gh auth git-credential'/);
});

test('ready pull requests and the main publication gate both run these checks', () => {
  const tests = readFileSync(new URL('../.github/workflows/tests.yml', import.meta.url), 'utf8');
  const node = tests.split('\n  node-tests:\n')[1].split('\n  headless:\n')[0];
  assert.match(node, /if: github\.event_name == 'pull_request'\s+run: node tools\/pages-green-test\.mjs/);
  assert.match(workflow.split('\n  green:\n')[1].split('\n  publish:\n')[0], /run: node tools\/pages-green-test\.mjs/);
});

function runPageJobs(f) {
  f.job('ui').conclusion = 'success';
  const first = f.job(skipped);
  first.name = 'layout (1)';
  first.conclusion = 'success';
  for (let i = 2; i <= 5; i++) f.jobs.push({ ...first, id: 100 + i, name: `layout (${i})` });
}

test('code, docs, core-only and all five page jobs can pass on a push or dispatch', async () => {
  const f = fixture();
  await verify(env, f);
  f.tests.run_attempt++;
  f.job('headless').conclusion = 'skipped';
  await verify({ ...env, GITHUB_EVENT_NAME: 'workflow_dispatch' }, f);
  f.job('node-tests').conclusion = 'skipped';
  await verify(env, f);
  f.job('headless').conclusion = f.job('node-tests').conclusion = 'success';
  runPageJobs(f);
  await verify(env, f);
  f.jobs.pop();
  await assert.rejects(verify(env, f));
});

test('fonts/README.md selects UI and layout independently of code and core scripts', async () => {
  const f = fixture();
  runPageJobs(f);
  f.job('headless').conclusion = 'skipped';
  // A simultaneous core script change selects node-tests, still without headless.
  for (const node of ['skipped', 'success']) {
    f.job('node-tests').conclusion = node;
    await verify(env, f);
    await verify({ ...env, GITHUB_EVENT_NAME: 'workflow_dispatch' }, f);
    for (const name of ['changes', 'node', 'browser', 'ui', 'layout (3)']) {
      f.job(name).conclusion = 'skipped';
      await assert.rejects(verify(env, f));
      f.job(name).conclusion = 'success';
    }
  }
});

test('a manual run never replaces a required push or authorizes another ref', async () => {
  for (const change of [
    { GITHUB_REF: 'refs/heads/other' }, { GITHUB_REF: 'refs/tags/main' }, { GITHUB_EVENT_NAME: 'pull_request' },
    { GITHUB_REPOSITORY: '../other' }, { GITHUB_SHA: target + '0' }, { GITHUB_SHA: null }
  ]) await assert.rejects(verify({ ...env, ...change }, fixture()));
  const f = fixture();
  f.tests.event = 'workflow_dispatch';
  await assert.rejects(verify({ ...env, GITHUB_EVENT_NAME: 'workflow_dispatch' }, f));
});

test('required workflows and jobs need exact source, identity, successful result and current main', async () => {
  for (const breakProof of [
    f => f.runs.splice(0, 1),
    f => f.jobs.splice(0, 1),
    f => f.tests.path = '.github/workflows/else.yml',
    f => f.tests.path = '../tests.yml',
    f => f.tests.repository = null,
    f => f.job('browser').name = '<em>browser</em>',
    f => f.jobs.splice(f.jobs.indexOf(f.job('node-tests')), 1),
    f => f.tests.head_branch = 'other',
    f => f.tests.head_repository = { full_name: 'fork/board' },
    f => f.tests.head_sha = other,
    f => f.tests.run_attempt = 0,
    f => f.tests.status = 'queued',
    f => f.tests.conclusion = 'skipped',
    f => f.job('node').conclusion = 'skipped',
    f => f.job('browser').conclusion = 'neutral',
    f => f.job('changes').status = 'in_progress',
    f => f.job('core / core').head_sha = other,
    f => f.job('check / check').check_suite = { id: 999 },
    f => f.job('analyze / Analyze (actions)').app.id = 42,
    f => f.jobs.push({ ...f.job('node'), id: 999 }),
    f => f.job('headless').conclusion = 'cancelled',
    f => f.job('ui').conclusion = 'success',
    f => f.job(skipped).conclusion = 'success',
    f => f.job('node-tests').conclusion = 'skipped',
    f => f.tip.object.sha = other,
    f => f.tip.object.type = 'tag',
    f => f.tip.ref = 'refs/heads/other'
  ]) {
    const f = fixture();
    breakProof(f);
    await assert.rejects(verify(env, f), String(breakProof));
  }
});

test('extra workflows, external checks and commit statuses can hold publication', async () => {
  const f = fixture();
  Object.assign(f.legacy, { state: 'success', total_count: 1, statuses: [{ context: 'scan', state: 'success' }] });
  const schedule = f.add('look', ['look'], 'schedule');
  f.job('look').app.id = 42;
  await verify(env, f);
  schedule.conclusion = 'failure';
  await assert.rejects(verify(env, f));
  schedule.conclusion = 'success';
  f.job('look').conclusion = 'timed_out';
  await assert.rejects(verify(env, f));
  f.job('look').conclusion = 'success';
  f.legacy.statuses[0].state = 'error';
  await assert.rejects(verify(env, f));
  f.legacy.statuses[0].state = 'success';
  f.legacy.statuses.push({ context: 'Scan', state: 'success' });
  f.legacy.total_count = 2;
  await assert.rejects(verify(env, f));
  f.legacy.statuses.length = 0;
  await assert.rejects(verify(env, f));
  f.legacy.statuses = Array.from({ length: 101 }, (_, i) => ({ context: 'extra' + i, state: 'success' }));
  f.legacy.total_count = 101;
  await assert.rejects(verify(env, f));
});

test('all five push workflows are mandatory even when another event succeeds', async () => {
  for (let i = 0; i < 5; i++) {
    const f = fixture();
    f.runs[i].event = 'schedule';
    await assert.rejects(verify(env, f));
  }
  const f = fixture();
  f.add('tests', [], 'push').status = 'in_progress';
  await assert.rejects(verify(env, f));
});

test('all pages count, including a failure on the second, a duplicate and a truncated response', async () => {
  const f = fixture();
  while (f.runs.length < 101) f.add('extra', ['extra']);
  await verify(env, f);
  f.jobs.at(-1).conclusion = 'failure';
  await assert.rejects(verify(env, f));
  f.jobs.at(-1).conclusion = 'success';
  const next = f.add('other', ['more']);
  next.conclusion = 'skipped';
  await assert.rejects(verify(env, f));
  next.conclusion = 'success';
  f.runs.at(-1).id = f.tests.id;
  await assert.rejects(verify(env, f));
  const full = fixture();
  while (full.jobs.length < 1000) full.jobs.push({ ...full.job('green'), id: full.jobs.length + 1 });
  await assert.rejects(verify(env, full));
  for (const bad of [null, {}, { total_count: 1, workflow_runs: [] }, { total_count: 1001 }]) {
    await assert.rejects(verify(env, { read: () => bad }));
  }
  await assert.rejects(verify(env, { read: () => { throw new Error('permission denied'); } }));
});

test('a pending run can finish, but a timeout, changing attempt or newer tip cannot grant permission', async () => {
  const f = fixture();
  f.tests.status = 'in_progress';
  await assert.rejects(verify(env, f));
  let clock = 0;
  const opts = { ...f, wait: true, now: () => clock, pause: ms => { clock += ms; } };
  await assert.rejects(verify(env, opts));
  assert.equal(clock, 1800000);
  await verify(env, { ...opts, pause: () => { f.tests.status = 'completed'; } });
  for (const change of [() => f.tests.run_attempt++, () => f.tip.object.sha = other]) {
    await assert.rejects(verify(env, { read: route => {
      if (route.includes('/check-runs?')) change();
      return f.read(route);
    } }));
  }
});

test('a paginated wait stops within the shared GitHub request budget', async () => {
  const f = fixture();
  f.tests.status = 'in_progress';
  while (f.runs.length < 201) f.add('extra', []);
  let clock = 0, requests = 0;
  await assert.rejects(verify(env, {
    wait: true, now: () => clock, pause: ms => { clock += ms; },
    read: route => { requests++; return f.read(route); }
  }), /request limit/);
  assert.equal(requests, 240);
  assert.equal(clock, 59 * 20000); // four reads per poll, no sleep after the last allowance
});

test('slow reads and the last sleep share the same 30-minute deadline', async () => {
  const f = fixture();
  f.tests.status = 'in_progress';
  for (const [cost, lastTimeout, lastSleep] of [[14280, 3280, 20000], [1000, 15000, 16000]]) {
    let clock = 0, timeout, slept;
    await assert.rejects(verify(env, {
      wait: true, now: () => clock,
      read: (route, ms = 15000) => {
        timeout = ms;
        clock += Math.min(cost, ms);
        return f.read(route);
      },
      pause: ms => { slept = ms; clock += ms; }
    }), /30-minute|Missing, pending/);
    assert.equal(clock, 1800000);
    assert.equal(timeout, lastTimeout);
    assert.equal(slept, lastSleep);
  }
});

test('a green result arriving at the deadline cannot authorize a push', async () => {
  const f = fixture();
  let clock = 0;
  await assert.rejects(verify(env, {
    wait: true, now: () => clock, read: route => {
      if (route.endsWith('/git/ref/heads/main')) clock = 1800000;
      return f.read(route);
    }
  }), /Missing, pending/);
});
