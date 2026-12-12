// A change to power pricing must not stop the fork tool loading the current AI (#857).
{
  const tool = path.join(ROOT, 'tools/dev/fork-moves.js');
  const args = [tool, ROOT, '--move', 'fly', '--forced', '--rounds', '0', '--json'];
  const result = JSON.parse(require('child_process').execFileSync(process.execPath, args, { encoding: 'utf8' }));
  check('the move study patches the current AI before the first tick',
    result.move === 'fly' && result.forced && result.rounds === 0 && result.uses === 0);
}
