import React from 'react';
import { Icon } from '../core/Icon';
import { highlightLine } from '../content/CodeBlock';

const CSS = `
.r10-diff{border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;background:var(--syn-bg);box-shadow:var(--shadow-sm);font-family:var(--font-mono);}
.r10-diff__bar{display:flex;align-items:center;gap:10px;height:38px;padding:0 8px 0 13px;background:var(--surface-sunken);border-bottom:1px solid var(--border);}
.r10-diff__file{font-size:12px;color:var(--text-muted);display:flex;align-items:center;gap:7px;}
.r10-diff__stat{font-size:11px;display:flex;gap:8px;}
.r10-diff__add{color:var(--success)}.r10-diff__del{color:var(--danger)}
.r10-diff__sp{flex:1}
.r10-diff__modes{display:flex;border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;}
.r10-diff__mode{display:inline-flex;align-items:center;gap:5px;font-family:var(--font-mono);font-size:11px;padding:4px 9px;border:none;background:transparent;color:var(--text-subtle);cursor:pointer;}
.r10-diff__mode--on{background:var(--surface);color:var(--text);}
.r10-diff__body{overflow-x:auto;padding:8px 0;font-size:12.5px;line-height:1.65;}
.r10-diff__split{display:grid;grid-template-columns:1fr 1fr;}
.r10-diff__split > div + div{border-left:1px solid var(--border);}
.r10-diff__row{display:flex;min-height:1.65em;white-space:pre;color:var(--syn-text);}
.r10-diff__n{flex:none;width:34px;text-align:right;padding-right:8px;color:var(--syn-gutter);user-select:none;}
.r10-diff__sig{flex:none;width:16px;text-align:center;user-select:none;color:var(--text-faint);}
.r10-diff__row--add{background:color-mix(in srgb,var(--green-500) 13%,transparent);}
.r10-diff__row--add .r10-diff__sig{color:var(--success);}
.r10-diff__row--del{background:color-mix(in srgb,var(--red-500) 12%,transparent);}
.r10-diff__row--del .r10-diff__sig{color:var(--danger);}
.r10-diff__row--empty{background:repeating-linear-gradient(135deg,transparent 0 5px,var(--border-subtle) 5px 6px);}
.r10-diff .tk-com{color:var(--syn-comment);font-style:italic;}.r10-diff .tk-kw{color:var(--syn-keyword);}.r10-diff .tk-str{color:var(--syn-string);}
.r10-diff .tk-num{color:var(--syn-number);}.r10-diff .tk-fn{color:var(--syn-function);}.r10-diff .tk-cls{color:var(--syn-class);}.r10-diff .tk-punct{color:var(--syn-punct);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-diff-css')) {
  const s = document.createElement('style'); s.id = 'r10-diff-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Line diff via LCS → [{type:'eq'|'add'|'del', a?, b?, text}] with 1-based line numbers. */
export function diffLines(before, after) {
  const A = before.replace(/\n$/, '').split('\n'), B = after.replace(/\n$/, '').split('\n');
  const n = A.length, m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { out.push({ type: 'eq', a: i + 1, b: j + 1, text: A[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ type: 'del', a: i + 1, text: A[i] }); i++; }
    else { out.push({ type: 'add', b: j + 1, text: B[j] }); j++; }
  }
  while (i < n) { out.push({ type: 'del', a: i + 1, text: A[i] }); i++; }
  while (j < m) { out.push({ type: 'add', b: j + 1, text: B[j] }); j++; }
  return out;
}

const SIG = { eq: ' ', add: '+', del: '−' };

/** Before/after code diff with unified and side-by-side modes. */
export function DiffView({ before = '', after = '', filename, lang = 'text', mode: modeProp = 'unified', className = '', ...rest }) {
  const [mode, setMode] = React.useState(modeProp);
  const rows = React.useMemo(() => diffLines(before, after), [before, after]);
  const adds = rows.filter((r) => r.type === 'add').length, dels = rows.filter((r) => r.type === 'del').length;
  const Row = ({ r, n, side }) => (
    <div className={'r10-diff__row' + (r ? (r.type !== 'eq' ? ' r10-diff__row--' + r.type : '') : ' r10-diff__row--empty')}>
      <span className="r10-diff__n">{n || ''}</span>
      <span className="r10-diff__sig">{r ? SIG[r.type] : ''}</span>
      <span dangerouslySetInnerHTML={{ __html: r ? highlightLine(r.text, lang) : '' }} />
    </div>
  );
  let split = null;
  if (mode === 'split') {
    const L = [], R = [];
    for (let k = 0; k < rows.length;) {
      if (rows[k].type === 'eq') { L.push(rows[k]); R.push(rows[k]); k++; continue; }
      const d = [], a = [];
      while (k < rows.length && rows[k].type === 'del') d.push(rows[k++]);
      while (k < rows.length && rows[k].type === 'add') a.push(rows[k++]);
      for (let q = 0; q < Math.max(d.length, a.length); q++) { L.push(d[q] || null); R.push(a[q] || null); }
    }
    split = { L, R };
  }
  return (
    <div className={['r10-diff', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-diff__bar">
        <span className="r10-diff__file"><Icon name="git-diff" size={14} />{filename}</span>
        <span className="r10-diff__stat"><span className="r10-diff__add">+{adds}</span><span className="r10-diff__del">−{dels}</span></span>
        <span className="r10-diff__sp" />
        <div className="r10-diff__modes">
          <button type="button" className={'r10-diff__mode' + (mode === 'unified' ? ' r10-diff__mode--on' : '')} onClick={() => setMode('unified')}><Icon name="rows" size={12} />unified</button>
          <button type="button" className={'r10-diff__mode' + (mode === 'split' ? ' r10-diff__mode--on' : '')} onClick={() => setMode('split')}><Icon name="columns" size={12} />split</button>
        </div>
      </div>
      <div className="r10-diff__body">
        {mode === 'unified'
          ? rows.map((r, i) => <Row key={i} r={r} n={r.type === 'del' ? r.a : r.b} />)
          : (
            <div className="r10-diff__split">
              <div>{split.L.map((r, i) => <Row key={i} r={r} n={r && r.a} />)}</div>
              <div>{split.R.map((r, i) => <Row key={i} r={r} n={r && r.b} />)}</div>
            </div>
          )}
      </div>
    </div>
  );
}
