import type { ReactNode } from 'react';

const KEYWORDS = new Set([
  'const',
  'let',
  'export',
  'function',
  'return',
  'if',
  'new',
  'await',
  'async',
  'import',
  'from',
  'type',
  'while',
  'break',
  'throw',
  'for',
  'of',
  'def',
  'in',
]);

const TOKEN_RE =
  /(\/\/.*$|#.*$)|('[^']*'?|"[^"]*"?|`[^`]*`?)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$]*)|(\s+)|([^\sA-Za-z_$\d'"`]+)/g;

/**
 * Deliberately minimal, mostly-monochrome highlighter for the mock editors.
 * Keeps the palette calm: keywords and calls in paper, everything else muted.
 */
export function highlightLine(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let m: RegExpExecArray | null;
  let i = 0;
  TOKEN_RE.lastIndex = 0;

  // eslint-disable-next-line no-cond-assign
  while ((m = TOKEN_RE.exec(line)) !== null) {
    const [tok, comment, str, num, word] = m;
    let cls = 'text-paper-muted';
    if (comment) {
      cls = 'text-paper-faint italic';
    } else if (str) {
      cls = 'text-syn-str';
    } else if (num) {
      cls = 'text-syn-num';
    } else if (word) {
      const next = line.slice(m.index + tok.length).trimStart()[0];
      if (KEYWORDS.has(word)) {
        cls = 'text-paper font-medium';
      } else if (next === '(') {
        cls = 'text-paper';
      }
    }
    out.push(
      <span key={i} className={cls}>
        {tok}
      </span>
    );
    i += 1;
  }
  return out;
}
