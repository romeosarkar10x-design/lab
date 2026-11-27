import React from 'react';

const CSS = `
.r10-fx{font-family:"STIX Two Math","Cambria Math","Latin Modern Math",Georgia,serif;font-size:1.08em;white-space:nowrap;color:var(--text);}
.r10-fx--block{display:flex;justify-content:center;align-items:center;gap:16px;margin:1.3em 0;padding:16px 18px;font-size:1.32em;
  border:1px solid var(--border-subtle);border-radius:var(--radius-md);background:var(--surface);overflow-x:auto;position:relative;}
.r10-fx__no{position:absolute;right:14px;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-fx i{font-style:italic;}
.r10-fx__fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .12em;font-size:.92em;}
.r10-fx__fr > span:first-child{padding:0 .2em .08em;}
.r10-fx__fr > span:last-child{border-top:1px solid currentColor;padding:.08em .2em 0;}
.r10-fx sup,.r10-fx sub{font-size:.68em;line-height:0;}
.r10-fx__sq{display:inline-flex;align-items:flex-start;}
.r10-fx__sq > span{border-top:1px solid currentColor;padding:0 .1em;margin-top:.12em;}
.r10-fx__op{margin:0 .22em;}
.r10-fx__big{font-size:1.35em;vertical-align:-.1em;margin-right:.1em;}
.r10-fx__fn{font-style:normal;margin-right:.12em;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-fx-css')) {
  const s = document.createElement('style'); s.id = 'r10-fx-css'; s.textContent = CSS; document.head.appendChild(s);
}

const SYM = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
  Theta: 'Θ', Omega: 'Ω', Delta: 'Δ', Sigma: 'Σ', infty: '∞', cdot: '·', times: '×', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', approx: '≈',
  to: '→', rightarrow: '→', in: '∈', sum: '∑', prod: '∏', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', ldots: '…', quad: '\u2003', ',': '\u2009',
};
const OPS = new Set(['=', '+', '-', '<', '>', '≤', '≥', '≈', '≠', '→', '×', '·', '∈']);
const FNS = new Set(['log', 'ln', 'max', 'min', 'sin', 'cos', 'exp', 'lg']);

/** Tiny TeX-subset renderer: \frac \sqrt ^ _ greek, operators, \log-style functions, {groups}. */
function parse(src) {
  let i = 0, key = 0;
  const group = () => {
    if (src[i] === '{') { i++; const out = seq('}'); i++; return out; }
    return atom();
  };
  const atom = () => {
    const ch = src[i];
    if (ch === '\\') {
      i++;
      let name = '';
      if (/[A-Za-z]/.test(src[i])) while (i < src.length && /[A-Za-z]/.test(src[i])) name += src[i++];
      else name = src[i++];
      if (name === 'frac') { const a = group(), b = group(); return <span className="r10-fx__fr" key={key++}><span>{a}</span><span>{b}</span></span>; }
      if (name === 'sqrt') { const a = group(); return <span className="r10-fx__sq" key={key++}>√<span>{a}</span></span>; }
      if (name === 'text' || name === 'mathrm') { const a = group(); return <span key={key++} style={{ fontStyle: 'normal' }}>{a}</span>; }
      if (FNS.has(name)) return <span className="r10-fx__fn" key={key++}>{name}</span>;
      const s = SYM[name] || name;
      if (name === 'sum' || name === 'prod') return <span className="r10-fx__big" key={key++}>{s}</span>;
      return OPS.has(s) ? <span className="r10-fx__op" key={key++}>{s}</span> : <span key={key++}>{s}</span>;
    }
    i++;
    if (ch === ' ') return null;
    if (/[A-Za-z]/.test(ch)) return <i key={key++}>{ch}</i>;
    if (OPS.has(ch)) return <span className="r10-fx__op" key={key++}>{ch === '-' ? '−' : ch}</span>;
    return <span key={key++}>{ch}</span>;
  };
  const seq = (end) => {
    const out = [];
    while (i < src.length && src[i] !== end) {
      if (src[i] === '^' || src[i] === '_') {
        const t = src[i++]; const g = group();
        out.push(t === '^' ? <sup key={key++}>{g}</sup> : <sub key={key++}>{g}</sub>);
      } else if (src[i] === '{') { i++; out.push(<span key={key++}>{seq('}')}</span>); i++; }
      else { const a = atom(); if (a) out.push(a); }
    }
    return out;
  };
  return seq(undefined);
}

/** Math formula from a small TeX subset. Inline by default; `block` centers it with an optional equation number. */
export function Formula({ tex = '', block = false, number, className = '', ...rest }) {
  const nodes = React.useMemo(() => parse(tex), [tex]);
  const Tag = block ? 'div' : 'span';
  return (
    <Tag className={['r10-fx', block && 'r10-fx--block', className].filter(Boolean).join(' ')} role="math" aria-label={tex} {...rest}>
      <span>{nodes}</span>
      {block && number != null && <span className="r10-fx__no">({number})</span>}
    </Tag>
  );
}
