/** One row of a line diff. Line numbers are 1-based; `a` = before, `b` = after. */
export type DiffRow =
  | { readonly type: 'eq'; readonly a: number; readonly b: number; readonly text: string }
  | { readonly type: 'del'; readonly a: number; readonly text: string }
  | { readonly type: 'add'; readonly b: number; readonly text: string };

const toLines = (s: string): readonly string[] => s.replace(/\n$/, '').split('\n');

/** Line diff via LCS. O(n·m) time and memory — meant for snippet-sized inputs. */
export function diffLines(before: string, after: string): readonly DiffRow[] {
  const A = toLines(before);
  const B = toLines(after);
  const n = A.length;
  const m = B.length;
  // dp[i*(m+1)+j] = LCS length of A[i..] and B[j..].
  const w = m + 1;
  const dp = new Int32Array((n + 1) * w);
  const at = (i: number, j: number): number => dp[i * w + j] ?? 0;
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i * w + j] = A[i] === B[j] ? at(i + 1, j + 1) + 1 : Math.max(at(i + 1, j), at(i, j + 1));
    }
  }
  const out: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    const x = A[i] ?? '';
    const y = B[j] ?? '';
    if (x === y) {
      out.push({ type: 'eq', a: i + 1, b: j + 1, text: x });
      i++;
      j++;
    } else if (at(i + 1, j) >= at(i, j + 1)) {
      out.push({ type: 'del', a: i + 1, text: x });
      i++;
    } else {
      out.push({ type: 'add', b: j + 1, text: y });
      j++;
    }
  }
  for (; i < n; i++) out.push({ type: 'del', a: i + 1, text: A[i] ?? '' });
  for (; j < m; j++) out.push({ type: 'add', b: j + 1, text: B[j] ?? '' });
  return out;
}

/** Side-by-side pairing: equal rows on both sides, del/add runs zipped with `null` padding. */
export function splitRows(rows: readonly DiffRow[]): {
  readonly left: readonly (DiffRow | null)[];
  readonly right: readonly (DiffRow | null)[];
} {
  const left: (DiffRow | null)[] = [];
  const right: (DiffRow | null)[] = [];
  let k = 0;
  while (k < rows.length) {
    const row = rows[k];
    if (row?.type === 'eq') {
      left.push(row);
      right.push(row);
      k++;
      continue;
    }
    const dels: DiffRow[] = [];
    const adds: DiffRow[] = [];
    for (let r = rows[k]; r?.type === 'del'; r = rows[++k]) dels.push(r);
    for (let r = rows[k]; r?.type === 'add'; r = rows[++k]) adds.push(r);
    for (let q = 0; q < Math.max(dels.length, adds.length); q++) {
      left.push(dels[q] ?? null);
      right.push(adds[q] ?? null);
    }
  }
  return { left, right };
}

/** Line number shown in a gutter for `side`. */
export function lineNo(row: DiffRow, side: 'a' | 'b'): number | undefined {
  if (side === 'a') return row.type === 'add' ? undefined : row.a;
  return row.type === 'del' ? undefined : row.b;
}
