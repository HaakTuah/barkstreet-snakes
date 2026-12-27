# What disappears when testing only the result

The [earlier membership comparison](../2026-12-27-isolation/PARTS.md) distinguished the six launchers from 92 shared pieces of tests. The [two call locations](sites.tsv) were checked directly in a 310-byte slice and a 114-byte line. The ten configured test patterns select both launchers only through pattern 3. Neither part matches any of the ten.

| Fragment under tools | Line | Call column | Method column | Meaning |
| --- | ---: | ---: | ---: | --- |
| chatter/01-playing-every-voice.js | 22 | 59 | 64 | The supplied performance callback contains a Date.now call |
| rules/99-fork-moves.js | 5 | 29 | 54 | The code calls execFileSync directly on a literal module import |

Columns are one-based. Eight parser controls distinguished actual call syntax from comments, strings, simple member reads, aliases, indirect calls and other receivers. They also checked duplicate sites. The two original expressions were parsed without evaluating them. These data say nothing about the number of invocations or a launch outcome. A syntax location is a different measure from an import or a file-level finding.

## Comparing object and output

The zero-round check at lines 3–7 of the rules fragment uses normal child completion and parses all of the returned text. The four fields must give fly, a truthy forced flag and numeric zeros for rounds and uses. It does not check that the flag is Boolean or require empty diagnostics. The entry already defaults to fly, so a correct move cannot establish that the option was passed.

[Fourteen synthetic pairs](format.tsv) use the original 82-byte field condition. Each row supplies an object separately from its modeled exit and decoded output. The object check passed in nine rows, including repeated uses of the same object. Five outputs passed and five failed a field. Two more failed to parse. In two cases a modeled nonzero exit prevented parsing. That gives twelve real parses of synthetic text, with no child launch.

- A nonempty string spelling false passed. A string zero in either numeric field failed.
- Whitespace and an extra field passed. An ordinary message or an extra non-JSON line before valid JSON failed.
- In the last two pairs the object and output deliberately disagree in opposite directions. The two paths must stay independent.

[The six distinctions](options.tsv) include a missing JSON option. A program can build the expected object and still print unusable text. The later in-process case omits both forced and JSON options and discards the output. A fresh execution context can reuse cached modules. It cannot by itself prove executable startup or stream isolation. Preserve the command check and its limits. No real command behavior was observed by this comparison. See [the separate time decisions](TIMING.md).
