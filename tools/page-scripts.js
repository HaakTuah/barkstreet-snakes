// The scope and lesson checks read the same page with Node's own parser.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

module.exports = function pageScripts(test) {
  // The parser is internal. Restart once, keeping the audit's VM preload.
  const args = process.execArgv;
  if (!args.includes('--expose-internals')) {
    const imports = args.filter((arg, i) => arg === '--import' || args[i - 1] === '--import' || arg.startsWith('--import='));
    const child = spawnSync(process.execPath, ['--expose-internals', ...imports, test, ...process.argv.slice(2)], { stdio: 'inherit' });
    if (child.error) throw child.error;
    process.exit(child.status ?? 1);
  }
  const acorn = require('internal/deps/acorn/acorn/dist/acorn');
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  return { acorn, scripts };
};
