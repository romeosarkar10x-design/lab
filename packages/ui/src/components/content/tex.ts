import { err, ok, type Result } from 'neverthrow';

/** AST for the tiny TeX subset `<Formula>` understands. */
export type TexNode =
  | { readonly kind: 'var'; readonly text: string }
  | { readonly kind: 'op'; readonly text: string }
  | { readonly kind: 'sym'; readonly text: string }
  | { readonly kind: 'fn'; readonly name: string }
  | { readonly kind: 'big'; readonly text: string }
  | { readonly kind: 'text'; readonly body: readonly TexNode[] }
  | { readonly kind: 'group'; readonly body: readonly TexNode[] }
  | { readonly kind: 'sqrt'; readonly body: readonly TexNode[] }
  | { readonly kind: 'sup'; readonly body: readonly TexNode[] }
  | { readonly kind: 'sub'; readonly body: readonly TexNode[] }
  | { readonly kind: 'frac'; readonly num: readonly TexNode[]; readonly den: readonly TexNode[] };

export type TexError =
  | { readonly kind: 'unclosed-group'; readonly at: number }
  | { readonly kind: 'unexpected-close'; readonly at: number }
  | { readonly kind: 'missing-argument'; readonly command: string; readonly at: number }
  | { readonly kind: 'trailing-backslash'; readonly at: number };

const SYMBOLS: Readonly<Record<string, string>> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  theta: 'θ',
  lambda: 'λ',
  mu: 'μ',
  pi: 'π',
  sigma: 'σ',
  phi: 'φ',
  omega: 'ω',
  Theta: 'Θ',
  Omega: 'Ω',
  Delta: 'Δ',
  Sigma: 'Σ',
  infty: '∞',
  cdot: '·',
  times: '×',
  le: '≤',
  leq: '≤',
  ge: '≥',
  geq: '≥',
  ne: '≠',
  approx: '≈',
  to: '→',
  rightarrow: '→',
  in: '∈',
  sum: '∑',
  prod: '∏',
  lfloor: '⌊',
  rfloor: '⌋',
  lceil: '⌈',
  rceil: '⌉',
  ldots: '…',
  quad: ' ',
  ',': ' ',
};
const OPERATORS: ReadonlySet<string> = new Set([
  '=',
  '+',
  '-',
  '<',
  '>',
  '≤',
  '≥',
  '≈',
  '≠',
  '→',
  '×',
  '·',
  '∈',
]);
const FUNCTIONS: ReadonlySet<string> = new Set([
  'log',
  'ln',
  'max',
  'min',
  'sin',
  'cos',
  'exp',
  'lg',
]);
const LETTER = /^[A-Za-z]$/;

interface Cursor {
  readonly src: string;
  pos: number;
}

const peek = (c: Cursor): string => c.src.charAt(c.pos);
const atEnd = (c: Cursor): boolean => c.pos >= c.src.length;

/** `{…}` group or a single atom — the argument of `^ _ \frac \sqrt \text`. */
function parseArgument(c: Cursor, command: string): Result<readonly TexNode[], TexError> {
  if (atEnd(c)) return err({ kind: 'missing-argument', command, at: c.pos });
  if (peek(c) === '{') {
    c.pos += 1;
    return parseSequence(c, true);
  }
  return parseAtom(c).map((node) => (node === null ? [] : [node]));
}

function parseCommand(c: Cursor): Result<TexNode | null, TexError> {
  const start = c.pos;
  c.pos += 1; // the backslash
  if (atEnd(c)) return err({ kind: 'trailing-backslash', at: start });
  let name = '';
  if (LETTER.test(peek(c))) {
    while (!atEnd(c) && LETTER.test(peek(c))) {
      name += peek(c);
      c.pos += 1;
    }
  } else {
    name = peek(c);
    c.pos += 1;
  }
  switch (name) {
    case 'frac':
      return parseArgument(c, name).andThen((num) =>
        parseArgument(c, name).map((den): TexNode => ({ kind: 'frac', num, den })),
      );
    case 'sqrt':
      return parseArgument(c, name).map((body): TexNode => ({ kind: 'sqrt', body }));
    case 'text':
    case 'mathrm':
      return parseArgument(c, name).map((body): TexNode => ({ kind: 'text', body }));
    case 'sum':
    case 'prod':
      return ok({ kind: 'big', text: SYMBOLS[name] ?? name });
    default: {
      if (FUNCTIONS.has(name)) return ok({ kind: 'fn', name });
      const text = SYMBOLS[name] ?? name;
      return ok(OPERATORS.has(text) ? { kind: 'op', text } : { kind: 'sym', text });
    }
  }
}

function parseAtom(c: Cursor): Result<TexNode | null, TexError> {
  const ch = peek(c);
  if (ch === '\\') return parseCommand(c);
  if (ch === '}') return err({ kind: 'unexpected-close', at: c.pos });
  c.pos += 1;
  if (ch === ' ') return ok(null);
  if (LETTER.test(ch)) return ok({ kind: 'var', text: ch });
  if (OPERATORS.has(ch)) return ok({ kind: 'op', text: ch === '-' ? '−' : ch });
  return ok({ kind: 'sym', text: ch });
}

/** Parse until end of input, or until the matching `}` when `closed`. */
function parseSequence(c: Cursor, closed: boolean): Result<readonly TexNode[], TexError> {
  const openedAt = c.pos - 1;
  const out: TexNode[] = [];
  while (!atEnd(c)) {
    const ch = peek(c);
    if (ch === '}') {
      if (!closed) return err({ kind: 'unexpected-close', at: c.pos });
      c.pos += 1;
      return ok(out);
    }
    let next: Result<TexNode | null, TexError>;
    if (ch === '^' || ch === '_') {
      c.pos += 1;
      next = parseArgument(c, ch).map((body): TexNode => ({
        kind: ch === '^' ? 'sup' : 'sub',
        body,
      }));
    } else if (ch === '{') {
      c.pos += 1;
      next = parseSequence(c, true).map((body): TexNode => ({ kind: 'group', body }));
    } else {
      next = parseAtom(c);
    }
    if (next.isErr()) return err(next.error);
    if (next.value !== null) out.push(next.value);
  }
  return closed ? err({ kind: 'unclosed-group', at: openedAt }) : ok(out);
}

/** Parse a TeX-subset string into an AST. Never throws. */
export function parseTex(src: string): Result<readonly TexNode[], TexError> {
  return parseSequence({ src, pos: 0 }, false);
}

/** Human-readable message for a parse error. */
export function describeTexError(e: TexError): string {
  switch (e.kind) {
    case 'unclosed-group':
      return `unclosed "{" at ${String(e.at)}`;
    case 'unexpected-close':
      return `unexpected "}" at ${String(e.at)}`;
    case 'missing-argument':
      return `"${e.command}" needs an argument at ${String(e.at)}`;
    case 'trailing-backslash':
      return `dangling "\\" at ${String(e.at)}`;
  }
}
