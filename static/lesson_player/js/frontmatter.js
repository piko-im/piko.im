// Front matter + a deliberately small YAML subset.
// Shared by the browser (reading lesson files) and the build script (validating them),
// so a lesson is parsed the same way in both places.
//
// Supported, and nothing else:
//   key: value              strings, numbers, true/false
//   key: |                  literal block (keeps newlines)
//   key: |-                 literal block, no trailing newline
//   key: >                  folded block (joins lines)
//   nested:                 one or more nested maps, by indentation
//     child: value
//   list:                   lists of scalars, or lists of maps
//     - one
//     - name: two
//       value: 3
//   "quoted" / 'quoted'     quotes are stripped
//   [a, b, c]               inline list of scalars
// Whole-line # comments are ignored. A # inside a value is kept.

export function parseLessonFile(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---[ \t]*\n?/.exec(text);
  if (!match) {
    return { data: {}, body: text, hasFrontMatter: false };
  }
  return {
    data: parseYaml(match[1]),
    body: text.slice(match[0].length),
    hasFrontMatter: true,
  };
}

export function parseYaml(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  const indentOf = (line) => line.match(/^ */)[0].length;
  const isBlank = (line) => line.trim() === '' || /^\s*#/.test(line);

  function skipBlank() {
    while (i < lines.length && isBlank(lines[i])) i++;
  }

  function parseBlock(minIndent) {
    skipBlank();
    if (i >= lines.length) return null;
    const ind = indentOf(lines[i]);
    if (ind < minIndent) return null;
    if (/^\s*-(\s|$)/.test(lines[i])) return parseList(ind);
    return parseMap(ind);
  }

  function parseList(ind) {
    const out = [];
    for (;;) {
      skipBlank();
      if (i >= lines.length) break;
      const line = lines[i];
      if (indentOf(line) !== ind || !/^\s*-(\s|$)/.test(line)) break;
      const afterDash = line.slice(ind).replace(/^-\s*/, '');
      if (afterDash === '') {
        i++;
        out.push(parseBlock(ind + 1));
        continue;
      }
      const looksLikeMapKey = /^[^\s"'[{][^:]*:(\s|$)/.test(afterDash);
      if (looksLikeMapKey) {
        const itemIndent = ind + (line.slice(ind).match(/^-\s*/)[0].length);
        lines[i] = ' '.repeat(itemIndent) + afterDash;
        out.push(parseMap(itemIndent));
        continue;
      }
      i++;
      out.push(parseScalar(afterDash));
    }
    return out;
  }

  function parseMap(ind) {
    const out = {};
    for (;;) {
      skipBlank();
      if (i >= lines.length) break;
      const line = lines[i];
      if (indentOf(line) !== ind) break;
      const m = /^([^:]+?):(\s|$)(.*)$/.exec(line.slice(ind));
      if (!m) break;
      const key = m[1].trim();
      const rest = m[3].trim();
      i++;
      if (rest === '') {
        const child = parseBlock(ind + 1);
        out[key] = child === null ? '' : child;
      } else if (/^[|>][-+]?$/.test(rest)) {
        out[key] = parseBlockScalar(ind, rest);
      } else {
        out[key] = parseScalar(rest);
      }
    }
    return out;
  }

  function parseBlockScalar(parentIndent, marker) {
    const collected = [];
    let blockIndent = null;
    while (i < lines.length) {
      const line = lines[i];
      if (line.trim() === '') {
        collected.push('');
        i++;
        continue;
      }
      const ind = indentOf(line);
      if (ind <= parentIndent) break;
      if (blockIndent === null) blockIndent = ind;
      collected.push(line.slice(Math.min(blockIndent, ind)));
      i++;
    }
    while (collected.length && collected[collected.length - 1] === '') collected.pop();
    if (marker.startsWith('>')) return collected.join(' ').replace(/\s+/g, ' ');
    return marker.startsWith('|+') ? collected.join('\n') + '\n' : collected.join('\n');
  }

  const result = parseBlock(0);
  return result === null ? {} : result;
}

function parseScalar(value) {
  const v = value.trim();
  if (v === '') return '';
  if (/^"(?:[^"\\]|\\.)*"$/.test(v)) {
    try {
      return JSON.parse(v);
    } catch {
      return v.slice(1, -1);
    }
  }
  if (/^'(?:[^']|'')*'$/.test(v)) return v.slice(1, -1).replace(/''/g, "'");
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v === 'null' || v === '~') return null;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (/^\[.*\]$/.test(v)) {
    return v
      .slice(1, -1)
      .split(',')
      .map((part) => parseScalar(part))
      .filter((part) => part !== '');
  }
  return v;
}
