// A small Python highlighter for the editor overlay.
// It is a tokeniser, not a parser: it colours comments, strings, numbers,
// keywords, builtins, decorators and the names that follow def/class.

const KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue',
  'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import',
  'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while',
  'with', 'yield', 'match', 'case',
]);

const BUILTINS = new Set([
  'print', 'len', 'range', 'str', 'int', 'float', 'list', 'dict', 'set', 'tuple', 'bool', 'input',
  'sum', 'min', 'max', 'abs', 'sorted', 'reversed', 'enumerate', 'zip', 'map', 'filter', 'open',
  'type', 'isinstance', 'repr', 'format', 'round', 'any', 'all', 'next', 'iter', 'id', 'hash',
]);

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const wrap = (cls, text) => `<span class="tok-${cls}">${escapeHtml(text)}</span>`;

export function highlightPython(source) {
  let out = '';
  let i = 0;
  const n = source.length;
  let lastSignificant = '';

  while (i < n) {
    const ch = source[i];

    // comment
    if (ch === '#') {
      let j = source.indexOf('\n', i);
      if (j === -1) j = n;
      out += wrap('com', source.slice(i, j));
      i = j;
      continue;
    }

    // string, including triple-quoted and prefixed (f, r, b, u, combinations)
    const prefixMatch = /^([rRbBuUfF]{1,2})?('''|"""|'|")/.exec(source.slice(i, i + 4));
    const startsString = ch === '"' || ch === "'" || (prefixMatch && prefixMatch[1] && prefixMatch[2]);
    if (startsString) {
      const quote = prefixMatch ? prefixMatch[2] : ch;
      const start = i;
      let j = i + (prefixMatch ? prefixMatch[0].length : 1);
      const triple = quote.length === 3;
      while (j < n) {
        if (source[j] === '\\') {
          j += 2;
          continue;
        }
        if (triple) {
          if (source.startsWith(quote, j)) {
            j += 3;
            break;
          }
        } else if (source[j] === quote) {
          j += 1;
          break;
        } else if (source[j] === '\n') {
          break;
        }
        j++;
      }
      out += wrap('str', source.slice(start, Math.min(j, n)));
      i = Math.min(j, n);
      lastSignificant = 'string';
      continue;
    }

    // number
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[i + 1] || ''))) {
      let j = i;
      while (j < n && /[0-9a-fA-FxXoObB._]/.test(source[j])) j++;
      out += wrap('num', source.slice(i, j));
      i = j;
      lastSignificant = 'number';
      continue;
    }

    // decorator
    if (ch === '@' && /[A-Za-z_]/.test(source[i + 1] || '')) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_.]/.test(source[j])) j++;
      out += wrap('dec', source.slice(i, j));
      i = j;
      lastSignificant = 'decorator';
      continue;
    }

    // identifier
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(source[j])) j++;
      const word = source.slice(i, j);
      if (KEYWORDS.has(word)) out += wrap('kw', word);
      else if (lastSignificant === 'def' || lastSignificant === 'class') out += wrap('def', word);
      else if (BUILTINS.has(word)) out += wrap('bi', word);
      else out += escapeHtml(word);
      lastSignificant = word === 'def' || word === 'class' ? word : 'ident';
      i = j;
      continue;
    }

    if (!/\s/.test(ch)) lastSignificant = ch;
    out += escapeHtml(ch);
    i++;
  }

  return out;
}
