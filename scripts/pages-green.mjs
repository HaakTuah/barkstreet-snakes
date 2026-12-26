// Pages is one of several independent main workflows. Branch protection cannot attest their push results.
// Wait in the read-only job. Check once again in the publisher's pre-push hook, even on a rerun or lease retry.
// Last line: yes
// Done: stop publication without complete, successful checks for the current main commit.
import { setTimeout as sleep } from 'node:timers/promises';
import { ghCall } from '../core/scripts/gh-pages.mjs';
import { aCommit, aRepository, parseBounded } from '../core/scripts/guards.mjs';
import { runsAt } from '../core/scripts/main-checks.mjs';
import { started } from '../core/scripts/started.mjs';

// Paths identify main push workflows. GitHub Actions suite IDs tie their jobs to those runs (names alone cannot).
// The ruleset's licences and audit are PR-only. Require the selector too, even though it isn't a required context.
const TESTS = '.github/workflows/tests.yml';
const NO_LAYOUT = 'layout (${{ matrix.what }})';
const REQUIRED = new Map([
  ['.github/workflows/codeql.yml', ['analyze / Analyze (actions)', 'analyze / Analyze (javascript-typescript)']],
  ['.github/workflows/copies.yml', ['copies / copies']],
  ['.github/workflows/core.yml', ['core / core']],
  ['.github/workflows/personal-terms.yml', ['check / check']],
  [TESTS, ['changes', 'node', 'browser', 'node-tests', 'headless', 'ui']]
]);
const id = n => Number.isSafeInteger(n) && n > 0;
const passed = row => row.status === 'completed' && row.conclusion === 'success';

function github(route, timeout) {
  try {
    return parseBounded(ghCall([route], { timeout, killSignal: 'SIGKILL', maxBuffer: 8 << 20 }));
  } catch {
    throw new Error('GitHub could not supply the check evidence');
  }
}

// Use the core's page consistency checks for both lists. Verify even a single page and refuse the search cap.
function list(read, route, key) {
  const page = runsAt(route, path => {
    const data = read(path);
    return { total_count: data.total_count, workflow_runs: data[key] };
  });
  const rows = page?.workflow_runs;
  if (!Array.isArray(rows) || rows.length !== page.total_count || rows.length >= 1000 ||
      rows.some(row => !id(row?.id)) || new Set(rows.map(row => row.id)).size !== rows.length) {
    throw new Error('Incomplete or ambiguous GitHub results');
  }
  return rows;
}

function fromMain(run, repo, sha) {
  return run.head_sha === sha && run.head_branch === 'main' && run.repository?.full_name === repo &&
    run.head_repository?.full_name === repo && id(run.run_attempt) && id(run.check_suite_id) &&
    typeof run.path === 'string' && run.path.length > 0 && typeof run.event === 'string' && run.event.length > 0;
}

// Pages cannot wait for itself. PR comments and preview maintenance are recorded against the main tip too.
function unrelated({ path, event }) {
  return (path === '.github/workflows/pages.yml' && ['push', 'workflow_dispatch'].includes(event)) ||
    (path === '.github/workflows/preview.yml' && event === 'workflow_run') ||
    (path === '.github/workflows/security-review.yml' && event === 'issue_comment');
}

function workflows(read, repo, sha) {
  const runs = list(read, `actions/runs?head_sha=${sha}&branch=main`, 'workflow_runs');
  const missing = new Set(REQUIRED.keys()), suites = new Map();
  let pending = false;
  for (const run of runs) {
    const { path, event, check_suite_id: suite } = run;
    if (!fromMain(run, repo, sha) || suites.has(suite)) {
      throw new Error('Workflow source or attempt could not be verified');
    }
    if (unrelated(run)) {
      suites.set(suite, null);
      continue;
    }
    suites.set(suite, run);
    if (event === 'push') missing.delete(path);
    if (run.status !== 'completed') pending = true;
    else if (!passed(run)) throw new Error('A main workflow did not pass');
  }
  return pending || missing.size ? null : suites;
}

// The node and browser gates in tests.yml check each selection against the changes job.
// Only their conditional dependencies may be skipped.
function pushJobs(path, jobs) {
  const results = new Map();
  for (const job of jobs) {
    if (results.has(job.name)) throw new Error('Ambiguous main job');
    results.set(job.name, job.conclusion);
    if (!passed(job) && !(path === TESTS && job.conclusion === 'skipped' &&
        ['node-tests', 'headless', 'ui', NO_LAYOUT].includes(job.name))) {
      throw new Error('A main job did not pass');
    }
  }
  if (!jobs.length || REQUIRED.get(path)?.some(name => !results.has(name))) return false;
  return path !== TESTS || selectedJobs(results, jobs);
}

// When no page test applies GitHub reports a single unexpanded, skipped matrix.
// All five expanded legs must succeed alongside ui. Headless follows code, independently of page.
function selectedJobs(results, jobs) {
  if (results.get('node-tests') === 'skipped' && results.get('headless') !== 'skipped') return false;
  const layout = jobs.filter(job => job.name.startsWith('layout ('));
  if (results.get('ui') === 'skipped') {
    return layout.length === 1 && results.get(NO_LAYOUT) === 'skipped';
  }
  return !results.has(NO_LAYOUT) && layout.length === 5 && layout.every(passed);
}

function checkSource(check, sha) {
  return check.head_sha === sha && id(check.check_suite?.id) && id(check.app?.id) &&
    typeof check.name === 'string' && check.name.length > 0;
}

function checks(read, sha, suites) {
  const rows = list(read, `commits/${sha}/check-runs?filter=latest`, 'check_runs');
  const jobs = new Map();
  for (const check of rows) {
    if (!checkSource(check, sha)) throw new Error('Check source could not be verified');
    const suite = check.check_suite.id;
    const run = check.app.id === 15368 ? suites.get(suite) : undefined; // GitHub Actions only
    if (run === null) continue;
    if (check.status !== 'completed') return false;
    if (run?.event === 'push') {
      if (!jobs.has(suite)) jobs.set(suite, []);
      jobs.get(suite).push(check);
    } else if (!passed(check)) throw new Error('Another check did not pass');
  }
  for (const [suite, run] of suites) {
    if (run?.event === 'push' && !pushJobs(run.path, jobs.get(suite) ?? [])) return false;
  }
  return statusesPass(read, sha);
}

// The combined endpoint says pending with zero contexts when a commit has no legacy statuses.
function statusesPass(read, sha) {
  const { sha: target, total_count: count, statuses, state } = read(`commits/${sha}/status?per_page=100`);
  if (target !== sha || !Array.isArray(statuses) || count !== statuses.length || count > 100) {
    throw new Error('Incomplete commit statuses');
  }
  if (!count) return state === 'pending';
  if (state === 'pending') return false;
  if (state !== 'success' || statuses.some(row => row?.state !== 'success' ||
      typeof row.context !== 'string' || !row.context.trim()) ||
      new Set(statuses.map(row => row.context.toLowerCase())).size !== count) {
    throw new Error('Missing, duplicate or unsuccessful commit status');
  }
  return true;
}

function sameAttempts(runs, latest) {
  return latest && latest.size === runs.size && [...latest].every(([key, run]) => {
    const prior = runs.get(key);
    return run ? prior?.id === run.id && prior.run_attempt === run.run_attempt &&
      prior.path === run.path && prior.event === run.event : prior === null;
  });
}

function limitedReads(repo, read, wait, now) {
  // Leave room in the repository's shared 1,000 requests/hour even on long, heavily paged runs.
  // A single verification reads at most three ten-page lists, the combined status and the ref.
  let left = wait ? 240 : 32;
  const deadline = now() + 30 * 60 * 1000;
  const allowance = limit => {
    if (!left) throw new Error('Pages reached its GitHub request limit');
    const ms = Math.floor(deadline - now());
    if (!(ms > 0)) throw new Error('Pages reached its 30-minute limit'); // a zero timeout disables the limit
    return Math.min(limit, ms);
  };
  const get = path => {
    const timeout = allowance(15000);
    left--;
    return read(`repos/${repo}/${path}`, timeout);
  };
  return { get, deadline, delay: () => allowance(20000) };
}

export async function verify(env, { read = github, wait = false, now = () => performance.now(), pause = sleep } = {}) {
  const { GITHUB_REPOSITORY: repo, GITHUB_SHA: sha, GITHUB_REF: ref, GITHUB_EVENT_NAME: event } = env;
  if (!aRepository(repo) || !aCommit(sha) || ref !== 'refs/heads/main' || !['push', 'workflow_dispatch'].includes(event)) {
    throw new Error('Only a main push or a main dispatch can publish');
  }
  const { get, deadline, delay } = limitedReads(repo, read, wait, now);
  do {
    const runs = workflows(get, repo, sha);
    // A rerun keeps its ID. Re-read the attempts after the other reports, then check the ref last.
    const latest = runs && checks(get, sha, runs) && workflows(get, repo, sha);
    const tip = get('git/ref/heads/main');
    if (tip.ref !== ref || tip.object?.type !== 'commit' || tip.object.sha !== sha) throw new Error('Main changed');
    if (now() >= deadline) break;
    if (sameAttempts(runs, latest)) return;
    if (!wait) break;
    await pause(delay());
  } while (now() < deadline);
  throw new Error('Missing, pending or changing main checks');
}

if (started(import.meta.url)) {
  try {
    await verify(process.env, { wait: process.argv[2] === '--wait' });
    console.log('Verified all main checks at the current tip.');
  } catch (error) {
    console.error(`Pages held. ${error.message}. Mend: verify main and all push checks, then rerun Pages on the current tip.`);
    process.exitCode = 1;
  }
}
