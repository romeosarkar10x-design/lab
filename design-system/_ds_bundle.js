/* @ds-bundle: {"format":4,"namespace":"Romeosarkar10xLabDesignSystem_d68f04","components":[{"name":"AnchorChip","sourcePath":"components/content/AnchorChip.jsx"},{"name":"Blockquote","sourcePath":"components/content/Blockquote.jsx"},{"name":"Callout","sourcePath":"components/content/Callout.jsx"},{"name":"CodeBlock","sourcePath":"components/content/CodeBlock.jsx"},{"name":"ContentTable","sourcePath":"components/content/ContentTable.jsx"},{"name":"Details","sourcePath":"components/content/Details.jsx"},{"name":"Figure","sourcePath":"components/content/Figure.jsx"},{"name":"Footnote","sourcePath":"components/content/Footnote.jsx"},{"name":"FootnoteList","sourcePath":"components/content/Footnote.jsx"},{"name":"Formula","sourcePath":"components/content/Formula.jsx"},{"name":"TaskList","sourcePath":"components/content/TaskList.jsx"},{"name":"Term","sourcePath":"components/content/Term.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"ICONS","sourcePath":"components/core/Icon.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Kbd","sourcePath":"components/core/Kbd.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"GH_REACTIONS","sourcePath":"components/feedback/CommentThread.jsx"},{"name":"CommentThread","sourcePath":"components/feedback/CommentThread.jsx"},{"name":"ContextMenu","sourcePath":"components/feedback/ContextMenu.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SearchBar","sourcePath":"components/forms/SearchBar.jsx"},{"name":"Slider","sourcePath":"components/forms/Slider.jsx"},{"name":"ThemeToggle","sourcePath":"components/forms/ThemeToggle.jsx"},{"name":"Chart","sourcePath":"components/interactive/Chart.jsx"},{"name":"CodeTabs","sourcePath":"components/interactive/CodeTabs.jsx"},{"name":"Diagram","sourcePath":"components/interactive/Diagram.jsx"},{"name":"DiffView","sourcePath":"components/interactive/DiffView.jsx"},{"name":"Playground","sourcePath":"components/interactive/Playground.jsx"},{"name":"Poll","sourcePath":"components/interactive/Poll.jsx"},{"name":"Quiz","sourcePath":"components/interactive/Quiz.jsx"},{"name":"TerminalReplay","sourcePath":"components/interactive/TerminalReplay.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"CommitBadge","sourcePath":"components/navigation/CommitBadge.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"},{"name":"SidebarNav","sourcePath":"components/navigation/SidebarNav.jsx"},{"name":"TableOfContents","sourcePath":"components/navigation/TableOfContents.jsx"},{"name":"TreeNav","sourcePath":"components/navigation/TreeNav.jsx"}],"sourceHashes":{"components/content/AnchorChip.jsx":"d2a5d563a95b","components/content/Blockquote.jsx":"2d92efa94265","components/content/Callout.jsx":"74d6cdc05350","components/content/CodeBlock.jsx":"93d3d1f8c033","components/content/ContentTable.jsx":"653c0e871715","components/content/Details.jsx":"4bd595ac3da4","components/content/Figure.jsx":"912ca1b4114d","components/content/Footnote.jsx":"1a6717b35033","components/content/Formula.jsx":"17ae1382d5eb","components/content/TaskList.jsx":"32ed284c6175","components/content/Term.jsx":"28c4fba1d660","components/core/Avatar.jsx":"b35288ee77b7","components/core/Badge.jsx":"fa4ec05f5a8b","components/core/Button.jsx":"95a140158d35","components/core/Icon.jsx":"ed15a49178d2","components/core/IconButton.jsx":"d9d4c6ddb05e","components/core/Kbd.jsx":"ee69403f282e","components/core/Logo.jsx":"e7e2837ca49b","components/core/Tag.jsx":"b7de87832e49","components/feedback/CommentThread.jsx":"41906b979a8b","components/feedback/ContextMenu.jsx":"3e809ce57187","components/feedback/Toast.jsx":"df52392193f2","components/feedback/Tooltip.jsx":"af9c844a18b3","components/forms/Checkbox.jsx":"bf3d271d955d","components/forms/Input.jsx":"d8506a786f5d","components/forms/SearchBar.jsx":"82c7b18be178","components/forms/Slider.jsx":"dc901f404120","components/forms/ThemeToggle.jsx":"9f0823f7a7ba","components/interactive/Chart.jsx":"8f2a99dc8967","components/interactive/CodeTabs.jsx":"f6566880b65c","components/interactive/Diagram.jsx":"b71b238681b0","components/interactive/DiffView.jsx":"bdf366553db2","components/interactive/Playground.jsx":"70f51679bbd8","components/interactive/Poll.jsx":"41ba1eeee0ae","components/interactive/Quiz.jsx":"ae7289220cb8","components/interactive/TerminalReplay.jsx":"491fce1ae3cf","components/navigation/Breadcrumb.jsx":"93e44aee3059","components/navigation/CommitBadge.jsx":"ff4f6f484dba","components/navigation/Pagination.jsx":"f86cbc105fcf","components/navigation/SidebarNav.jsx":"e6182c52c56f","components/navigation/TableOfContents.jsx":"5499a49f7c0f","components/navigation/TreeNav.jsx":"448c675b410f","ui_kits/lab-blog/anchors.jsx":"bd3bc1013102","ui_kits/lab-blog/app.jsx":"07c1932d18b0","ui_kits/lab-blog/chrome.jsx":"7036d1fc6a9c","ui_kits/lab-blog/data.jsx":"82a8acecfd6f","ui_kits/lab-blog/post.jsx":"ffc96445101a"},"inlinedExternals":[],"unexposedExports":[{"name":"diffLines","sourcePath":"components/interactive/DiffView.jsx"},{"name":"fmtLines","sourcePath":"components/content/CodeBlock.jsx"},{"name":"highlightLine","sourcePath":"components/content/CodeBlock.jsx"},{"name":"stripTypes","sourcePath":"components/interactive/Playground.jsx"}]} */

(() => {

const __ds_ns = (window.Romeosarkar10xLabDesignSystem_d68f04 = window.Romeosarkar10xLabDesignSystem_d68f04 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Blockquote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-quote{position:relative;margin:0;padding:6px 0 6px 24px;border-left:3px solid var(--accent);}
.r10-quote__body{font-family:var(--font-display);font-weight:500;font-size:21px;line-height:1.45;
  letter-spacing:-.01em;color:var(--text);text-wrap:pretty;}
.r10-quote__body::before{content:"\\201C";position:absolute;left:14px;top:-6px;font-size:34px;
  line-height:1;color:var(--accent);font-family:var(--font-display);opacity:.5;}
.r10-quote__cite{display:flex;align-items:center;gap:8px;margin-top:12px;
  font-family:var(--font-mono);font-size:12px;color:var(--text-subtle);}
.r10-quote__cite::before{content:"";width:18px;height:1px;background:var(--border-strong);}
.r10-quote--plain{border-left-color:var(--border-strong);}
.r10-quote--plain .r10-quote__body::before{color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-quote-css')) {
  const s = document.createElement('style');
  s.id = 'r10-quote-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Pull-quote / blockquote with a Signal rule and optional citation. */
function Blockquote({
  children,
  cite,
  variant = 'accent',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("blockquote", _extends({
    className: ['r10-quote', variant === 'plain' && 'r10-quote--plain', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-quote__body"
  }, children), cite && /*#__PURE__*/React.createElement("footer", {
    className: "r10-quote__cite"
  }, cite));
}
Object.assign(__ds_scope, { Blockquote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Blockquote.jsx", error: String((e && e.message) || e) }); }

// components/content/ContentTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-table-wrap{overflow-x:auto;border:1px solid var(--border);border-radius:var(--radius-md);
  box-shadow:var(--shadow-sm);background:var(--surface);}
.r10-table{width:100%;border-collapse:collapse;font-family:var(--font-sans);font-size:14px;}
.r10-table thead th{font-family:var(--font-mono);font-size:10.5px;text-transform:uppercase;
  letter-spacing:.1em;font-weight:600;color:var(--text-subtle);text-align:left;
  padding:11px 16px;background:var(--surface-sunken);border-bottom:1px solid var(--border-strong);
  white-space:nowrap;}
.r10-table tbody td{padding:11px 16px;border-bottom:1px solid var(--border-subtle);
  color:var(--text);vertical-align:top;line-height:1.5;}
.r10-table tbody tr:last-child td{border-bottom:none;}
.r10-table tbody tr{transition:background var(--dur-1) var(--ease);}
.r10-table tbody tr:hover{background:var(--accent-wash);}
.r10-table--zebra tbody tr:nth-child(even){background:var(--surface-sunken);}
.r10-table--zebra tbody tr:nth-child(even):hover{background:var(--accent-wash);}
.r10-table td.r10-num,.r10-table th.r10-num{text-align:right;font-family:var(--font-mono);
  font-variant-numeric:tabular-nums;}
.r10-table code{font-family:var(--font-mono);font-size:.86em;color:var(--accent-fg);
  background:var(--surface-sunken);padding:.1em .35em;border-radius:var(--radius-xs);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-table-css')) {
  const s = document.createElement('style');
  s.id = 'r10-table-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Data table. Pass `columns` + `rows`, or arbitrary `children` (thead/tbody).
 * A column with `numeric:true` right-aligns + tabular-nums that column.
 */
function ContentTable({
  columns,
  rows,
  zebra = false,
  children,
  className = '',
  ...rest
}) {
  const cls = ['r10-table', zebra && 'r10-table--zebra', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: "r10-table-wrap"
  }, /*#__PURE__*/React.createElement("table", _extends({
    className: cls
  }, rest), columns && /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((c, i) => {
    const label = typeof c === 'string' ? c : c.label;
    const num = typeof c === 'object' && c.numeric;
    return /*#__PURE__*/React.createElement("th", {
      key: i,
      className: num ? 'r10-num' : undefined
    }, label);
  }))), rows && /*#__PURE__*/React.createElement("tbody", null, rows.map((r, ri) => /*#__PURE__*/React.createElement("tr", {
    key: ri
  }, r.map((cell, ci) => {
    const num = columns && typeof columns[ci] === 'object' && columns[ci].numeric;
    return /*#__PURE__*/React.createElement("td", {
      key: ci,
      className: num ? 'r10-num' : undefined
    }, cell);
  })))), children));
}
Object.assign(__ds_scope, { ContentTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ContentTable.jsx", error: String((e && e.message) || e) }); }

// components/content/Figure.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-figure{margin:0;display:flex;flex-direction:column;gap:10px;}
.r10-figure__frame{position:relative;border:1px solid var(--border-strong);border-radius:var(--radius-md);
  background:var(--surface);background-image:var(--grid-dot);background-size:var(--grid-size) var(--grid-size);
  padding:22px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
.r10-figure__frame img{max-width:100%;height:auto;display:block;border-radius:var(--radius-sm);}
.r10-figure__corner{position:absolute;width:9px;height:9px;border-color:var(--border-strong);}
.r10-figure__corner--tl{top:7px;left:7px;border-top:1.5px solid;border-left:1.5px solid;}
.r10-figure__corner--tr{top:7px;right:7px;border-top:1.5px solid;border-right:1.5px solid;}
.r10-figure__corner--bl{bottom:7px;left:7px;border-bottom:1.5px solid;border-left:1.5px solid;}
.r10-figure__corner--br{bottom:7px;right:7px;border-bottom:1.5px solid;border-right:1.5px solid;}
.r10-figure__cap{display:flex;gap:8px;align-items:baseline;font-family:var(--font-sans);
  font-size:13px;line-height:1.5;color:var(--text-muted);}
.r10-figure__lbl{flex:none;font-family:var(--font-mono);font-size:10px;font-weight:600;
  text-transform:uppercase;letter-spacing:.12em;color:var(--accent-fg);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-figure-css')) {
  const s = document.createElement('style');
  s.id = 'r10-figure-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const pad = n => String(n).padStart(2, '0');

/** Framed figure with grid-paper backing, corner ticks, and a "FIG. NN" caption. */
function Figure({
  index = 1,
  caption,
  src,
  alt = '',
  children,
  corners = true,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    className: ['r10-figure', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-figure__frame"
  }, corners && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "r10-figure__corner r10-figure__corner--tl"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-figure__corner r10-figure__corner--tr"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-figure__corner r10-figure__corner--bl"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-figure__corner r10-figure__corner--br"
  })), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt
  }) : children), caption && /*#__PURE__*/React.createElement("figcaption", {
    className: "r10-figure__cap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-figure__lbl"
  }, "Fig.\xA0", pad(index)), /*#__PURE__*/React.createElement("span", null, caption)));
}
Object.assign(__ds_scope, { Figure });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Figure.jsx", error: String((e && e.message) || e) }); }

// components/content/Formula.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'r10-fx-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const SYM = {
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
  quad: '\u2003',
  ',': '\u2009'
};
const OPS = new Set(['=', '+', '-', '<', '>', '≤', '≥', '≈', '≠', '→', '×', '·', '∈']);
const FNS = new Set(['log', 'ln', 'max', 'min', 'sin', 'cos', 'exp', 'lg']);

/** Tiny TeX-subset renderer: \frac \sqrt ^ _ greek, operators, \log-style functions, {groups}. */
function parse(src) {
  let i = 0,
    key = 0;
  const group = () => {
    if (src[i] === '{') {
      i++;
      const out = seq('}');
      i++;
      return out;
    }
    return atom();
  };
  const atom = () => {
    const ch = src[i];
    if (ch === '\\') {
      i++;
      let name = '';
      if (/[A-Za-z]/.test(src[i])) while (i < src.length && /[A-Za-z]/.test(src[i])) name += src[i++];else name = src[i++];
      if (name === 'frac') {
        const a = group(),
          b = group();
        return /*#__PURE__*/React.createElement("span", {
          className: "r10-fx__fr",
          key: key++
        }, /*#__PURE__*/React.createElement("span", null, a), /*#__PURE__*/React.createElement("span", null, b));
      }
      if (name === 'sqrt') {
        const a = group();
        return /*#__PURE__*/React.createElement("span", {
          className: "r10-fx__sq",
          key: key++
        }, "\u221A", /*#__PURE__*/React.createElement("span", null, a));
      }
      if (name === 'text' || name === 'mathrm') {
        const a = group();
        return /*#__PURE__*/React.createElement("span", {
          key: key++,
          style: {
            fontStyle: 'normal'
          }
        }, a);
      }
      if (FNS.has(name)) return /*#__PURE__*/React.createElement("span", {
        className: "r10-fx__fn",
        key: key++
      }, name);
      const s = SYM[name] || name;
      if (name === 'sum' || name === 'prod') return /*#__PURE__*/React.createElement("span", {
        className: "r10-fx__big",
        key: key++
      }, s);
      return OPS.has(s) ? /*#__PURE__*/React.createElement("span", {
        className: "r10-fx__op",
        key: key++
      }, s) : /*#__PURE__*/React.createElement("span", {
        key: key++
      }, s);
    }
    i++;
    if (ch === ' ') return null;
    if (/[A-Za-z]/.test(ch)) return /*#__PURE__*/React.createElement("i", {
      key: key++
    }, ch);
    if (OPS.has(ch)) return /*#__PURE__*/React.createElement("span", {
      className: "r10-fx__op",
      key: key++
    }, ch === '-' ? '−' : ch);
    return /*#__PURE__*/React.createElement("span", {
      key: key++
    }, ch);
  };
  const seq = end => {
    const out = [];
    while (i < src.length && src[i] !== end) {
      if (src[i] === '^' || src[i] === '_') {
        const t = src[i++];
        const g = group();
        out.push(t === '^' ? /*#__PURE__*/React.createElement("sup", {
          key: key++
        }, g) : /*#__PURE__*/React.createElement("sub", {
          key: key++
        }, g));
      } else if (src[i] === '{') {
        i++;
        out.push(/*#__PURE__*/React.createElement("span", {
          key: key++
        }, seq('}')));
        i++;
      } else {
        const a = atom();
        if (a) out.push(a);
      }
    }
    return out;
  };
  return seq(undefined);
}

/** Math formula from a small TeX subset. Inline by default; `block` centers it with an optional equation number. */
function Formula({
  tex = '',
  block = false,
  number,
  className = '',
  ...rest
}) {
  const nodes = React.useMemo(() => parse(tex), [tex]);
  const Tag = block ? 'div' : 'span';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: ['r10-fx', block && 'r10-fx--block', className].filter(Boolean).join(' '),
    role: "math",
    "aria-label": tex
  }, rest), /*#__PURE__*/React.createElement("span", null, nodes), block && number != null && /*#__PURE__*/React.createElement("span", {
    className: "r10-fx__no"
  }, "(", number, ")"));
}
Object.assign(__ds_scope, { Formula });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Formula.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-avatar{display:inline-flex;align-items:center;justify-content:center;flex:none;
  border-radius:var(--radius-full);overflow:hidden;background:var(--surface-sunken);
  color:var(--text-muted);font-family:var(--font-mono);font-weight:600;line-height:1;
  border:1px solid var(--border);box-sizing:border-box;}
.r10-avatar img{width:100%;height:100%;object-fit:cover;display:block;}
.r10-avatar--ring{box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--accent);}
.r10-avatar--square{border-radius:var(--radius);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-avatar-css')) {
  const s = document.createElement('style');
  s.id = 'r10-avatar-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || '?';
}

/** Circular (or square) avatar. Falls back to initials when `src` is absent. */
function Avatar({
  src,
  name = '',
  size = 32,
  ring = false,
  square = false,
  className = '',
  style,
  ...rest
}) {
  const cls = ['r10-avatar', ring && 'r10-avatar--ring', square && 'r10-avatar--square', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls,
    style: {
      width: size,
      height: size,
      fontSize: Math.round(size * 0.4),
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name
  }) : initials(name));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-badge{display:inline-flex;align-items:center;gap:5px;font-family:var(--font-mono);
  font-size:10.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;line-height:1;
  padding:4px 8px;border-radius:var(--radius-sm);border:1px solid transparent;white-space:nowrap;}
.r10-badge .r10-badge__dot{width:6px;height:6px;border-radius:999px;background:currentColor;flex:none;}
.r10-badge--default{background:var(--surface-sunken);color:var(--text-muted);border-color:var(--border);}
.r10-badge--accent{background:var(--accent-wash);color:var(--accent-fg);border-color:color-mix(in srgb,var(--accent) 35%,transparent);}
.r10-badge--solid{background:var(--accent);color:var(--accent-text);}
.r10-badge--success{background:var(--success-bg);color:var(--success);}
.r10-badge--warning{background:var(--warning-bg);color:var(--warning);}
.r10-badge--danger{background:var(--danger-bg);color:var(--danger);}
.r10-badge--info{background:var(--info-bg);color:var(--info);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-badge-css')) {
  const s = document.createElement('style');
  s.id = 'r10-badge-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Compact status label. Intents: default · accent · solid · success/warning/danger/info. */
function Badge({
  children,
  variant = 'default',
  dot = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['r10-badge', `r10-badge--${variant}`, className].filter(Boolean).join(' ')
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "r10-badge__dot"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
/**
 * Icon registry — Tabler Icons (MIT, https://tabler.io/icons) geometry, inlined.
 *
 * In production this maps 1:1 to `react-icons/tb` (e.g. <TbSearch/>, <TbBrandGithub/>).
 * Here the path data is inlined so the design system has zero network dependency
 * and every glyph inherits `currentColor`. 24×24 grid · stroke-width 2 · round caps/joins.
 * Registry keys are stable, library-agnostic names; see the table in Icon.prompt.md
 * for the react-icons (Tb*) component each maps to.
 */
const ICONS = {
  search: '<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/>',
  sun: '<path d="M14.828 14.828a4 4 0 1 0 -5.656 -5.656a4 4 0 0 0 5.656 5.656z"/><path d="M6.343 17.657l-1.414 1.414"/><path d="M6.343 6.343l-1.414 -1.414"/><path d="M17.657 6.343l1.414 -1.414"/><path d="M17.657 17.657l1.414 1.414"/><path d="M4 12h-2"/><path d="M12 4v-2"/><path d="M20 12h2"/><path d="M12 20v2"/>',
  moon: '<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/>',
  maximize: '<path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/>',
  minimize: '<path d="M15 19v-2a2 2 0 0 1 2 -2h2"/><path d="M15 5v2a2 2 0 0 0 2 2h2"/><path d="M5 15h2a2 2 0 0 1 2 2v2"/><path d="M5 9h2a2 2 0 0 0 2 -2v-2"/>',
  github: '<path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"/>',
  copy: '<path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/><path d="M4.012 16.737a2 2 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>',
  check: '<path d="M5 12l5 5l10 -10"/>',
  'check-circle': '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 12l2 2l4 -4"/>',
  x: '<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>',
  'chevron-right': '<path d="M9 6l6 6l-6 6"/>',
  'chevron-down': '<path d="M6 9l6 6l6 -6"/>',
  'chevron-left': '<path d="M15 6l-6 6l6 6"/>',
  'chevrons-up-down': '<path d="M7 9l5 -5l5 5"/><path d="M7 15l5 5l5 -5"/>',
  'arrow-right': '<path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/>',
  'arrow-left': '<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>',
  'arrow-up-right': '<path d="M17 7l-10 10"/><path d="M8 7l9 0l0 9"/>',
  hash: '<path d="M5 9l14 0"/><path d="M5 15l14 0"/><path d="M11 4l-4 16"/><path d="M17 4l-4 16"/>',
  link: '<path d="M9 15l6 -6"/><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"/><path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"/>',
  terminal: '<path d="M5 7l5 5l-5 5"/><path d="M12 19l7 0"/>',
  menu: '<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/>',
  info: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 9h.01"/><path d="M11 12h1v4h1"/>',
  'alert-triangle': '<path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/>',
  'alert-circle': '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  lightbulb: '<path d="M3 12h1"/><path d="M12 3v1"/><path d="M20 12h1"/><path d="M5.6 5.6l.7 .7"/><path d="M18.4 5.6l-.7 .7"/><path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3"/><path d="M9.7 17l4.6 0"/>',
  'book-open': '<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/>',
  folder: '<path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2"/>',
  'file-text': '<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 9l1 0"/><path d="M9 13l6 0"/><path d="M9 17l6 0"/>',
  clock: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 7v5l3 3"/>',
  calendar: '<path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/><path d="M11 15h1"/><path d="M12 15v3"/>',
  tag: '<path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z"/>',
  'message-square': '<path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h11z"/>',
  'external-link': '<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/>',
  command: '<path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10"/>',
  'corner-down-left': '<path d="M18 6v6a3 3 0 0 1 -3 3h-10"/><path d="M9 11l-4 4l4 4"/>',
  rss: '<path d="M5 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M4 4a16 16 0 0 1 16 16"/><path d="M4 11a9 9 0 0 1 9 9"/>',
  zap: '<path d="M13 3v7h6l-8 11v-7h-6z"/>',
  'git-commit': '<path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M3 12l6 0"/><path d="M15 12l6 0"/>',
  'git-branch': '<path d="M7 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M7 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M7 8l0 8"/><path d="M9 18h6a2 2 0 0 0 2 -2v-5"/><path d="M14 14l3 -3l3 3"/>',
  star: '<path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/>',
  play: '<path d="M7 4v16l13 -8z"/>',
  rocket: '<path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3"/><path d="M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3"/><path d="M15 9m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
  'help': '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/>',
  /* ---- GitHub comment reactions (consistent stroke set) ---- */
  'thumb-up': '<path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"/>',
  'thumb-down': '<path d="M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3"/>',
  'mood-smile': '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 10l.01 0"/><path d="M15 10l.01 0"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/>',
  'confetti': '<path d="M4 5h2"/><path d="M5 4v2"/><path d="M11.5 4l-.5 2"/><path d="M18 5h2"/><path d="M19 4v2"/><path d="M15 9l-1 1"/><path d="M18 13l2 -.5"/><path d="M18 19h2"/><path d="M19 18v2"/><path d="M14 16.518l-6.518 -6.518l-4.39 9.58a1 1 0 0 0 1.329 1.329l9.579 -4.39z"/>',
  'mood-confused': '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 10l.01 0"/><path d="M15 10l.01 0"/><path d="M9.5 16a3.5 3.5 0 0 1 5 0"/>',
  'heart': '<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"/>',
  'eye': '<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/>',
  /* ---- reader / editor actions ---- */
  pencil: '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
  quote: '<path d="M10 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5"/><path d="M19 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5"/>',
  'message-plus': '<path d="M8 9h8"/><path d="M8 13h6"/><path d="M12.01 18.594l-4.01 2.406v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v5.5"/><path d="M16 19h6"/><path d="M19 16v6"/>',
  pause: '<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/>',
  refresh: '<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>',
  code: '<path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M14 4l-4 16"/>',
  square: '<path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/>',
  'square-check': '<path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M9 12l2 2l4 -4"/>',
  highlight: '<path d="M3 19h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M12.5 5.5l4 4"/><path d="M4.5 13.5l4 4"/><path d="M21 15v4h-8l4 -4z"/>',
  clipboard: '<path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12h6"/><path d="M9 16h6"/>',
  'chart-bar': '<path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M4 20h14"/>',
  columns: '<path d="M4 6l5.5 0"/><path d="M4 10l5.5 0"/><path d="M4 14l5.5 0"/><path d="M4 18l5.5 0"/><path d="M14.5 6l5.5 0"/><path d="M14.5 10l5.5 0"/><path d="M14.5 14l5.5 0"/><path d="M14.5 18l5.5 0"/>',
  rows: '<path d="M4 6l16 0"/><path d="M4 10l16 0"/><path d="M4 14l16 0"/><path d="M4 18l16 0"/>',
  sigma: '<path d="M18 16v2a1 1 0 0 1 -1 1h-11l6 -7l-6 -7h11a1 1 0 0 1 1 1v2"/>',
  sitemap: '<path d="M3 17a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M15 17a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M6 15v-1a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v1"/><path d="M12 9l0 3"/>',
  adjustments: '<path d="M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/>',
  plus: '<path d="M12 5l0 14"/><path d="M5 12l14 0"/>',
  minus: '<path d="M5 12l14 0"/>',
  table: '<path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M3 10h18"/><path d="M10 3v18"/>',
  pilcrow: '<path d="M13 4v16"/><path d="M17 4v16"/><path d="M19 4h-9.5a4.5 4.5 0 0 0 0 9h3.5"/>',
  'git-diff': '<path d="M6 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M18 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M11 6h5a2 2 0 0 1 2 2v8"/><path d="M14 9l-3 -3l3 -3"/><path d="M13 18h-5a2 2 0 0 1 -2 -2v-8"/><path d="M10 15l3 3l-3 3"/>',
  'mouse': '<path d="M6 3m0 4a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-4a4 4 0 0 1 -4 -4z"/><path d="M12 7l0 4"/>'
};
function Icon({
  name,
  size = 18,
  strokeWidth = 2,
  className = '',
  style,
  title,
  ...rest
}) {
  const inner = ICONS[name] || ICONS.help;
  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: ('r10-icon ' + className).trim(),
    style: {
      display: 'block',
      flex: 'none',
      ...style
    },
    role: title ? 'img' : undefined,
    'aria-label': title || undefined,
    'aria-hidden': title ? undefined : 'true',
    dangerouslySetInnerHTML: {
      __html: inner
    },
    ...rest
  });
}
Object.assign(__ds_scope, { ICONS, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/AnchorChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-anc{display:flex;flex-direction:column;gap:5px;width:100%;text-align:left;padding:8px 11px;border:1px solid var(--border);border-left:none;
  border-radius:var(--radius-sm);background:var(--surface-sunken);font-family:var(--font-sans);color:var(--text);cursor:pointer;position:relative;
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);box-shadow:inset 3px 0 0 var(--accent-line);}
.r10-anc:hover{border-color:var(--border-strong);background:var(--surface-inset);}
.r10-anc__k{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:11px;color:var(--accent-fg);}
.r10-anc__k b{font-weight:500;color:var(--text-subtle);}
.r10-anc__go{margin-left:auto;display:inline-flex;align-items:center;gap:4px;color:var(--text-faint);}
.r10-anc:hover .r10-anc__go{color:var(--accent-fg);}
.r10-anc__x{position:absolute;right:6px;top:6px;border:none;background:transparent;color:var(--text-faint);border-radius:var(--radius-xs);width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}
.r10-anc__x:hover{color:var(--text);background:var(--surface);}
.r10-anc__q{font-size:13px;line-height:1.5;color:var(--text-muted);overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;}
.r10-anc__q--code{font-family:var(--font-mono);font-size:12px;white-space:pre;display:block;overflow-x:auto;-webkit-line-clamp:unset;color:var(--syn-text);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-anc-css')) {
  const s = document.createElement('style');
  s.id = 'r10-anc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const KIND_ICON = {
  lines: 'code',
  text: 'highlight',
  block: 'pilcrow',
  heading: 'hash',
  row: 'table',
  figure: 'chart-bar'
};

/**
 * A reference to a spot in the post — code lines, a text highlight, a block, a heading,
 * a table row. Used in comments ("this comment points at…") and the composer.
 */
function AnchorChip({
  kind = 'text',
  label,
  quote,
  onClick,
  onRemove,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: onClick ? 'button' : undefined,
    tabIndex: onClick ? 0 : undefined,
    onClick: onClick,
    onKeyDown: e => {
      if (onClick && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onClick(e);
      }
    },
    className: ['r10-anc', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "r10-anc__k"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: KIND_ICON[kind] || 'link',
    size: 12
  }), label, onClick && !onRemove && /*#__PURE__*/React.createElement("span", {
    className: "r10-anc__go"
  }, "jump ", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-up-right",
    size: 11
  }))), quote && /*#__PURE__*/React.createElement("span", {
    className: 'r10-anc__q' + (kind === 'lines' ? ' r10-anc__q--code' : '')
  }, kind === 'lines' ? quote : '“' + quote + '”'), onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-anc__x",
    "aria-label": "Remove reference",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 12
  })));
}
Object.assign(__ds_scope, { AnchorChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/AnchorChip.jsx", error: String((e && e.message) || e) }); }

// components/content/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-callout{display:flex;gap:12px;padding:14px 16px;border-radius:var(--radius-md);
  border:1px solid var(--border);border-left-width:3px;background:var(--surface);
  font-family:var(--font-sans);}
.r10-callout__icon{flex:none;margin-top:1px;}
.r10-callout__body{min-width:0;}
.r10-callout__title{font-family:var(--font-mono);font-size:11px;font-weight:600;
  text-transform:uppercase;letter-spacing:.1em;margin:0 0 4px;}
.r10-callout__content{font-size:14.5px;line-height:1.6;color:var(--text);}
.r10-callout__content :first-child{margin-top:0;}
.r10-callout__content :last-child{margin-bottom:0;}
.r10-callout--note{border-left-color:var(--accent);background:var(--accent-wash);}
.r10-callout--note .r10-callout__icon,.r10-callout--note .r10-callout__title{color:var(--accent-fg);}
.r10-callout--tip{border-left-color:var(--success);background:var(--success-bg);}
.r10-callout--tip .r10-callout__icon,.r10-callout--tip .r10-callout__title{color:var(--success);}
.r10-callout--info{border-left-color:var(--info);background:var(--info-bg);}
.r10-callout--info .r10-callout__icon,.r10-callout--info .r10-callout__title{color:var(--info);}
.r10-callout--warning{border-left-color:var(--warning);background:var(--warning-bg);}
.r10-callout--warning .r10-callout__icon,.r10-callout--warning .r10-callout__title{color:var(--warning);}
.r10-callout--danger{border-left-color:var(--danger);background:var(--danger-bg);}
.r10-callout--danger .r10-callout__icon,.r10-callout--danger .r10-callout__title{color:var(--danger);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-callout-css')) {
  const s = document.createElement('style');
  s.id = 'r10-callout-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const MAP = {
  note: {
    icon: 'info',
    title: 'Note'
  },
  tip: {
    icon: 'lightbulb',
    title: 'Tip'
  },
  info: {
    icon: 'info',
    title: 'Info'
  },
  warning: {
    icon: 'alert-triangle',
    title: 'Warning'
  },
  danger: {
    icon: 'alert-circle',
    title: 'Caution'
  }
};

/** Admonition / callout box — note · tip · info · warning · danger. */
function Callout({
  variant = 'note',
  title,
  icon,
  children,
  className = '',
  ...rest
}) {
  const cfg = MAP[variant] || MAP.note;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-callout', `r10-callout--${variant}`, className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "r10-callout__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon || cfg.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    className: "r10-callout__body"
  }, title !== null && /*#__PURE__*/React.createElement("p", {
    className: "r10-callout__title"
  }, title || cfg.title), /*#__PURE__*/React.createElement("div", {
    className: "r10-callout__content"
  }, children)));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Callout.jsx", error: String((e && e.message) || e) }); }

// components/content/CodeBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-cb{border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;
  background:var(--syn-bg);box-shadow:var(--shadow-sm);font-family:var(--font-mono);}
.r10-cb__bar{display:flex;align-items:center;gap:10px;height:36px;padding:0 8px 0 13px;
  background:var(--surface-sunken);border-bottom:1px solid var(--border);}
.r10-cb__dots{display:flex;gap:5px;}
.r10-cb__dot{width:9px;height:9px;border-radius:999px;background:var(--border-strong);}
.r10-cb__file{font-size:12px;color:var(--text-muted);font-weight:500;}
.r10-cb__spacer{flex:1;}
.r10-cb__lang{font-size:9.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--accent-fg);
  background:var(--accent-wash);padding:3px 7px;border-radius:var(--radius-xs);font-weight:600;}
.r10-cb__copy{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;
  border:none;background:transparent;color:var(--text-faint);border-radius:var(--radius-sm);cursor:pointer;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-cb__copy:hover{background:var(--surface-inset);color:var(--text);}
.r10-cb__copy--ok{color:var(--success);}
.r10-cb__scroll{overflow-x:auto;padding:13px 0;}
.r10-cb__line{display:flex;min-height:1.6em;padding:0 16px;}
.r10-cb__line[data-hl="true"]{background:var(--syn-line-hl);box-shadow:inset 2px 0 0 var(--accent);}
.r10-cb__ln{flex:none;width:30px;margin-right:14px;text-align:right;color:var(--syn-gutter);
  font-size:12.5px;line-height:1.6;-webkit-user-select:none;user-select:none;}
.r10-cb__code{font-size:13px;line-height:1.6;color:var(--syn-text);white-space:pre;}
.r10-cb__ln--btn{background:none;border:none;padding:0;cursor:pointer;font-family:inherit;}
.r10-cb__ln--btn:hover{color:var(--accent-fg);text-decoration:underline;text-underline-offset:2px;}
.r10-cb__line[data-sel="true"]{background:color-mix(in srgb,var(--azure-500) 14%,transparent);box-shadow:inset 2px 0 0 var(--azure-500);}
.r10-cb__line[data-sel="true"] .r10-cb__ln{color:var(--azure-500);font-weight:600;}
.r10-cb__sel{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 8px;border:1px solid color-mix(in srgb,var(--azure-500) 40%,transparent);
  border-radius:var(--radius-full);background:color-mix(in srgb,var(--azure-500) 10%,transparent);color:var(--azure-500);font-family:var(--font-mono);font-size:11px;cursor:pointer;}
.r10-cb__sel:hover{background:color-mix(in srgb,var(--azure-500) 18%,transparent);}
.r10-cb__sel-x{display:inline-flex;opacity:.7}.r10-cb__sel-x:hover{opacity:1}
.r10-cb .tk-com{color:var(--syn-comment);font-style:italic;}
.r10-cb .tk-kw{color:var(--syn-keyword);}
.r10-cb .tk-str{color:var(--syn-string);}
.r10-cb .tk-num{color:var(--syn-number);}
.r10-cb .tk-fn{color:var(--syn-function);}
.r10-cb .tk-cls{color:var(--syn-class);}
.r10-cb .tk-punct{color:var(--syn-punct);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-cb-css')) {
  const s = document.createElement('style');
  s.id = 'r10-cb-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const KW = new Set('const let var function return if else for while do new class extends import export from default async await yield of in typeof instanceof try catch throw switch case break continue this null true false undefined void delete fn pub struct impl use match mut def lambda type interface enum public private static package'.split(' '));
const HASH_LANGS = new Set(['bash', 'sh', 'shell', 'zsh', 'python', 'py', 'ruby', 'rb', 'toml', 'yaml', 'yml', 'ini', 'rust', 'r']);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function highlightLine(line, lang) {
  const hash = HASH_LANGS.has((lang || '').toLowerCase());
  const specs = [['com', hash ? /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)/y : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/y], ['str', /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/y], ['num', /(\b0x[0-9a-fA-F]+|\b\d[\d_]*(?:\.\d+)?\b)/y], ['word', /([A-Za-z_$][\w$]*)/y], ['ws', /(\s+)/y], ['any', /([^\s\w$])/y]];
  let i = 0,
    out = '';
  while (i < line.length) {
    let matched = false;
    for (const [kind, re] of specs) {
      re.lastIndex = i;
      const m = re.exec(line);
      if (m && m.index === i) {
        const t = m[0];
        if (kind === 'com') out += `<span class="tk-com">${esc(t)}</span>`;else if (kind === 'str') out += `<span class="tk-str">${esc(t)}</span>`;else if (kind === 'num') out += `<span class="tk-num">${esc(t)}</span>`;else if (kind === 'word') {
          if (KW.has(t)) out += `<span class="tk-kw">${esc(t)}</span>`;else if (/^[A-Z]/.test(t)) out += `<span class="tk-cls">${esc(t)}</span>`;else if (line[i + t.length] === '(') out += `<span class="tk-fn">${esc(t)}</span>`;else out += esc(t);
        } else if (kind === 'any') out += `<span class="tk-punct">${esc(t)}</span>`;else out += esc(t);
        i += t.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += esc(line[i]);
      i++;
    }
  }
  return out || '&nbsp;';
}

/** Format a 1-based line range as "L8" or "L8–L11". */
const fmtLines = r => !r ? '' : r[0] === r[1] ? 'L' + r[0] : 'L' + r[0] + '–L' + r[1];

/**
 * Syntax-highlighted code block: filename bar, language tag, copy, line numbers + highlights.
 * With `selectable`, clicking a line number selects it (shift-click extends to a range);
 * the bar shows a link chip for the selection. Lines carry `data-line` for anchoring.
 */
function CodeBlock({
  code = '',
  lang = 'text',
  filename,
  showLineNumbers = true,
  highlightLines = [],
  copyable = true,
  html,
  selectable = false,
  selectedLines,
  onSelectLines,
  onCopyLineLink,
  className = '',
  ...rest
}) {
  const [ok, setOk] = React.useState(false);
  const [innerSel, setInnerSel] = React.useState(null);
  const sel = selectedLines !== undefined ? selectedLines : innerSel;
  const setSel = r => {
    if (selectedLines === undefined) setInnerSel(r);
    onSelectLines && onSelectLines(r);
  };
  const lines = String(code).replace(/\n$/, '').split('\n');
  const copy = () => {
    try {
      navigator.clipboard.writeText(code);
    } catch (e) {}
    setOk(true);
    setTimeout(() => setOk(false), 1400);
  };
  const clickLn = (n, e) => {
    if (e.shiftKey && sel) setSel([Math.min(sel[0], n), Math.max(sel[1], n)]);else if (sel && sel[0] === n && sel[1] === n) setSel(null);else setSel([n, n]);
  };
  const inSel = n => !!sel && n >= sel[0] && n <= sel[1];
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-cb', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-cb__bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-cb__dots"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__dot"
  })), filename && /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__file"
  }, filename), /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__spacer"
  }), sel && /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__sel",
    role: "button",
    tabIndex: 0,
    title: "Copy link to these lines",
    onClick: () => onCopyLineLink && onCopyLineLink(sel)
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "link",
    size: 12
  }), fmtLines(sel), /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__sel-x",
    "aria-label": "Clear selection",
    onClick: e => {
      e.stopPropagation();
      setSel(null);
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 12
  }))), /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__lang"
  }, lang), copyable && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: ['r10-cb__copy', ok && 'r10-cb__copy--ok'].filter(Boolean).join(' '),
    onClick: copy,
    "aria-label": "Copy code"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ok ? 'check' : 'copy',
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "r10-cb__scroll"
  }, html ? /*#__PURE__*/React.createElement("div", {
    className: "r10-cb__line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-cb__code",
    dangerouslySetInnerHTML: {
      __html: html
    }
  })) : lines.map((ln, idx) => {
    const n = idx + 1;
    return /*#__PURE__*/React.createElement("div", {
      className: "r10-cb__line",
      key: idx,
      "data-line": n,
      "data-hl": highlightLines.includes(n),
      "data-sel": inSel(n)
    }, showLineNumbers && (selectable ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "r10-cb__ln r10-cb__ln--btn",
      onClick: e => clickLn(n, e),
      "aria-label": 'Select line ' + n
    }, n) : /*#__PURE__*/React.createElement("span", {
      className: "r10-cb__ln"
    }, n)), /*#__PURE__*/React.createElement("span", {
      className: "r10-cb__code",
      dangerouslySetInnerHTML: {
        __html: highlightLine(ln, lang)
      }
    }));
  })));
}
Object.assign(__ds_scope, { highlightLine, fmtLines, CodeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/content/Details.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-det{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;margin:1.4em 0;}
.r10-det > summary{list-style:none;display:flex;align-items:center;gap:9px;padding:11px 14px;cursor:pointer;user-select:none;
  font-family:var(--font-sans);font-weight:600;font-size:14.5px;color:var(--text);transition:background var(--dur-2) var(--ease);}
.r10-det > summary::-webkit-details-marker{display:none;}
.r10-det > summary:hover{background:var(--surface-sunken);}
.r10-det__chev{color:var(--text-subtle);transition:transform var(--dur-2) var(--ease);}
.r10-det[open] > summary .r10-det__chev{transform:rotate(90deg);color:var(--accent-fg);}
.r10-det__meta{margin-left:auto;font-family:var(--font-mono);font-size:11px;font-weight:400;color:var(--text-faint);}
.r10-det[open] > summary{border-bottom:1px solid var(--border);}
.r10-det__body{padding:4px 16px 14px;font-size:15px;line-height:1.65;color:var(--text);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-det-css')) {
  const s = document.createElement('style');
  s.id = 'r10-det-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Collapsible section (native <details>) for proofs, derivations, long asides. */
function Details({
  summary,
  meta,
  defaultOpen = false,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("details", _extends({
    className: ['r10-det', className].filter(Boolean).join(' '),
    open: defaultOpen || undefined
  }, rest), /*#__PURE__*/React.createElement("summary", null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 15,
    className: "r10-det__chev"
  }), summary, meta && /*#__PURE__*/React.createElement("span", {
    className: "r10-det__meta"
  }, meta)), /*#__PURE__*/React.createElement("div", {
    className: "r10-det__body"
  }, children));
}
Object.assign(__ds_scope, { Details });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Details.jsx", error: String((e && e.message) || e) }); }

// components/content/Footnote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-pop-host{position:relative;display:inline;}
.r10-pop{position:absolute;z-index:var(--z-tooltip);left:50%;bottom:calc(100% + 8px);transform:translate(-50%,4px);width:max-content;max-width:300px;
  background:var(--surface-raised);border:1px solid var(--border-strong);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);
  padding:10px 12px;font-family:var(--font-sans);font-size:13px;line-height:1.55;font-weight:400;font-style:normal;color:var(--text);text-align:left;
  opacity:0;pointer-events:none;transition:opacity var(--dur-2) var(--ease),transform var(--dur-2) var(--ease);white-space:normal;}
.r10-pop-host:hover > .r10-pop,.r10-pop-host:focus-within > .r10-pop{opacity:1;transform:translate(-50%,0);pointer-events:auto;}
.r10-pop code{font-family:var(--font-mono);font-size:.88em;background:var(--surface-sunken);padding:.05em .3em;border-radius:var(--radius-xs);}
.r10-pop__h{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);margin-bottom:5px;}
.r10-fn{font-family:var(--font-mono);font-size:.68em;font-weight:600;vertical-align:super;line-height:0;color:var(--accent-fg);text-decoration:none;
  padding:0 .15em;border-radius:var(--radius-xs);}
.r10-fn:hover,.r10-fn:focus{background:var(--accent-wash);outline:none;}
.r10-fnl{margin-top:2.4em;padding-top:1em;border-top:1px solid var(--border);font-size:13.5px;line-height:1.6;color:var(--text-muted);}
.r10-fnl__h{font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);margin-bottom:8px;}
.r10-fnl ol{margin:0;padding-left:1.4em;}
.r10-fnl li{margin:.35em 0;}
.r10-fnl li::marker{font-family:var(--font-mono);color:var(--text-subtle);}
.r10-fnl__back{margin-left:6px;color:var(--accent-fg);text-decoration:none;font-family:var(--font-mono);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-fn-css')) {
  const s = document.createElement('style');
  s.id = 'r10-fn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Footnote reference: superscript number with a hover preview of the note; click jumps to the note list. */
function Footnote({
  n,
  children,
  className = '',
  ...rest
}) {
  const jump = e => {
    e.preventDefault();
    const el = document.getElementById('fn-' + n);
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 120,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['r10-pop-host', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("a", {
    className: "r10-fn",
    id: 'fnref-' + n,
    href: '#fn-' + n,
    onClick: jump,
    "aria-describedby": 'fnpop-' + n
  }, "[", n, "]"), /*#__PURE__*/React.createElement("span", {
    className: "r10-pop",
    role: "tooltip",
    id: 'fnpop-' + n
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-pop__h"
  }, "note ", n), children));
}

/** Numbered notes list for the end of a post; each note links back to its reference. */
function FootnoteList({
  notes = [],
  title = 'notes',
  className = '',
  ...rest
}) {
  const back = n => e => {
    e.preventDefault();
    const el = document.getElementById('fnref-' + n);
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 160,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/React.createElement("section", _extends({
    className: ['r10-fnl', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-fnl__h"
  }, title), /*#__PURE__*/React.createElement("ol", null, notes.map(no => /*#__PURE__*/React.createElement("li", {
    key: no.n,
    id: 'fn-' + no.n,
    value: no.n
  }, no.content, /*#__PURE__*/React.createElement("a", {
    className: "r10-fnl__back",
    href: '#fnref-' + no.n,
    onClick: back(no.n),
    "aria-label": "Back to reference"
  }, "\u21A9")))));
}
Object.assign(__ds_scope, { Footnote, FootnoteList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Footnote.jsx", error: String((e && e.message) || e) }); }

// components/content/Term.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-pop-host{position:relative;display:inline;}
.r10-pop{position:absolute;z-index:var(--z-tooltip);left:50%;bottom:calc(100% + 8px);transform:translate(-50%,4px);width:max-content;max-width:300px;
  background:var(--surface-raised);border:1px solid var(--border-strong);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);
  padding:10px 12px;font-family:var(--font-sans);font-size:13px;line-height:1.55;font-weight:400;font-style:normal;color:var(--text);text-align:left;
  opacity:0;pointer-events:none;transition:opacity var(--dur-2) var(--ease),transform var(--dur-2) var(--ease);white-space:normal;}
.r10-pop-host:hover > .r10-pop,.r10-pop-host:focus-within > .r10-pop{opacity:1;transform:translate(-50%,0);pointer-events:auto;}
.r10-pop code{font-family:var(--font-mono);font-size:.88em;background:var(--surface-sunken);padding:.05em .3em;border-radius:var(--radius-xs);}
.r10-pop__h{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);margin-bottom:5px;}
.r10-term-w{text-decoration:underline dotted var(--text-subtle);text-decoration-thickness:1.5px;text-underline-offset:3px;cursor:help;outline:none;}
.r10-term-w:hover,.r10-term-w:focus{text-decoration-color:var(--accent-fg);color:var(--accent-fg);}
.r10-term-pop__t{font-family:var(--font-display);font-weight:600;font-size:14px;color:var(--text);margin-bottom:3px;}
.r10-term-pop__more{display:inline-flex;align-items:center;gap:4px;margin-top:7px;font-family:var(--font-mono);font-size:11px;color:var(--accent-fg);text-decoration:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-term-w-css')) {
  const s = document.createElement('style');
  s.id = 'r10-term-w-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Inline glossary term: dotted underline, definition on hover/focus. */
function Term({
  term,
  def,
  href,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['r10-pop-host', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "r10-term-w",
    tabIndex: 0
  }, children || term), /*#__PURE__*/React.createElement("span", {
    className: "r10-pop",
    role: "tooltip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-pop__h"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "book-open",
    size: 11
  }), "glossary"), /*#__PURE__*/React.createElement("span", {
    className: "r10-term-pop__t",
    style: {
      display: 'block'
    }
  }, term || children), def, href && /*#__PURE__*/React.createElement("a", {
    className: "r10-term-pop__more",
    href: href,
    style: {
      display: 'flex'
    }
  }, "read more ", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 11
  }))));
}
Object.assign(__ds_scope, { Term });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Term.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;
  font-family:var(--font-mono);font-weight:500;font-size:13px;letter-spacing:.01em;
  line-height:1;white-space:nowrap;cursor:pointer;border:1px solid transparent;
  border-radius:var(--radius);padding:0 14px;height:var(--control-md);
  transition:background var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease),
  color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease),box-shadow var(--dur-2) var(--ease);
  -webkit-user-select:none;user-select:none;text-decoration:none;background:transparent;color:var(--text);}
.r10-btn:focus-visible{outline:none;box-shadow:var(--focus-ring);}
.r10-btn--sm{height:var(--control-sm);font-size:12px;padding:0 10px;border-radius:var(--radius-sm);}
.r10-btn--lg{height:var(--control-lg);font-size:14px;padding:0 20px;}
.r10-btn--block{width:100%;}
.r10-btn[disabled]{opacity:.45;cursor:not-allowed;pointer-events:none;}

.r10-btn--primary{background:var(--accent);color:var(--accent-text);}
.r10-btn--primary:hover{background:var(--accent-hover);}
.r10-btn--primary:active{transform:translateY(1px);}

.r10-btn--secondary{background:var(--surface);color:var(--text);border-color:var(--border-strong);}
.r10-btn--secondary:hover{background:var(--bg-subtle);border-color:var(--text-faint);}
.r10-btn--secondary:active{transform:translateY(1px);}

.r10-btn--ghost{background:transparent;color:var(--text-muted);}
.r10-btn--ghost:hover{background:var(--surface-sunken);color:var(--text);}
.r10-btn--ghost:active{transform:translateY(1px);}

.r10-btn--danger{background:transparent;color:var(--danger);border-color:color-mix(in srgb,var(--danger) 45%,transparent);}
.r10-btn--danger:hover{background:var(--danger-bg);border-color:var(--danger);}

.r10-btn--hard{border:1.5px solid var(--border-ink);box-shadow:var(--shadow-hard);}
.r10-btn--hard:hover{transform:translate(-1px,-1px);box-shadow:var(--shadow-hard-lg);}
.r10-btn--hard:active{transform:translate(2px,2px);box-shadow:1px 1px 0 0 var(--border-ink);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-btn-css')) {
  const s = document.createElement('style');
  s.id = 'r10-btn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Primary action control. Mono label, four intents, optional hard-shadow + icons. */
function Button({
  children,
  variant = 'secondary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  hard = false,
  block = false,
  as = 'button',
  className = '',
  ...rest
}) {
  const Tag = as;
  const cls = ['r10-btn', `r10-btn--${variant}`, size !== 'md' && `r10-btn--${size}`, hard && 'r10-btn--hard', block && 'r10-btn--block', className].filter(Boolean).join(' ');
  const ic = size === 'sm' ? 14 : 16;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), leadingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: ic
  }), children, trailingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: trailingIcon,
    size: ic
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-iconbtn{display:inline-flex;align-items:center;justify-content:center;flex:none;
  width:var(--control-md);height:var(--control-md);border-radius:var(--radius);
  border:1px solid transparent;background:transparent;color:var(--text-muted);cursor:pointer;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease),
  border-color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease);position:relative;}
.r10-iconbtn:hover{background:var(--surface-sunken);color:var(--text);}
.r10-iconbtn:active{transform:translateY(1px);}
.r10-iconbtn:focus-visible{outline:none;box-shadow:var(--focus-ring);}
.r10-iconbtn--sm{width:var(--control-sm);height:var(--control-sm);border-radius:var(--radius-sm);}
.r10-iconbtn--lg{width:var(--control-lg);height:var(--control-lg);}
.r10-iconbtn--outline{border-color:var(--border-strong);background:var(--surface);}
.r10-iconbtn--outline:hover{border-color:var(--text-faint);background:var(--bg-subtle);}
.r10-iconbtn--active{color:var(--accent-fg);background:var(--accent-wash);}
.r10-iconbtn[disabled]{opacity:.4;cursor:not-allowed;pointer-events:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-iconbtn-css')) {
  const s = document.createElement('style');
  s.id = 'r10-iconbtn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Square icon-only control — header chrome, toolbars. Always pass `label`. */
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  active = false,
  className = '',
  ...rest
}) {
  const cls = ['r10-iconbtn', variant === 'outline' && 'r10-iconbtn--outline', active && 'r10-iconbtn--active', size !== 'md' && `r10-iconbtn--${size}`, className].filter(Boolean).join(' ');
  const s = size === 'sm' ? 15 : size === 'lg' ? 19 : 17;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    "aria-label": label,
    title: label
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Kbd.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:21px;
  padding:0 6px;font-family:var(--font-mono);font-size:11px;font-weight:600;line-height:1;
  color:var(--text-muted);background:var(--surface-raised);border:1px solid var(--border-strong);
  border-bottom-width:2px;border-radius:var(--radius-sm);box-shadow:var(--shadow-xs);}
.r10-kbd-group{display:inline-flex;align-items:center;gap:3px;}
.r10-kbd-group .r10-kbd-plus{color:var(--text-faint);font-size:10px;font-family:var(--font-mono);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-kbd-css')) {
  const s = document.createElement('style');
  s.id = 'r10-kbd-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Keycap. Pass a string of `+`-joined keys (e.g. "Cmd+K") or a single key. */
function Kbd({
  children,
  keys,
  className = '',
  ...rest
}) {
  if (keys) {
    const parts = keys.split('+').map(k => k.trim());
    return /*#__PURE__*/React.createElement("span", _extends({
      className: ['r10-kbd-group', className].filter(Boolean).join(' ')
    }, rest), parts.map((k, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, i > 0 && /*#__PURE__*/React.createElement("span", {
      className: "r10-kbd-plus"
    }, "+"), /*#__PURE__*/React.createElement("kbd", {
      className: "r10-kbd"
    }, k))));
  }
  return /*#__PURE__*/React.createElement("kbd", _extends({
    className: ['r10-kbd', className].filter(Boolean).join(' ')
  }, rest), children);
}
Object.assign(__ds_scope, { Kbd });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Kbd.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Logo — flask mark + wordmark lockup. Mark outline uses `currentColor`, so the
 * lockup adapts to light/ink automatically; only the Signal "liquid" is fixed.
 */
function Logo({
  size = 22,
  wordmark = true,
  className = '',
  style,
  ...rest
}) {
  const mark = Math.round(size * 1.45);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ('r10-logo ' + className).trim(),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(size * 0.42),
      color: 'inherit',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: mark,
    height: mark,
    viewBox: "0 0 32 32",
    fill: "none",
    style: {
      flex: 'none'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9.5 20.6 H22.5 L24.4 25.4 Q25.2 27.7 22.3 27.7 H9.7 Q6.8 27.7 7.6 25.4 Z",
    fill: "#c4f135"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "13",
    cy: "23.4",
    r: "1.05",
    fill: "#aee015"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18.4",
    cy: "24.4",
    r: "0.8",
    fill: "#aee015"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 4.6 H20 M14 5.2 V12.6 L7.2 25 Q6.4 27.8 9.3 27.8 H22.7 Q25.6 27.8 24.8 25 L18 12.6 V5.2",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  })), wordmark && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: size,
      letterSpacing: '-0.022em',
      lineHeight: 1,
      whiteSpace: 'nowrap'
    }
  }, "romeosarkar", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-fg)'
    }
  }, "10x"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "-lab")));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-tag{display:inline-flex;align-items:center;gap:2px;font-family:var(--font-mono);
  font-size:12px;font-weight:500;line-height:1;padding:5px 9px 5px 7px;border-radius:var(--radius-sm);
  border:1px solid var(--border);background:var(--surface);color:var(--text-muted);
  text-decoration:none;cursor:pointer;white-space:nowrap;
  transition:background var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-tag:hover{border-color:var(--accent);color:var(--text);background:var(--accent-wash);}
.r10-tag__hash{color:var(--accent-fg);font-weight:700;}
.r10-tag--active{background:var(--accent);border-color:var(--accent);color:var(--accent-text);}
.r10-tag--active .r10-tag__hash{color:var(--accent-text);}
.r10-tag--sm{font-size:11px;padding:3px 7px 3px 5px;}
.r10-tag__count{color:var(--text-faint);font-size:11px;margin-left:2px;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tag-css')) {
  const s = document.createElement('style');
  s.id = 'r10-tag-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Topic tag / filter chip. Renders a Signal `#`. Pass `count` for archive lists. */
function Tag({
  children,
  count,
  active = false,
  size = 'md',
  as = 'a',
  className = '',
  ...rest
}) {
  const Tag2 = as;
  return /*#__PURE__*/React.createElement(Tag2, _extends({
    className: ['r10-tag', active && 'r10-tag--active', size === 'sm' && 'r10-tag--sm', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "r10-tag__hash"
  }, "#"), children, count != null && /*#__PURE__*/React.createElement("span", {
    className: "r10-tag__count"
  }, count));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ContextMenu.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-cm{position:fixed;z-index:var(--z-tooltip);min-width:248px;max-width:320px;padding:5px;background:var(--surface-raised);
  border:1px solid var(--border-strong);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);font-family:var(--font-sans);
  animation:r10-cm-in 110ms var(--ease);transform-origin:top left;}
@keyframes r10-cm-in{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
.r10-cm__ctx{margin:-5px -5px 5px;padding:9px 12px 9px;border-bottom:1px solid var(--border);background:var(--surface-sunken);border-radius:var(--radius-md) var(--radius-md) 0 0;}
.r10-cm__ctx-k{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);}
.r10-cm__ctx-q{margin-top:4px;font-size:12.5px;line-height:1.45;color:var(--text-muted);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
.r10-cm__h{padding:7px 9px 3px;font-family:var(--font-mono);font-size:9.5px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-faint);}
.r10-cm__i{width:100%;display:flex;align-items:center;gap:10px;padding:7px 9px;border:none;background:transparent;border-radius:var(--radius-sm);
  color:var(--text);font-family:inherit;font-size:13.5px;text-align:left;cursor:pointer;}
.r10-cm__i .r10-icon{color:var(--text-subtle);}
.r10-cm__i--on{background:var(--accent-wash);}
.r10-cm__i--on .r10-icon{color:var(--accent-fg);}
.r10-cm__i:disabled{opacity:.42;cursor:default;}
.r10-cm__i-l{flex:1;min-width:0;}
.r10-cm__i-hint{font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-cm__sep{height:1px;background:var(--border);margin:5px 4px;}
.r10-cm__foot{margin:5px -5px -5px;padding:7px 12px;border-top:1px solid var(--border);display:flex;align-items:center;gap:7px;
  font-family:var(--font-mono);font-size:10.5px;color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-cm-css')) {
  const s = document.createElement('style');
  s.id = 'r10-cm-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Custom right-click menu. Positioned at (x, y) in viewport coords and clamped to the viewport.
 * items: {label, icon?, shortcut?, hint?, disabled?, onSelect} | {heading} | 'divider'.
 * Arrow keys move, Enter selects, Esc / outside click closes.
 */
function ContextMenu({
  x = 0,
  y = 0,
  items = [],
  context,
  footer,
  onClose,
  className = '',
  ...rest
}) {
  const ref = React.useRef(null);
  const [pos, setPos] = React.useState({
    left: x,
    top: y
  });
  const actionable = items.map((it, i) => it && typeof it === 'object' && !it.heading && !it.disabled ? i : -1).filter(i => i >= 0);
  const [act, setAct] = React.useState(-1);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect(),
      vw = window.innerWidth,
      vh = window.innerHeight;
    setPos({
      left: Math.max(8, Math.min(x, vw - r.width - 8)),
      top: y + r.height > vh - 8 ? Math.max(8, y - r.height) : y
    });
  }, [x, y]);
  React.useEffect(() => {
    const down = e => {
      if (ref.current && !ref.current.contains(e.target)) onClose && onClose();
    };
    const key = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose && onClose();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const k = actionable.indexOf(act),
          d = e.key === 'ArrowDown' ? 1 : -1;
        setAct(actionable[(k + d + actionable.length) % actionable.length]);
      } else if (e.key === 'Enter' && act >= 0) {
        e.preventDefault();
        const it = items[act];
        it.onSelect && it.onSelect();
        onClose && onClose();
      }
    };
    const t = setTimeout(() => {
      document.addEventListener('mousedown', down);
    }, 0);
    document.addEventListener('keydown', key);
    window.addEventListener('scroll', onClose, {
      passive: true,
      once: true
    });
    window.addEventListener('blur', onClose, {
      once: true
    });
    return () => {
      clearTimeout(t);
      document.removeEventListener('mousedown', down);
      document.removeEventListener('keydown', key);
      window.removeEventListener('scroll', onClose);
      window.removeEventListener('blur', onClose);
    };
  }, [act, items, onClose]); // eslint-disable-line
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    role: "menu",
    className: ['r10-cm', className].filter(Boolean).join(' '),
    style: pos,
    onContextMenu: e => e.preventDefault()
  }, rest), context && /*#__PURE__*/React.createElement("div", {
    className: "r10-cm__ctx"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-cm__ctx-k"
  }, context.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: context.icon,
    size: 11
  }), context.label), context.quote && /*#__PURE__*/React.createElement("div", {
    className: "r10-cm__ctx-q"
  }, "\u201C", context.quote, "\u201D")), items.map((it, i) => {
    if (it === 'divider') return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "r10-cm__sep",
      role: "separator"
    });
    if (it.heading) return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "r10-cm__h"
    }, it.heading);
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      role: "menuitem",
      disabled: it.disabled,
      className: 'r10-cm__i' + (act === i ? ' r10-cm__i--on' : ''),
      onMouseEnter: () => setAct(i),
      onMouseLeave: () => setAct(-1),
      onClick: () => {
        it.onSelect && it.onSelect();
        onClose && onClose();
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon || 'chevron-right',
      size: 15
    }), /*#__PURE__*/React.createElement("span", {
      className: "r10-cm__i-l"
    }, it.label), it.hint && /*#__PURE__*/React.createElement("span", {
      className: "r10-cm__i-hint"
    }, it.hint), it.shortcut && /*#__PURE__*/React.createElement(__ds_scope.Kbd, {
      keys: it.shortcut
    }));
  }), footer && /*#__PURE__*/React.createElement("div", {
    className: "r10-cm__foot"
  }, footer));
}
Object.assign(__ds_scope, { ContextMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ContextMenu.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-toast{position:fixed;left:50%;bottom:28px;z-index:var(--z-toast);transform:translateX(-50%);display:flex;align-items:center;gap:10px;
  padding:9px 9px 9px 14px;background:var(--stone-900);color:var(--stone-50);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);
  font-family:var(--font-sans);font-size:13.5px;max-width:min(560px,92vw);animation:r10-toast-in var(--dur-3) var(--ease);}
[data-theme="dark"] .r10-toast{background:var(--stone-100);color:var(--stone-950);}
.r10-toast--inline{position:static;transform:none;animation:none;}
@keyframes r10-toast-in{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translateX(-50%)}}
.r10-toast__ic{color:var(--signal-400);display:flex;}
[data-theme="dark"] .r10-toast__ic{color:var(--signal-700);}
.r10-toast__m{flex:1;min-width:0;}
.r10-toast__m code{font-family:var(--font-mono);font-size:12px;opacity:.75;margin-left:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;max-width:220px;vertical-align:bottom;}
.r10-toast__a{border:none;background:var(--signal-400);color:var(--stone-950);font-family:var(--font-mono);font-size:12px;font-weight:600;
  height:28px;padding:0 11px;border-radius:var(--radius-sm);cursor:pointer;white-space:nowrap;}
.r10-toast__a:hover{background:var(--signal-300);}
.r10-toast__x{border:none;background:transparent;color:inherit;opacity:.55;width:28px;height:28px;border-radius:var(--radius-sm);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}
.r10-toast__x:hover{opacity:1;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-toast-css')) {
  const s = document.createElement('style');
  s.id = 'r10-toast-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Transient confirmation ("link copied") with optional action. Auto-dismisses after `duration` ms (0 = sticky). */
function Toast({
  message,
  detail,
  icon = 'check',
  action,
  onAction,
  onClose,
  duration = 4000,
  inline = false,
  className = '',
  ...rest
}) {
  React.useEffect(() => {
    if (!duration || !onClose) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [duration, onClose, message]);
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    className: ['r10-toast', inline && 'r10-toast--inline', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "r10-toast__ic"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    className: "r10-toast__m"
  }, message, detail && /*#__PURE__*/React.createElement("code", null, detail)), action && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-toast__a",
    onClick: onAction
  }, action), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-toast__x",
    onClick: onClose,
    "aria-label": "Dismiss"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-tip{position:relative;display:inline-flex;}
.r10-tip__pop{position:absolute;z-index:var(--z-tooltip);left:50%;bottom:100%;transform:translate(-50%,4px);
  margin-bottom:8px;background:var(--stone-900);color:var(--stone-50);font-family:var(--font-mono);
  font-size:11px;letter-spacing:.02em;line-height:1.3;white-space:nowrap;padding:5px 8px;border-radius:var(--radius-sm);
  box-shadow:var(--shadow-md);opacity:0;pointer-events:none;
  transition:opacity var(--dur-2) var(--ease),transform var(--dur-2) var(--ease);
  display:inline-flex;align-items:center;gap:7px;}
[data-theme="dark"] .r10-tip__pop{background:var(--stone-200);color:var(--stone-950);}
.r10-tip__pop::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);
  border:4px solid transparent;border-top-color:var(--stone-900);}
[data-theme="dark"] .r10-tip__pop::after{border-top-color:var(--stone-200);}
.r10-tip:hover .r10-tip__pop,.r10-tip:focus-within .r10-tip__pop{opacity:1;transform:translate(-50%,0);}
.r10-tip--bottom .r10-tip__pop{bottom:auto;top:100%;margin-bottom:0;margin-top:8px;transform:translate(-50%,-4px);}
.r10-tip--bottom .r10-tip__pop::after{top:auto;bottom:100%;border-top-color:transparent;border-bottom-color:var(--stone-900);}
[data-theme="dark"] .r10-tip--bottom .r10-tip__pop::after{border-bottom-color:var(--stone-200);}
.r10-tip--bottom:hover .r10-tip__pop,.r10-tip--bottom:focus-within .r10-tip__pop{transform:translate(-50%,0);}
.r10-tip__kbd{font-size:10px;color:var(--stone-400);}
[data-theme="dark"] .r10-tip__kbd{color:var(--stone-500);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tip-css')) {
  const s = document.createElement('style');
  s.id = 'r10-tip-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Hover/focus tooltip (CSS-driven). Wrap a focusable trigger. */
function Tooltip({
  label,
  shortcut,
  side = 'top',
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['r10-tip', side === 'bottom' && 'r10-tip--bottom', className].filter(Boolean).join(' ')
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    className: "r10-tip__pop",
    role: "tooltip"
  }, label, shortcut && /*#__PURE__*/React.createElement("span", {
    className: "r10-tip__kbd"
  }, shortcut)));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-chk{display:inline-flex;align-items:flex-start;gap:9px;cursor:pointer;font-family:var(--font-sans);font-size:14.5px;line-height:1.5;color:var(--text);}
.r10-chk input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none;}
.r10-chk__box{flex:none;width:17px;height:17px;margin-top:.17em;border:1.5px solid var(--border-strong);border-radius:4px;background:var(--surface);
  display:inline-flex;align-items:center;justify-content:center;color:var(--accent-text);
  transition:background var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease);}
.r10-chk:hover .r10-chk__box{border-color:var(--text-subtle);}
.r10-chk:active .r10-chk__box{transform:scale(.9);}
.r10-chk input:focus-visible + .r10-chk__box{box-shadow:0 0 0 2px var(--ring-offset),0 0 0 4px var(--accent);}
.r10-chk--on .r10-chk__box{background:var(--accent);border-color:var(--accent);}
.r10-chk--on .r10-chk__l{color:var(--text-subtle);text-decoration:line-through;text-decoration-color:var(--text-faint);}
.r10-chk--plain.r10-chk--on .r10-chk__l{color:var(--text);text-decoration:none;}
.r10-chk--dis{cursor:default;opacity:.6;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-chk-css')) {
  const s = document.createElement('style');
  s.id = 'r10-chk-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Checkbox. `strike` (default) crosses out the label when checked, for task lists. */
function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  label,
  strike = true,
  disabled = false,
  className = '',
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const set = v => {
    if (checked === undefined) setInner(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    className: ['r10-chk', on && 'r10-chk--on', !strike && 'r10-chk--plain', disabled && 'r10-chk--dis', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: e => set(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-chk__box"
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 12,
    strokeWidth: 3
  })), label != null && /*#__PURE__*/React.createElement("span", {
    className: "r10-chk__l"
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/content/TaskList.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-tasks{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;margin:1.3em 0;}
.r10-tasks__h{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--border);background:var(--surface-sunken);}
.r10-tasks__t{font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);}
.r10-tasks__bar{flex:1;height:4px;border-radius:999px;background:var(--border);overflow:hidden;max-width:160px;margin-left:auto;}
.r10-tasks__bar span{display:block;height:100%;background:var(--accent);transition:width var(--dur-3) var(--ease);}
.r10-tasks__n{font-family:var(--font-mono);font-size:11px;color:var(--text-muted);}
.r10-tasks ul{list-style:none;margin:0;padding:8px 14px 10px;display:flex;flex-direction:column;gap:6px;}
.r10-tasks li{display:flex;align-items:flex-start;gap:8px;list-style:none;margin:0;}
.r10-tasks li::before{display:none;}
.r10-tasks__meta{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);padding-top:3px;white-space:nowrap;}
.r10-tasks__sub{padding-left:26px !important;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tasks-css')) {
  const s = document.createElement('style');
  s.id = 'r10-tasks-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Interactive checklist with a progress bar. Items: {id, label, done?, meta?, indent?}. */
function TaskList({
  items = [],
  title = 'todo',
  readOnly = false,
  onChange,
  className = '',
  ...rest
}) {
  const [state, setState] = React.useState(() => Object.fromEntries(items.map(t => [t.id, !!t.done])));
  const n = Object.values(state).filter(Boolean).length;
  const toggle = (id, v) => {
    const next = {
      ...state,
      [id]: v
    };
    setState(next);
    onChange && onChange(next);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-tasks', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-tasks__h"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-tasks__t"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "r10-tasks__bar"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: (items.length ? n / items.length * 100 : 0) + '%'
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "r10-tasks__n"
  }, n, "/", items.length)), /*#__PURE__*/React.createElement("ul", null, items.map(t => /*#__PURE__*/React.createElement("li", {
    key: t.id,
    className: t.indent ? 'r10-tasks__sub' : undefined
  }, /*#__PURE__*/React.createElement(__ds_scope.Checkbox, {
    checked: state[t.id],
    onChange: v => toggle(t.id, v),
    label: t.label,
    disabled: readOnly
  }), t.meta && /*#__PURE__*/React.createElement("span", {
    className: "r10-tasks__meta"
  }, t.meta)))));
}
Object.assign(__ds_scope, { TaskList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TaskList.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-field{display:flex;flex-direction:column;gap:6px;}
.r10-field__label{font-family:var(--font-mono);font-size:10px;text-transform:uppercase;
  letter-spacing:.12em;color:var(--text-subtle);}
.r10-inputwrap{position:relative;display:flex;align-items:center;}
.r10-inputwrap__icon{position:absolute;left:11px;display:flex;color:var(--text-faint);pointer-events:none;}
.r10-input{width:100%;height:var(--control-lg);font-family:var(--font-sans);font-size:14px;
  color:var(--text);background:var(--surface);border:1px solid var(--border-strong);
  border-radius:var(--radius);padding:0 12px;outline:none;
  transition:border-color var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-input::placeholder{color:var(--text-faint);}
.r10-input--icon{padding-left:34px;}
.r10-input:hover{border-color:var(--text-faint);}
.r10-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-wash);}
.r10-input--sm{height:var(--control-md);font-size:13px;}
.r10-input--error{border-color:var(--danger);}
.r10-input--error:focus{box-shadow:0 0 0 3px var(--danger-bg);}
.r10-field__hint{font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-field__hint--error{color:var(--danger);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-input-css')) {
  const s = document.createElement('style');
  s.id = 'r10-input-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Text field with mono label, optional leading icon, and hint/error line. */
function Input({
  label,
  leadingIcon,
  hint,
  error = false,
  size = 'md',
  className = '',
  id,
  ...rest
}) {
  const fid = id || (label ? 'f-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  return /*#__PURE__*/React.createElement("div", {
    className: "r10-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "r10-field__label",
    htmlFor: fid
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "r10-inputwrap"
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    className: "r10-inputwrap__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: 16
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    className: ['r10-input', leadingIcon && 'r10-input--icon', size === 'sm' && 'r10-input--sm', error && 'r10-input--error', className].filter(Boolean).join(' ')
  }, rest))), hint && /*#__PURE__*/React.createElement("span", {
    className: ['r10-field__hint', error && 'r10-field__hint--error'].filter(Boolean).join(' ')
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-search{display:flex;align-items:center;gap:9px;width:100%;height:var(--control-md);
  background:var(--surface-sunken);border:1px solid var(--border);border-radius:var(--radius);
  padding:0 10px;cursor:text;color:var(--text-faint);
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease);
  font-family:var(--font-sans);font-size:13.5px;text-align:left;}
.r10-search:hover{border-color:var(--border-strong);background:var(--surface);}
.r10-search:focus-within,.r10-search--open{border-color:var(--accent);background:var(--surface);box-shadow:0 0 0 3px var(--accent-wash);}
.r10-search__icon{color:var(--text-subtle);flex:none;}
.r10-search__ph{flex:1;color:var(--text-subtle);background:transparent;border:none;outline:none;font:inherit;padding:0;}
.r10-search__ph::placeholder{color:var(--text-faint);}
.r10-search__kbd{flex:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-search-css')) {
  const s = document.createElement('style');
  s.id = 'r10-search-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Header search. As a trigger (default) it's a button opening a command palette;
 * pass `onChange` to make it a live input.
 */
function SearchBar({
  placeholder = 'search the lab…',
  shortcut = 'Cmd+K',
  value,
  onChange,
  open = false,
  className = '',
  onClick,
  ...rest
}) {
  const live = typeof onChange === 'function';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-search', open && 'r10-search--open', className].filter(Boolean).join(' '),
    onClick: onClick
  }, !live ? {
    role: 'button',
    tabIndex: 0
  } : {}, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "search",
    size: 16,
    className: "r10-search__icon"
  }), live ? /*#__PURE__*/React.createElement("input", {
    className: "r10-search__ph",
    placeholder: placeholder,
    value: value,
    onChange: onChange
  }) : /*#__PURE__*/React.createElement("span", {
    className: "r10-search__ph"
  }, placeholder), shortcut && /*#__PURE__*/React.createElement("span", {
    className: "r10-search__kbd"
  }, /*#__PURE__*/React.createElement(__ds_scope.Kbd, {
    keys: shortcut
  })));
}
Object.assign(__ds_scope, { SearchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Slider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-sl{display:flex;flex-direction:column;gap:7px;font-family:var(--font-mono);min-width:0;}
.r10-sl__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;}
.r10-sl__l{font-size:11px;text-transform:uppercase;letter-spacing:.11em;color:var(--text-subtle);}
.r10-sl__v{font-size:13px;color:var(--text);font-weight:600;}
.r10-sl input{-webkit-appearance:none;appearance:none;width:100%;height:18px;background:transparent;margin:0;cursor:pointer;
  --p:50%;}
.r10-sl input::-webkit-slider-runnable-track{height:4px;border-radius:999px;background:linear-gradient(90deg,var(--accent) var(--p),var(--border) var(--p));}
.r10-sl input::-moz-range-track{height:4px;border-radius:999px;background:var(--border);}
.r10-sl input::-moz-range-progress{height:4px;border-radius:999px;background:var(--accent);}
.r10-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:999px;background:var(--surface);
  border:2px solid var(--text);box-shadow:var(--shadow-sm);transition:transform var(--dur-1) var(--ease);}
.r10-sl input::-moz-range-thumb{width:12px;height:12px;border-radius:999px;background:var(--surface);border:2px solid var(--text);}
.r10-sl input:active::-webkit-slider-thumb{transform:scale(1.15);}
.r10-sl input:focus-visible{outline:none;}
.r10-sl input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px var(--accent-wash),0 0 0 5px var(--accent);}
.r10-sl__marks{display:flex;justify-content:space-between;font-size:10px;color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-sl-css')) {
  const s = document.createElement('style');
  s.id = 'r10-sl-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Labeled range slider with live value readout — the input for parameter demos. */
function Slider({
  label,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  format = v => v,
  marks,
  className = '',
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultValue != null ? defaultValue : min);
  const v = value !== undefined ? value : inner;
  const p = (v - min) / (max - min) * 100;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-sl', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-sl__top"
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "r10-sl__l"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "r10-sl__v"
  }, format(v))), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: min,
    max: max,
    step: step,
    value: v,
    style: {
      '--p': p + '%'
    },
    "aria-label": label,
    onChange: e => {
      const n = Number(e.target.value);
      if (value === undefined) setInner(n);
      onChange && onChange(n);
    }
  }), marks && /*#__PURE__*/React.createElement("div", {
    className: "r10-sl__marks"
  }, marks.map(m => /*#__PURE__*/React.createElement("span", {
    key: m
  }, m))));
}
Object.assign(__ds_scope, { Slider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Slider.jsx", error: String((e && e.message) || e) }); }

// components/forms/ThemeToggle.jsx
try { (() => {
const CSS = `
.r10-tt{display:inline-flex;align-items:center;gap:2px;padding:2px;background:var(--surface-sunken);
  border:1px solid var(--border);border-radius:var(--radius-full);}
.r10-tt__cell{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;
  border:none;background:transparent;color:var(--text-faint);border-radius:var(--radius-full);cursor:pointer;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease);}
.r10-tt__cell:hover{color:var(--text-muted);}
.r10-tt__cell--on{background:var(--surface-raised);color:var(--accent-fg);box-shadow:var(--shadow-xs);}
.r10-tt__cell:focus-visible{outline:none;box-shadow:var(--focus-ring);}
.r10-tt--lg .r10-tt__cell{width:30px;height:30px;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tt-css')) {
  const s = document.createElement('style');
  s.id = 'r10-tt-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Light/ink segmented toggle. Uncontrolled by default — reads & writes
 * `data-theme` on `target` (document root). Pass `value`+`onChange` to control.
 */
function ThemeToggle({
  value,
  onChange,
  target,
  size = 'md',
  className = ''
}) {
  const read = () => typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') || 'light' : 'light';
  const [theme, setTheme] = React.useState(value || 'light');
  React.useEffect(() => {
    if (value == null) setTheme(read());
  }, []); // eslint-disable-line
  const cur = value || theme;
  const apply = t => {
    const el = target || (typeof document !== 'undefined' ? document.documentElement : null);
    if (el) el.setAttribute('data-theme', t);
    setTheme(t);
    if (onChange) onChange(t);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: ['r10-tt', size === 'lg' && 'r10-tt--lg', className].filter(Boolean).join(' '),
    role: "group",
    "aria-label": "Color theme"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: ['r10-tt__cell', cur === 'light' && 'r10-tt__cell--on'].filter(Boolean).join(' '),
    "aria-pressed": cur === 'light',
    "aria-label": "Light",
    onClick: () => apply('light')
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "sun",
    size: 15
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: ['r10-tt__cell', cur === 'dark' && 'r10-tt__cell--on'].filter(Boolean).join(' '),
    "aria-pressed": cur === 'dark',
    "aria-label": "Dark",
    onClick: () => apply('dark')
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "moon",
    size: 15
  })));
}
Object.assign(__ds_scope, { ThemeToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ThemeToggle.jsx", error: String((e && e.message) || e) }); }

// components/interactive/Chart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-chart{position:relative;font-family:var(--font-mono);}
.r10-chart svg{display:block;overflow:visible;}
.r10-chart__grid{stroke:var(--border-subtle);stroke-width:1;}
.r10-chart__axis{fill:var(--text-subtle);font-size:10.5px;}
.r10-chart__albl{fill:var(--text-faint);font-size:10px;letter-spacing:.06em;text-transform:uppercase;}
.r10-chart__line{fill:none;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;}
.r10-chart__xh{stroke:var(--border-strong);stroke-dasharray:3 3;}
.r10-chart__tip{position:absolute;pointer-events:none;z-index:2;background:var(--surface-raised);border:1px solid var(--border-strong);
  border-radius:var(--radius-sm);box-shadow:var(--shadow-md);padding:7px 9px;font-size:11px;color:var(--text);white-space:nowrap;transform:translate(-50%,-100%);margin-top:-10px;}
.r10-chart__tip-x{color:var(--text-subtle);margin-bottom:4px;}
.r10-chart__tip-r{display:flex;align-items:center;gap:7px;}
.r10-chart__sw{width:8px;height:8px;border-radius:2px;flex:none;}
.r10-chart__legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:11px;color:var(--text-muted);}
.r10-chart__legend button{display:inline-flex;align-items:center;gap:6px;background:none;border:none;padding:0;font:inherit;color:inherit;cursor:pointer;}
.r10-chart__legend button[aria-pressed="false"]{opacity:.4;}
.r10-bars{display:flex;flex-direction:column;gap:9px;font-family:var(--font-mono);}
.r10-bars__row{display:flex;align-items:center;gap:12px;font-size:12px;cursor:default;}
.r10-bars__label{width:118px;flex:none;text-align:right;color:var(--text-muted);}
.r10-bars__track{flex:1;height:14px;background:var(--surface-sunken);border-radius:3px;overflow:hidden;border:1px solid var(--border-subtle);}
.r10-bars__bar{display:block;height:100%;border-radius:2px;transition:width var(--dur-4) var(--ease),filter var(--dur-2) var(--ease);}
.r10-bars__row:hover .r10-bars__bar{filter:brightness(1.08) saturate(1.2);}
.r10-bars__row:hover .r10-bars__label{color:var(--text);}
.r10-bars__val{width:56px;flex:none;color:var(--text);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-chart-css')) {
  const s = document.createElement('style');
  s.id = 'r10-chart-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const PALETTE = ['var(--accent-line)', 'var(--azure-500)', 'var(--amber-500)', 'var(--red-500)'];
const niceMax = v => {
  const p = Math.pow(10, Math.floor(Math.log10(v || 1)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
};

/**
 * Small interactive chart. `type="line"`: series share x values; hover shows a crosshair
 * + values, legend toggles series. `type="bar"`: horizontal bars from `data`.
 */
function Chart({
  type = 'line',
  series = [],
  data = [],
  height = 220,
  unit = '',
  xLabel,
  yLabel,
  formatX = x => x,
  className = '',
  ...rest
}) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(560);
  const [hover, setHover] = React.useState(null);
  const [off, setOff] = React.useState({});
  React.useEffect(() => {
    if (!ref.current || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  if (type === 'bar') {
    const max = Math.max(...data.map(d => d.v), 0) || 1;
    return /*#__PURE__*/React.createElement("div", _extends({
      className: ['r10-bars', className].filter(Boolean).join(' ')
    }, rest), data.map(d => /*#__PURE__*/React.createElement("div", {
      className: "r10-bars__row",
      key: d.label,
      title: `${d.label}: ${d.v}${unit}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "r10-bars__label"
    }, d.label), /*#__PURE__*/React.createElement("span", {
      className: "r10-bars__track"
    }, /*#__PURE__*/React.createElement("span", {
      className: "r10-bars__bar",
      style: {
        width: `${d.v / max * 100}%`,
        background: d.hl ? 'var(--accent)' : 'var(--border-strong)'
      }
    })), /*#__PURE__*/React.createElement("span", {
      className: "r10-bars__val"
    }, d.v, unit))));
  }
  const P = {
    l: 46,
    r: 14,
    t: 12,
    b: yLabel || xLabel ? 36 : 26
  };
  const vis = series.map((s, i) => ({
    ...s,
    color: s.color || PALETTE[i % PALETTE.length],
    i
  })).filter(s => !off[s.name]);
  const xs = series[0] && series[0].data.map(d => d.x) || [];
  const ymax = niceMax(Math.max(1e-9, ...vis.flatMap(s => s.data.map(d => d.y))));
  const iw = w - P.l - P.r,
    ih = height - P.t - P.b;
  const X = k => P.l + (xs.length < 2 ? iw / 2 : k / (xs.length - 1) * iw);
  const Y = v => P.t + ih - v / ymax * ih;
  const ticks = [0, .25, .5, .75, 1].map(f => f * ymax);
  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    const k = Math.round((e.clientX - r.left - P.l) / iw * (xs.length - 1));
    setHover(k >= 0 && k < xs.length ? k : null);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: ['r10-chart', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: height,
    onMouseMove: onMove,
    onMouseLeave: () => setHover(null)
  }, ticks.map(t => /*#__PURE__*/React.createElement("g", {
    key: t
  }, /*#__PURE__*/React.createElement("line", {
    className: "r10-chart__grid",
    x1: P.l,
    x2: w - P.r,
    y1: Y(t),
    y2: Y(t)
  }), /*#__PURE__*/React.createElement("text", {
    className: "r10-chart__axis",
    x: P.l - 8,
    y: Y(t) + 3.5,
    textAnchor: "end"
  }, +t.toFixed(2)))), xs.map((x, k) => /*#__PURE__*/React.createElement("text", {
    key: k,
    className: "r10-chart__axis",
    x: X(k),
    y: P.t + ih + 16,
    textAnchor: "middle"
  }, formatX(x))), yLabel && /*#__PURE__*/React.createElement("text", {
    className: "r10-chart__albl",
    x: P.l,
    y: height - 2
  }, yLabel, unit ? ` (${unit})` : ''), xLabel && /*#__PURE__*/React.createElement("text", {
    className: "r10-chart__albl",
    x: w - P.r,
    y: height - 2,
    textAnchor: "end"
  }, xLabel), hover != null && /*#__PURE__*/React.createElement("line", {
    className: "r10-chart__xh",
    x1: X(hover),
    x2: X(hover),
    y1: P.t,
    y2: P.t + ih
  }), vis.map(s => /*#__PURE__*/React.createElement("g", {
    key: s.name
  }, /*#__PURE__*/React.createElement("path", {
    className: "r10-chart__line",
    stroke: s.color,
    d: s.data.map((d, k) => (k ? 'L' : 'M') + X(k) + ' ' + Y(d.y)).join(' ')
  }), s.data.map((d, k) => /*#__PURE__*/React.createElement("circle", {
    key: k,
    cx: X(k),
    cy: Y(d.y),
    r: hover === k ? 4.5 : 2.5,
    fill: hover === k ? s.color : 'var(--syn-bg)',
    stroke: s.color,
    strokeWidth: "2"
  }))))), hover != null && vis.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "r10-chart__tip",
    style: {
      left: X(hover),
      top: Math.min(...vis.map(s => Y(s.data[hover].y)))
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-chart__tip-x"
  }, xLabel ? xLabel + ' ' : '', formatX(xs[hover])), vis.map(s => /*#__PURE__*/React.createElement("div", {
    className: "r10-chart__tip-r",
    key: s.name
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-chart__sw",
    style: {
      background: s.color
    }
  }), s.name, ": ", /*#__PURE__*/React.createElement("b", null, s.data[hover].y, unit)))), series.length > 1 && /*#__PURE__*/React.createElement("div", {
    className: "r10-chart__legend"
  }, series.map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: s.name,
    type: "button",
    "aria-pressed": !off[s.name],
    onClick: () => setOff({
      ...off,
      [s.name]: !off[s.name]
    })
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-chart__sw",
    style: {
      background: s.color || PALETTE[i % PALETTE.length]
    }
  }), s.name))));
}
Object.assign(__ds_scope, { Chart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/Chart.jsx", error: String((e && e.message) || e) }); }

// components/interactive/CodeTabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-ctabs{border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-sm);background:var(--syn-bg);}
.r10-ctabs__bar{display:flex;align-items:flex-end;gap:2px;padding:6px 8px 0;background:var(--surface-sunken);border-bottom:1px solid var(--border);overflow-x:auto;}
.r10-ctabs__tab{font-family:var(--font-mono);font-size:12px;padding:7px 12px 8px;border:none;background:transparent;color:var(--text-subtle);
  cursor:pointer;border-radius:var(--radius-sm) var(--radius-sm) 0 0;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap;
  transition:color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-ctabs__tab:hover{color:var(--text);}
.r10-ctabs__tab--on{color:var(--text);background:var(--syn-bg);border-bottom-color:var(--accent);}
.r10-ctabs__sync{margin-left:auto;align-self:center;font-family:var(--font-mono);font-size:10px;color:var(--text-faint);padding:0 6px 6px;white-space:nowrap;}
.r10-ctabs .r10-cb{border:none;border-radius:0;box-shadow:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-ctabs-css')) {
  const s = document.createElement('style');
  s.id = 'r10-ctabs-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const KEY = 'r10-code-lang';
const EVT = 'r10-code-lang';

/**
 * Same snippet in several languages. With `sync` (default), picking a language
 * switches every CodeTabs on the page and is remembered across visits.
 */
function CodeTabs({
  tabs = [],
  sync = true,
  defaultIndex = 0,
  className = '',
  codeProps = {},
  ...rest
}) {
  const initial = () => {
    if (sync) {
      try {
        const l = localStorage.getItem(KEY);
        const i = tabs.findIndex(t => t.label === l);
        if (i >= 0) return i;
      } catch (e) {}
    }
    return defaultIndex;
  };
  const [idx, setIdx] = React.useState(initial);
  React.useEffect(() => {
    if (!sync) return;
    const on = e => {
      const i = tabs.findIndex(t => t.label === e.detail);
      if (i >= 0) setIdx(i);
    };
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, [sync, tabs]);
  const pick = i => {
    setIdx(i);
    if (sync) {
      try {
        localStorage.setItem(KEY, tabs[i].label);
      } catch (e) {}
      window.dispatchEvent(new CustomEvent(EVT, {
        detail: tabs[i].label
      }));
    }
  };
  const t = tabs[idx] || tabs[0] || {};
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-ctabs', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-ctabs__bar",
    role: "tablist"
  }, tabs.map((tb, i) => /*#__PURE__*/React.createElement("button", {
    key: tb.label,
    role: "tab",
    "aria-selected": i === idx,
    type: "button",
    className: 'r10-ctabs__tab' + (i === idx ? ' r10-ctabs__tab--on' : ''),
    onClick: () => pick(i)
  }, tb.label)), sync && /*#__PURE__*/React.createElement("span", {
    className: "r10-ctabs__sync"
  }, "synced across page")), /*#__PURE__*/React.createElement(__ds_scope.CodeBlock, _extends({
    key: t.label,
    code: t.code,
    lang: t.lang || t.label,
    filename: t.filename,
    highlightLines: t.highlightLines
  }, codeProps)));
}
Object.assign(__ds_scope, { CodeTabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/CodeTabs.jsx", error: String((e && e.message) || e) }); }

// components/interactive/Diagram.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-dg{position:relative;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);
  background-image:radial-gradient(var(--border-subtle) 1px,transparent 1px);background-size:16px 16px;padding:18px;overflow-x:auto;}
.r10-dg svg{display:block;margin:0 auto;max-width:100%;height:auto;font-family:var(--font-mono);}
.r10-dg__edge{fill:none;stroke:var(--border-strong);stroke-width:1.5;transition:stroke var(--dur-2) var(--ease),opacity var(--dur-2) var(--ease);}
.r10-dg__elbl{fill:var(--text-subtle);font-size:10px;}
.r10-dg__node rect{fill:var(--surface-raised);stroke:var(--border-strong);stroke-width:1.5;transition:fill var(--dur-2) var(--ease),stroke var(--dur-2) var(--ease),opacity var(--dur-2) var(--ease);}
.r10-dg__node text{fill:var(--text);font-size:12px;transition:opacity var(--dur-2) var(--ease);}
.r10-dg__node .r10-dg__sub{fill:var(--text-subtle);font-size:10px;}
.r10-dg__node--accent rect{fill:var(--accent-wash);stroke:var(--accent-line);}
.r10-dg__node--muted rect{fill:var(--surface-sunken);stroke-dasharray:4 3;}
.r10-dg__node{cursor:pointer;}
.r10-dg--hov .r10-dg__node:not(.r10-dg__node--on) rect,.r10-dg--hov .r10-dg__node:not(.r10-dg__node--on) text{opacity:.35;}
.r10-dg--hov .r10-dg__edge:not(.r10-dg__edge--on){opacity:.25;}
.r10-dg__edge--on{stroke:var(--accent-fg);}
.r10-dg__node--on rect{stroke:var(--accent-fg);}
.r10-dg__cap{position:absolute;left:12px;bottom:8px;font-family:var(--font-mono);font-size:10px;color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-dg-css')) {
  const s = document.createElement('style');
  s.id = 'r10-dg-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Node/edge diagram (mermaid-style), laid out on a grid you specify: each node has
 * a column `x` and row `y`. Hovering a node highlights its neighbours and edges.
 */
function Diagram({
  nodes = [],
  edges = [],
  colW = 150,
  rowH = 86,
  nodeH = 40,
  hint = 'hover a node',
  className = '',
  ...rest
}) {
  const [hov, setHov] = React.useState(null);
  const W = n => Math.max(64, Math.max(n.label.length, (n.sub || '').length) * 7.4 + 26);
  const pos = Object.fromEntries(nodes.map(n => [n.id, {
    cx: n.x * colW + colW / 2,
    cy: n.y * rowH + nodeH / 2 + 4,
    w: W(n)
  }]));
  const maxX = Math.max(...nodes.map(n => n.x), 0) + 1,
    maxY = Math.max(...nodes.map(n => n.y), 0) + 1;
  const vw = maxX * colW,
    vh = (maxY - 1) * rowH + nodeH + 8;
  const near = new Set();
  if (hov) {
    near.add(hov);
    edges.forEach(e => {
      if (e.from === hov) near.add(e.to);
      if (e.to === hov) near.add(e.from);
    });
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-dg', hov && 'r10-dg--hov', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${vw} ${vh}`,
    width: vw
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("marker", {
    id: "r10-dg-arr",
    viewBox: "0 0 10 10",
    refX: "9",
    refY: "5",
    markerWidth: "7",
    markerHeight: "7",
    orient: "auto-start-reverse"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 0L10 5L0 10z",
    fill: "var(--border-strong)"
  }))), edges.map((e, i) => {
    const a = pos[e.from],
      b = pos[e.to];
    if (!a || !b) return null;
    const vert = Math.abs(b.cy - a.cy) > Math.abs(b.cx - a.cx) * 0.4;
    const on = hov && (e.from === hov || e.to === hov);
    let d, lx, ly;
    if (vert) {
      const y1 = a.cy + (b.cy > a.cy ? nodeH / 2 : -nodeH / 2),
        y2 = b.cy + (b.cy > a.cy ? -nodeH / 2 : nodeH / 2);
      const my = (y1 + y2) / 2;
      d = `M${a.cx} ${y1}C${a.cx} ${my} ${b.cx} ${my} ${b.cx} ${y2}`;
      lx = (a.cx + b.cx) / 2 + 6;
      ly = my;
    } else {
      const x1 = a.cx + (b.cx > a.cx ? a.w / 2 : -a.w / 2),
        x2 = b.cx + (b.cx > a.cx ? -b.w / 2 : b.w / 2);
      const mx = (x1 + x2) / 2;
      d = `M${x1} ${a.cy}C${mx} ${a.cy} ${mx} ${b.cy} ${x2} ${b.cy}`;
      lx = mx;
      ly = (a.cy + b.cy) / 2 - 6;
    }
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("path", {
      className: 'r10-dg__edge' + (on ? ' r10-dg__edge--on' : ''),
      d: d,
      markerEnd: e.dir === 'none' ? undefined : 'url(#r10-dg-arr)',
      strokeDasharray: e.dashed ? '4 4' : undefined
    }), e.label && /*#__PURE__*/React.createElement("text", {
      className: "r10-dg__elbl",
      x: lx,
      y: ly,
      textAnchor: vert ? 'start' : 'middle'
    }, e.label));
  }), nodes.map(n => {
    const p = pos[n.id];
    return /*#__PURE__*/React.createElement("g", {
      key: n.id,
      className: ['r10-dg__node', n.tone && 'r10-dg__node--' + n.tone, near.has(n.id) && 'r10-dg__node--on'].filter(Boolean).join(' '),
      onMouseEnter: () => setHov(n.id),
      onMouseLeave: () => setHov(null),
      tabIndex: 0,
      onFocus: () => setHov(n.id),
      onBlur: () => setHov(null)
    }, /*#__PURE__*/React.createElement("rect", {
      x: p.cx - p.w / 2,
      y: p.cy - nodeH / 2,
      width: p.w,
      height: nodeH,
      rx: n.shape === 'pill' ? nodeH / 2 : 6
    }), /*#__PURE__*/React.createElement("text", {
      x: p.cx,
      y: n.sub ? p.cy - 2 : p.cy + 4,
      textAnchor: "middle"
    }, n.label), n.sub && /*#__PURE__*/React.createElement("text", {
      className: "r10-dg__sub",
      x: p.cx,
      y: p.cy + 12,
      textAnchor: "middle"
    }, n.sub));
  })), hint && /*#__PURE__*/React.createElement("span", {
    className: "r10-dg__cap"
  }, hint));
}
Object.assign(__ds_scope, { Diagram });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/Diagram.jsx", error: String((e && e.message) || e) }); }

// components/interactive/DiffView.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  const s = document.createElement('style');
  s.id = 'r10-diff-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Line diff via LCS → [{type:'eq'|'add'|'del', a?, b?, text}] with 1-based line numbers. */
function diffLines(before, after) {
  const A = before.replace(/\n$/, '').split('\n'),
    B = after.replace(/\n$/, '').split('\n');
  const n = A.length,
    m = B.length;
  const dp = Array.from({
    length: n + 1
  }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = [];
  let i = 0,
    j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      out.push({
        type: 'eq',
        a: i + 1,
        b: j + 1,
        text: A[i]
      });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({
        type: 'del',
        a: i + 1,
        text: A[i]
      });
      i++;
    } else {
      out.push({
        type: 'add',
        b: j + 1,
        text: B[j]
      });
      j++;
    }
  }
  while (i < n) {
    out.push({
      type: 'del',
      a: i + 1,
      text: A[i]
    });
    i++;
  }
  while (j < m) {
    out.push({
      type: 'add',
      b: j + 1,
      text: B[j]
    });
    j++;
  }
  return out;
}
const SIG = {
  eq: ' ',
  add: '+',
  del: '−'
};

/** Before/after code diff with unified and side-by-side modes. */
function DiffView({
  before = '',
  after = '',
  filename,
  lang = 'text',
  mode: modeProp = 'unified',
  className = '',
  ...rest
}) {
  const [mode, setMode] = React.useState(modeProp);
  const rows = React.useMemo(() => diffLines(before, after), [before, after]);
  const adds = rows.filter(r => r.type === 'add').length,
    dels = rows.filter(r => r.type === 'del').length;
  const Row = ({
    r,
    n,
    side
  }) => /*#__PURE__*/React.createElement("div", {
    className: 'r10-diff__row' + (r ? r.type !== 'eq' ? ' r10-diff__row--' + r.type : '' : ' r10-diff__row--empty')
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__n"
  }, n || ''), /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__sig"
  }, r ? SIG[r.type] : ''), /*#__PURE__*/React.createElement("span", {
    dangerouslySetInnerHTML: {
      __html: r ? __ds_scope.highlightLine(r.text, lang) : ''
    }
  }));
  let split = null;
  if (mode === 'split') {
    const L = [],
      R = [];
    for (let k = 0; k < rows.length;) {
      if (rows[k].type === 'eq') {
        L.push(rows[k]);
        R.push(rows[k]);
        k++;
        continue;
      }
      const d = [],
        a = [];
      while (k < rows.length && rows[k].type === 'del') d.push(rows[k++]);
      while (k < rows.length && rows[k].type === 'add') a.push(rows[k++]);
      for (let q = 0; q < Math.max(d.length, a.length); q++) {
        L.push(d[q] || null);
        R.push(a[q] || null);
      }
    }
    split = {
      L,
      R
    };
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-diff', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-diff__bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__file"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "git-diff",
    size: 14
  }), filename), /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__add"
  }, "+", adds), /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__del"
  }, "\u2212", dels)), /*#__PURE__*/React.createElement("span", {
    className: "r10-diff__sp"
  }), /*#__PURE__*/React.createElement("div", {
    className: "r10-diff__modes"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: 'r10-diff__mode' + (mode === 'unified' ? ' r10-diff__mode--on' : ''),
    onClick: () => setMode('unified')
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "rows",
    size: 12
  }), "unified"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: 'r10-diff__mode' + (mode === 'split' ? ' r10-diff__mode--on' : ''),
    onClick: () => setMode('split')
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "columns",
    size: 12
  }), "split"))), /*#__PURE__*/React.createElement("div", {
    className: "r10-diff__body"
  }, mode === 'unified' ? rows.map((r, i) => /*#__PURE__*/React.createElement(Row, {
    key: i,
    r: r,
    n: r.type === 'del' ? r.a : r.b
  })) : /*#__PURE__*/React.createElement("div", {
    className: "r10-diff__split"
  }, /*#__PURE__*/React.createElement("div", null, split.L.map((r, i) => /*#__PURE__*/React.createElement(Row, {
    key: i,
    r: r,
    n: r && r.a
  }))), /*#__PURE__*/React.createElement("div", null, split.R.map((r, i) => /*#__PURE__*/React.createElement(Row, {
    key: i,
    r: r,
    n: r && r.b
  }))))));
}
Object.assign(__ds_scope, { diffLines, DiffView });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/DiffView.jsx", error: String((e && e.message) || e) }); }

// components/interactive/Playground.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-pg{border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;background:var(--syn-bg);box-shadow:var(--shadow-sm);font-family:var(--font-mono);}
.r10-pg__bar{display:flex;align-items:center;gap:8px;height:40px;padding:0 8px 0 13px;background:var(--surface-sunken);border-bottom:1px solid var(--border);}
.r10-pg__title{font-size:12px;color:var(--text-muted);font-weight:500;display:flex;align-items:center;gap:7px;}
.r10-pg__live{font-size:9.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--accent-text);background:var(--accent);padding:2px 6px;border-radius:var(--radius-xs);font-weight:700;}
.r10-pg__sp{flex:1;}
.r10-pg__langs{display:flex;border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;}
.r10-pg__lang{font-family:var(--font-mono);font-size:11px;padding:4px 9px;border:none;background:transparent;color:var(--text-subtle);cursor:pointer;}
.r10-pg__lang--on{background:var(--surface);color:var(--text);}
.r10-pg__btn{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:1px solid var(--border);border-radius:var(--radius-sm);
  background:transparent;color:var(--text-muted);font-family:var(--font-mono);font-size:12px;cursor:pointer;}
.r10-pg__btn:hover{color:var(--text);background:var(--surface-inset);}
.r10-pg__btn--run{background:var(--accent);border-color:var(--accent);color:var(--accent-text);font-weight:600;}
.r10-pg__btn--run:hover{background:var(--accent-hover);color:var(--accent-text);}
.r10-pg__ed{position:relative;font-size:13px;line-height:1.6;}
.r10-pg__ed pre,.r10-pg__ed textarea{margin:0;padding:13px 16px 13px 60px;font:inherit;white-space:pre;tab-size:2;overflow:hidden;box-sizing:border-box;width:100%;}
.r10-pg__ed pre{color:var(--syn-text);pointer-events:none;}
.r10-pg__ed textarea{position:absolute;inset:0;resize:none;border:none;outline:none;background:transparent;color:transparent;caret-color:var(--accent-fg);overflow:hidden;}
.r10-pg__ed textarea::selection{background:color-mix(in srgb,var(--azure-500) 28%,transparent);color:transparent;}
.r10-pg__gut{position:absolute;left:0;top:0;bottom:0;width:46px;padding-top:13px;text-align:right;color:var(--syn-gutter);font-size:12.5px;user-select:none;pointer-events:none;}
.r10-pg__gut div{padding-right:4px}
.r10-pg__ed .tk-com{color:var(--syn-comment);font-style:italic;}.r10-pg__ed .tk-kw{color:var(--syn-keyword);}.r10-pg__ed .tk-str{color:var(--syn-string);}
.r10-pg__ed .tk-num{color:var(--syn-number);}.r10-pg__ed .tk-fn{color:var(--syn-function);}.r10-pg__ed .tk-cls{color:var(--syn-class);}.r10-pg__ed .tk-punct{color:var(--syn-punct);}
.r10-pg__out{border-top:1px solid var(--border);background:var(--surface-sunken);}
.r10-pg__out-h{display:flex;align-items:center;gap:8px;padding:7px 13px;font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);}
.r10-pg__out-h span:last-child{margin-left:auto;text-transform:none;letter-spacing:0;color:var(--text-faint);}
.r10-pg__out-b{padding:0 13px 12px;font-size:12.5px;line-height:1.6;max-height:180px;overflow:auto;}
.r10-pg__ln{display:flex;gap:8px;color:var(--text);white-space:pre-wrap;}
.r10-pg__ln::before{content:"›";color:var(--text-faint);}
.r10-pg__ln--err{color:var(--danger);}
.r10-pg__ln--idle{color:var(--text-faint);}
.r10-pg__ln--idle::before{content:"";}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-pg-css')) {
  const s = document.createElement('style');
  s.id = 'r10-pg-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Naive TS → JS: drops interfaces/type aliases, annotations, generics and `as` casts. Demo-grade only. */
function stripTypes(src) {
  return src.replace(/^\s*(export\s+)?interface\s+\w+[^{]*\{[\s\S]*?^\s*\}\s*$/gm, '').replace(/^\s*(export\s+)?type\s+\w+[^=]*=[^;]*;?\s*$/gm, '').replace(/\s+as\s+[A-Za-z_][\w<>\[\]|, ]*/g, '').replace(/(\bfunction\s+\w+|\w+\s*=\s*)<[^>()]*>(?=\s*\()/g, '$1').replace(/\)\s*:\s*[A-Za-z_][\w<>\[\]|, .]*(?=\s*(\{|=>))/g, ')').replace(/([\w$\]])\??\s*:\s*(?:readonly\s+)?[A-Za-z_][\w.]*(?:<[^>]*>)?(?:\[\])*(?:\s*\|\s*[A-Za-z_][\w.]*(?:\[\])*)*(?=\s*[,)=;\n])/g, '$1');
}
const fmt = v => {
  if (typeof v === 'string') return v;
  try {
    return JSON.stringify(v);
  } catch (e) {
    return String(v);
  }
};

/** Editable, runnable JS/TS snippet with captured console output. ⌘/Ctrl+Enter runs. */
function Playground({
  code = '',
  lang = 'ts',
  languages,
  title = 'playground',
  autoRun = false,
  className = '',
  ...rest
}) {
  const sources = languages || {
    [lang]: code
  };
  const langKeys = Object.keys(sources);
  const [cur, setCur] = React.useState(langKeys.includes(lang) ? lang : langKeys[0]);
  const [srcs, setSrcs] = React.useState(sources);
  const [out, setOut] = React.useState(null);
  const [ms, setMs] = React.useState(null);
  const src = srcs[cur] || '';
  const run = () => {
    const logs = [];
    const push = kind => (...a) => logs.push({
      kind,
      text: a.map(fmt).join(' ')
    });
    const t0 = performance.now();
    try {
      const js = cur === 'ts' ? stripTypes(src) : src;
      new Function('console', js)({
        log: push('log'),
        info: push('log'),
        warn: push('log'),
        error: push('err')
      });
    } catch (e) {
      logs.push({
        kind: 'err',
        text: String(e && e.message || e)
      });
    }
    setMs((performance.now() - t0).toFixed(1));
    setOut(logs.length ? logs : [{
      kind: 'idle',
      text: '(no output)'
    }]);
  };
  React.useEffect(() => {
    if (autoRun) run();
  }, []); // eslint-disable-line
  const onKey = e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.target,
        s = ta.selectionStart,
        en = ta.selectionEnd;
      const v = src.slice(0, s) + '  ' + src.slice(en);
      setSrcs({
        ...srcs,
        [cur]: v
      });
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = s + 2;
      });
    }
  };
  const lines = src.split('\n');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-pg', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-pg__title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-pg__live"
  }, "live"), title), /*#__PURE__*/React.createElement("span", {
    className: "r10-pg__sp"
  }), langKeys.length > 1 && /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__langs"
  }, langKeys.map(k => /*#__PURE__*/React.createElement("button", {
    key: k,
    type: "button",
    className: 'r10-pg__lang' + (k === cur ? ' r10-pg__lang--on' : ''),
    onClick: () => setCur(k)
  }, k))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-pg__btn",
    onClick: () => {
      setSrcs(sources);
      setOut(null);
    },
    title: "Reset"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "refresh",
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-pg__btn r10-pg__btn--run",
    onClick: run,
    title: "Run (\u2318\u21B5)"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "play",
    size: 12
  }), "run")), /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__ed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__gut",
    "aria-hidden": "true"
  }, lines.map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, i + 1))), /*#__PURE__*/React.createElement("pre", {
    "aria-hidden": "true",
    dangerouslySetInnerHTML: {
      __html: lines.map(l => __ds_scope.highlightLine(l, cur)).join('\n') + '\n'
    }
  }), /*#__PURE__*/React.createElement("textarea", {
    spellCheck: false,
    value: src,
    onChange: e => setSrcs({
      ...srcs,
      [cur]: e.target.value
    }),
    onKeyDown: onKey,
    "aria-label": "Code editor"
  })), /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__out"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__out-h"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "terminal",
    size: 12
  }), /*#__PURE__*/React.createElement("span", null, "console"), /*#__PURE__*/React.createElement("span", null, ms != null ? ms + ' ms' : '⌘↵ to run')), /*#__PURE__*/React.createElement("div", {
    className: "r10-pg__out-b"
  }, (out || [{
    kind: 'idle',
    text: 'press run to execute in your browser'
  }]).map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: 'r10-pg__ln' + (l.kind === 'err' ? ' r10-pg__ln--err' : l.kind === 'idle' ? ' r10-pg__ln--idle' : '')
  }, l.text)))));
}
Object.assign(__ds_scope, { stripTypes, Playground });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/Playground.jsx", error: String((e && e.message) || e) }); }

// components/interactive/Poll.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-poll{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);padding:14px 16px 12px;}
.r10-poll--compact{padding:11px 12px 9px;background:var(--surface-sunken);}
.r10-poll__h{display:flex;align-items:center;gap:7px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);margin-bottom:6px;}
.r10-poll__q{font-family:var(--font-display);font-weight:600;font-size:15.5px;line-height:1.35;color:var(--text);margin-bottom:11px;}
.r10-poll--compact .r10-poll__q{font-size:14px;margin-bottom:9px;}
.r10-poll__opts{display:flex;flex-direction:column;gap:6px;}
.r10-poll__o{position:relative;display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:8px 11px;border:1px solid var(--border);
  border-radius:var(--radius-sm);background:var(--surface);color:var(--text);font-family:var(--font-sans);font-size:13.5px;cursor:pointer;overflow:hidden;
  transition:border-color var(--dur-2) var(--ease);}
.r10-poll__o:hover{border-color:var(--border-strong);}
.r10-poll__fill{position:absolute;left:0;top:0;bottom:0;background:var(--surface-sunken);transition:width var(--dur-4) var(--ease);z-index:0;}
.r10-poll__o--mine{border-color:var(--accent-line);}
.r10-poll__o--mine .r10-poll__fill{background:var(--accent-wash);}
.r10-poll__o--lead .r10-poll__l{font-weight:600;}
.r10-poll__mk{position:relative;z-index:1;flex:none;width:16px;height:16px;border:1.5px solid var(--border-strong);border-radius:999px;display:inline-flex;align-items:center;justify-content:center;color:var(--accent-text);}
.r10-poll__mk--sq{border-radius:4px;}
.r10-poll__o--mine .r10-poll__mk{background:var(--accent);border-color:var(--accent);}
.r10-poll__l{position:relative;z-index:1;flex:1;}
.r10-poll__pc{position:relative;z-index:1;font-family:var(--font-mono);font-size:12px;color:var(--text-muted);}
.r10-poll__f{display:flex;gap:10px;align-items:center;margin-top:10px;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-poll__f button{background:none;border:none;padding:0;font:inherit;color:var(--text-subtle);cursor:pointer;text-decoration:underline;text-underline-offset:2px;}
.r10-poll__f button:hover{color:var(--text)}
.r10-poll__f span:last-child{margin-left:auto;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-poll-css')) {
  const s = document.createElement('style');
  s.id = 'r10-poll-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Reader poll for posts or comments. Results show after voting; vote can be changed. */
function Poll({
  question,
  options = [],
  multi = false,
  closes,
  compact = false,
  defaultVote,
  onVote,
  className = '',
  ...rest
}) {
  const [mine, setMine] = React.useState(defaultVote != null ? [].concat(defaultVote) : []);
  const voted = mine.length > 0;
  const counts = options.map((o, i) => (o.votes || 0) + (mine.includes(i) ? 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0);
  const lead = Math.max(...counts);
  const toggle = i => {
    const next = multi ? mine.includes(i) ? mine.filter(x => x !== i) : [...mine, i] : mine[0] === i ? [] : [i];
    setMine(next);
    onVote && onVote(next);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-poll', compact && 'r10-poll--compact', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-poll__h"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chart-bar",
    size: 12
  }), "poll", multi ? ' · pick any' : ''), /*#__PURE__*/React.createElement("div", {
    className: "r10-poll__q"
  }, question), /*#__PURE__*/React.createElement("div", {
    className: "r10-poll__opts",
    role: multi ? 'group' : 'radiogroup'
  }, options.map((o, i) => {
    const pc = total ? Math.round(counts[i] / total * 100) : 0;
    const on = mine.includes(i);
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      role: multi ? 'checkbox' : 'radio',
      "aria-checked": on,
      onClick: () => toggle(i),
      className: ['r10-poll__o', on && 'r10-poll__o--mine', voted && counts[i] === lead && 'r10-poll__o--lead'].filter(Boolean).join(' ')
    }, /*#__PURE__*/React.createElement("span", {
      className: "r10-poll__fill",
      style: {
        width: voted ? pc + '%' : 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: 'r10-poll__mk' + (multi ? ' r10-poll__mk--sq' : '')
    }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "check",
      size: 11,
      strokeWidth: 3
    })), /*#__PURE__*/React.createElement("span", {
      className: "r10-poll__l"
    }, o.label), voted && /*#__PURE__*/React.createElement("span", {
      className: "r10-poll__pc"
    }, pc, "%"));
  })), /*#__PURE__*/React.createElement("div", {
    className: "r10-poll__f"
  }, /*#__PURE__*/React.createElement("span", null, total, " ", total === 1 ? 'vote' : 'votes'), voted && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setMine([]);
      onVote && onVote([]);
    }
  }, "retract"), closes && /*#__PURE__*/React.createElement("span", null, closes)));
}
Object.assign(__ds_scope, { Poll });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/Poll.jsx", error: String((e && e.message) || e) }); }

// components/feedback/CommentThread.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The 8 reactions GitHub supports, each mapped to a consistent stroke icon.
 * In production these correspond to `react-icons/tb` components.
 */
const GH_REACTIONS = [{
  type: '+1',
  icon: 'thumb-up',
  label: 'Thumbs up'
}, {
  type: '-1',
  icon: 'thumb-down',
  label: 'Thumbs down'
}, {
  type: 'laugh',
  icon: 'mood-smile',
  label: 'Laugh'
}, {
  type: 'hooray',
  icon: 'confetti',
  label: 'Hooray'
}, {
  type: 'confused',
  icon: 'mood-confused',
  label: 'Confused'
}, {
  type: 'heart',
  icon: 'heart',
  label: 'Heart'
}, {
  type: 'rocket',
  icon: 'rocket',
  label: 'Rocket'
}, {
  type: 'eyes',
  icon: 'eye',
  label: 'Eyes'
}];
const REACTION_BY_TYPE = Object.fromEntries(GH_REACTIONS.map(r => [r.type, r]));
const CSS = `
.r10-comments{font-family:var(--font-sans);}
.r10-comments__head{display:flex;align-items:center;gap:9px;padding-bottom:14px;
  border-bottom:1px solid var(--border);margin-bottom:18px;color:var(--text);}
.r10-comments__count{font-family:var(--font-display);font-weight:600;font-size:16px;}
.r10-comments__by{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-comments__by a{color:var(--accent-fg);text-decoration:none;}
.r10-comments__list{list-style:none;margin:0 0 20px;padding:0;display:flex;flex-direction:column;gap:18px;}
.r10-comment-item{list-style:none;}
.r10-comment{display:flex;gap:12px;}
.r10-comment__bubble{flex:1;min-width:0;border:1px solid var(--border);border-radius:var(--radius-md);
  background:var(--surface);overflow:hidden;}
.r10-comment__meta{display:flex;align-items:center;gap:8px;padding:9px 14px;background:var(--surface-sunken);
  border-bottom:1px solid var(--border);font-size:13px;}
.r10-comment__author{font-weight:600;color:var(--text);}
.r10-comment__tag{font-family:var(--font-mono);font-size:9px;text-transform:uppercase;letter-spacing:.1em;
  color:var(--accent-fg);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);
  padding:1px 5px;border-radius:var(--radius-xs);}
.r10-comment__tag--op{color:var(--info);border-color:color-mix(in srgb,var(--info) 40%,transparent);}
.r10-comment__time{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-comment__body{padding:13px 14px;font-size:14.5px;line-height:1.6;color:var(--text);}
.r10-comment__body code{font-family:var(--font-mono);font-size:.85em;background:var(--surface-sunken);
  padding:.1em .35em;border-radius:var(--radius-xs);color:var(--accent-fg);}
.r10-comment__foot{display:flex;align-items:center;gap:6px;padding:0 12px 11px 14px;flex-wrap:wrap;}
.r10-comment__reacts{display:flex;gap:6px;flex-wrap:wrap;}
.r10-comment__reply-btn{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;font-size:12px;
  margin-left:auto;border:1px solid transparent;border-radius:var(--radius-full);background:transparent;
  color:var(--text-subtle);cursor:pointer;font-family:var(--font-mono);
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-comment__reply-btn:hover{background:var(--surface-sunken);color:var(--text);}
.r10-react{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 9px;font-size:12px;
  border:1px solid var(--border);border-radius:var(--radius-full);background:var(--surface-sunken);
  color:var(--text-muted);cursor:pointer;font-family:var(--font-mono);
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-react .r10-icon{color:var(--text-subtle);}
.r10-react:hover{border-color:var(--accent);background:var(--accent-wash);color:var(--text);}
.r10-react:hover .r10-icon{color:var(--accent-fg);}
.r10-react--on{border-color:var(--accent);background:var(--accent-wash);color:var(--accent-fg);}
.r10-react--on .r10-icon{color:var(--accent-fg);}
.r10-react--add{color:var(--text-faint);padding:0 9px;}
.r10-react-add-wrap{position:relative;display:inline-flex;}
.r10-react-picker{position:absolute;left:0;bottom:calc(100% + 7px);z-index:var(--z-overlay);display:flex;gap:2px;
  padding:5px;background:var(--surface-raised);border:1px solid var(--border-strong);border-radius:var(--radius-full);
  box-shadow:var(--shadow-md);animation:r10-react-pop var(--dur-2) var(--ease);}
@keyframes r10-react-pop{from{opacity:0;transform:translateY(4px) scale(.96)}to{opacity:1;transform:none}}
.r10-react-pick{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border:none;
  background:transparent;border-radius:var(--radius-full);cursor:pointer;color:var(--text-muted);
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease);}
.r10-react-pick:hover{background:var(--accent-wash);color:var(--accent-fg);transform:scale(1.15);}
.r10-comments__sublist{list-style:none;margin:12px 0 0 17px;padding:14px 0 0 24px;display:flex;
  flex-direction:column;gap:14px;border-left:2px solid var(--border);}
.r10-comments__sublist > li{list-style:none;}
.r10-comment--reply .r10-comment__body{padding:11px 14px;font-size:14px;}
.r10-reply-compose{display:flex;gap:10px;align-items:center;}
.r10-reply-compose__box{flex:1;display:flex;gap:8px;align-items:center;border:1px solid var(--border-strong);
  border-radius:var(--radius-md);background:var(--surface);padding:5px 5px 5px 12px;}
.r10-reply-compose__input{flex:1;border:none;outline:none;background:transparent;font-family:var(--font-sans);
  font-size:13.5px;color:var(--text);}
.r10-reply-compose__input::placeholder{color:var(--text-faint);}
.r10-composer{border:1px solid var(--border-strong);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;}
.r10-composer__tabs{display:flex;gap:2px;padding:8px 8px 0;border-bottom:1px solid var(--border);background:var(--surface-sunken);}
.r10-composer__tab{font-family:var(--font-mono);font-size:12px;padding:7px 12px;border:none;background:transparent;
  color:var(--text-subtle);cursor:pointer;border-radius:var(--radius-sm) var(--radius-sm) 0 0;border-bottom:2px solid transparent;margin-bottom:-1px;}
.r10-composer__tab--on{color:var(--text);background:var(--surface);border-bottom-color:var(--accent);}
.r10-composer__area{width:100%;border:none;outline:none;resize:vertical;min-height:84px;padding:13px 14px;
  font-family:var(--font-sans);font-size:14.5px;line-height:1.6;color:var(--text);background:var(--surface);box-sizing:border-box;}
.r10-composer__area::placeholder{color:var(--text-faint);}
.r10-composer__foot{display:flex;align-items:center;gap:12px;padding:10px 12px;border-top:1px solid var(--border);background:var(--surface-sunken);}
.r10-comment__anc{padding:12px 14px 0;}
.r10-comment__poll{padding:0 14px 12px;}
.r10-composer__quote{padding:12px 12px 0;background:var(--surface);}
.r10-composer--hl{box-shadow:0 0 0 3px var(--accent-wash);border-color:var(--accent-line);transition:box-shadow var(--dur-3) var(--ease);}
.r10-comment-item--new > .r10-comment .r10-comment__bubble{animation:r10-cnew 1.6s var(--ease);}
@keyframes r10-cnew{0%{box-shadow:0 0 0 3px var(--accent)}100%{box-shadow:0 0 0 0 transparent}}
.r10-composer__md{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-composer__foot .r10-composer__spacer{margin-left:auto;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-comments-css')) {
  const s = document.createElement('style');
  s.id = 'r10-comments-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function countAll(comments) {
  return comments.reduce((a, c) => a + 1 + (c.replies && c.replies.length || 0), 0);
}

/**
 * giscus-style comment thread (mock). `comments`: [{author, avatar?, time, body,
 * isAuthor?, op?, reactions?:[{type,count,mine?}], replies?:[...]}].
 * `type` is a GitHub reaction key ('+1' '-1' 'laugh' 'hooray' 'confused' 'heart'
 * 'rocket' 'eyes'). `replies` nests one level (threaded).
 */
function CommentThread({
  comments = [],
  count,
  repo = 'romeosarkar10x/lab',
  signedIn = false,
  quote,
  onClearQuote,
  onSubmit,
  onAnchorClick,
  composerRef,
  composerHighlight = false,
  placeholder,
  className = '',
  ...rest
}) {
  const [draft, setDraft] = React.useState('');
  const submit = () => {
    if (!draft.trim() && !quote) return;
    onSubmit && onSubmit(draft.trim(), quote);
    setDraft('');
  };
  const [tab, setTab] = React.useState('write');
  const [pickerFor, setPickerFor] = React.useState(null);
  const [replyFor, setReplyFor] = React.useState(null);
  const total = count != null ? count : countAll(comments);
  const reacts = (c, key) => /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__reacts"
  }, (c.reactions || []).map((r, ri) => {
    const meta = REACTION_BY_TYPE[r.type] || REACTION_BY_TYPE.heart;
    return /*#__PURE__*/React.createElement("button", {
      className: ['r10-react', r.mine && 'r10-react--on'].filter(Boolean).join(' '),
      key: ri,
      type: "button",
      title: meta.label
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: meta.icon,
      size: 14
    }), r.count);
  }), /*#__PURE__*/React.createElement("div", {
    className: "r10-react-add-wrap"
  }, /*#__PURE__*/React.createElement("button", {
    className: "r10-react r10-react--add",
    type: "button",
    "aria-label": "Add reaction",
    "aria-expanded": pickerFor === key,
    onClick: () => setPickerFor(pickerFor === key ? null : key)
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "mood-smile",
    size: 16
  })), pickerFor === key && /*#__PURE__*/React.createElement("div", {
    className: "r10-react-picker",
    role: "menu"
  }, GH_REACTIONS.map(r => /*#__PURE__*/React.createElement("button", {
    key: r.type,
    className: "r10-react-pick",
    type: "button",
    title: r.label,
    "aria-label": r.label,
    onClick: () => setPickerFor(null)
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: r.icon,
    size: 18
  }))))));
  const renderComment = (c, key, isReply) => /*#__PURE__*/React.createElement("div", {
    className: 'r10-comment' + (isReply ? ' r10-comment--reply' : '')
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: c.author,
    src: c.avatar,
    size: isReply ? 28 : 36,
    ring: c.isAuthor
  }), /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__bubble"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-comment__author"
  }, c.author), c.isAuthor && /*#__PURE__*/React.createElement("span", {
    className: "r10-comment__tag"
  }, "author"), c.op && /*#__PURE__*/React.createElement("span", {
    className: "r10-comment__tag r10-comment__tag--op"
  }, "op"), /*#__PURE__*/React.createElement("span", {
    className: "r10-comment__time"
  }, c.time)), c.anchor && /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__anc"
  }, /*#__PURE__*/React.createElement(__ds_scope.AnchorChip, {
    kind: c.anchor.kind,
    label: c.anchor.label,
    quote: c.anchor.quote,
    onClick: onAnchorClick ? () => onAnchorClick(c.anchor) : undefined
  })), /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__body",
    dangerouslySetInnerHTML: typeof c.body === 'string' ? {
      __html: c.body
    } : undefined
  }, typeof c.body === 'string' ? undefined : c.body), c.poll && /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__poll"
  }, /*#__PURE__*/React.createElement(__ds_scope.Poll, _extends({
    compact: true
  }, c.poll))), /*#__PURE__*/React.createElement("div", {
    className: "r10-comment__foot"
  }, reacts(c, key), !isReply && /*#__PURE__*/React.createElement("button", {
    className: "r10-comment__reply-btn",
    type: "button",
    "aria-expanded": replyFor === key,
    onClick: () => setReplyFor(replyFor === key ? null : key)
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "corner-down-left",
    size: 14
  }), "reply"))));
  return /*#__PURE__*/React.createElement("section", _extends({
    className: ['r10-comments', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-comments__head"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "message-square",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-comments__count"
  }, total, " ", total === 1 ? 'comment' : 'comments'), /*#__PURE__*/React.createElement("span", {
    className: "r10-comments__by"
  }, "via ", /*#__PURE__*/React.createElement("a", {
    href: `https://github.com/${repo}/discussions`
  }, "giscus"))), /*#__PURE__*/React.createElement("ul", {
    className: "r10-comments__list"
  }, comments.map((c, i) => {
    const hasReplies = c.replies && c.replies.length > 0;
    const open = replyFor === String(i);
    return /*#__PURE__*/React.createElement("li", {
      className: 'r10-comment-item' + (c.isNew ? ' r10-comment-item--new' : ''),
      key: c.id || i
    }, renderComment(c, String(i), false), (hasReplies || open) && /*#__PURE__*/React.createElement("ul", {
      className: "r10-comments__sublist"
    }, (c.replies || []).map((r, ri) => /*#__PURE__*/React.createElement("li", {
      key: ri
    }, renderComment(r, i + '-' + ri, true))), open && /*#__PURE__*/React.createElement("li", {
      className: "r10-reply-compose"
    }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
      name: "you",
      size: 28
    }), /*#__PURE__*/React.createElement("div", {
      className: "r10-reply-compose__box"
    }, /*#__PURE__*/React.createElement("input", {
      className: "r10-reply-compose__input",
      placeholder: `reply to ${c.author}…`,
      autoFocus: true
    }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
      variant: "primary",
      size: "sm"
    }, "reply")))));
  })), /*#__PURE__*/React.createElement("div", {
    className: 'r10-composer' + (composerHighlight ? ' r10-composer--hl' : ''),
    ref: composerRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-composer__tabs"
  }, /*#__PURE__*/React.createElement("button", {
    className: ['r10-composer__tab', tab === 'write' && 'r10-composer__tab--on'].filter(Boolean).join(' '),
    onClick: () => setTab('write')
  }, "Write"), /*#__PURE__*/React.createElement("button", {
    className: ['r10-composer__tab', tab === 'preview' && 'r10-composer__tab--on'].filter(Boolean).join(' '),
    onClick: () => setTab('preview')
  }, "Preview")), quote && /*#__PURE__*/React.createElement("div", {
    className: "r10-composer__quote"
  }, /*#__PURE__*/React.createElement(__ds_scope.AnchorChip, {
    kind: quote.kind,
    label: quote.label,
    quote: quote.quote,
    onRemove: onClearQuote
  })), /*#__PURE__*/React.createElement("textarea", {
    className: "r10-composer__area",
    value: draft,
    onChange: e => setDraft(e.target.value),
    onKeyDown: e => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit();
    },
    placeholder: placeholder || (quote ? 'say something about this…' : 'write a comment… signed in with your GitHub account')
  }), /*#__PURE__*/React.createElement("div", {
    className: "r10-composer__foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-composer__md"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "hash",
    size: 13
  }), "styled with markdown"), /*#__PURE__*/React.createElement("span", {
    className: "r10-composer__spacer"
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: signedIn ? 'primary' : 'secondary',
    leadingIcon: signedIn ? undefined : 'github',
    size: "sm",
    onClick: signedIn ? submit : undefined
  }, signedIn ? 'Comment' : 'Sign in with GitHub'))));
}
Object.assign(__ds_scope, { GH_REACTIONS, CommentThread });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/CommentThread.jsx", error: String((e && e.message) || e) }); }

// components/interactive/Quiz.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-quiz{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;}
.r10-quiz__h{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--surface-sunken);border-bottom:1px solid var(--border);
  font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);}
.r10-quiz__h b{margin-left:auto;font-weight:500;letter-spacing:0;text-transform:none;font-size:11px;}
.r10-quiz__q{padding:14px 16px 4px;font-family:var(--font-display);font-weight:600;font-size:16px;line-height:1.4;color:var(--text);}
.r10-quiz__opts{display:flex;flex-direction:column;gap:7px;padding:10px 16px 16px;}
.r10-quiz__o{display:flex;align-items:center;gap:11px;text-align:left;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);
  background:var(--surface);color:var(--text);font-family:var(--font-sans);font-size:14px;cursor:pointer;
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-quiz__o:hover:not(:disabled){border-color:var(--border-strong);background:var(--surface-sunken);}
.r10-quiz__o:disabled{cursor:default;}
.r10-quiz__k{flex:none;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border-strong);
  border-radius:var(--radius-xs);font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-quiz__o code{font-family:var(--font-mono);font-size:.88em;}
.r10-quiz__o--right{border-color:var(--success);background:var(--success-bg);}
.r10-quiz__o--right .r10-quiz__k{border-color:var(--success);color:var(--success);}
.r10-quiz__o--wrong{border-color:var(--danger);background:var(--danger-bg);}
.r10-quiz__o--wrong .r10-quiz__k{border-color:var(--danger);color:var(--danger);}
.r10-quiz__o--dim{opacity:.55;}
.r10-quiz__why{margin:0 16px 16px;padding:11px 13px;border-radius:var(--radius-sm);background:var(--surface-sunken);font-size:13.5px;line-height:1.55;color:var(--text-muted);
  display:flex;gap:9px;animation:r10-quiz-in var(--dur-3) var(--ease);}
.r10-quiz__why .r10-icon{margin-top:2px;}
.r10-quiz__why--ok .r10-icon{color:var(--success)}.r10-quiz__why--no .r10-icon{color:var(--danger)}
.r10-quiz__retry{margin-left:auto;background:none;border:none;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);cursor:pointer;align-self:flex-start;white-space:nowrap;}
.r10-quiz__retry:hover{color:var(--text)}
@keyframes r10-quiz-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-quiz-css')) {
  const s = document.createElement('style');
  s.id = 'r10-quiz-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Check-yourself question. One correct option; each option may carry its own `why`. Keys 1–9 answer. */
function Quiz({
  question,
  options = [],
  explanation,
  label = 'check yourself',
  className = '',
  ...rest
}) {
  const [pick, setPick] = React.useState(null);
  const answered = pick != null;
  const right = answered && options[pick].correct;
  const why = answered ? options[pick].why || explanation : null;
  const onKey = e => {
    const n = parseInt(e.key, 10);
    if (!answered && n >= 1 && n <= options.length) setPick(n - 1);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['r10-quiz', className].filter(Boolean).join(' '),
    tabIndex: 0,
    onKeyDown: onKey
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-quiz__h"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "help",
    size: 13
  }), label, /*#__PURE__*/React.createElement("b", null, answered ? right ? 'correct' : 'not quite' : options.length + ' options')), /*#__PURE__*/React.createElement("div", {
    className: "r10-quiz__q"
  }, question), /*#__PURE__*/React.createElement("div", {
    className: "r10-quiz__opts"
  }, options.map((o, i) => {
    const cls = !answered ? '' : o.correct ? ' r10-quiz__o--right' : i === pick ? ' r10-quiz__o--wrong' : ' r10-quiz__o--dim';
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: 'r10-quiz__o' + cls,
      disabled: answered,
      onClick: () => setPick(i)
    }, /*#__PURE__*/React.createElement("span", {
      className: "r10-quiz__k"
    }, answered && o.correct ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "check",
      size: 13
    }) : answered && i === pick ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "x",
      size: 13
    }) : i + 1), /*#__PURE__*/React.createElement("span", null, o.label));
  })), answered && /*#__PURE__*/React.createElement("div", {
    className: 'r10-quiz__why ' + (right ? 'r10-quiz__why--ok' : 'r10-quiz__why--no')
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: right ? 'check-circle' : 'alert-circle',
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, why), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-quiz__retry",
    onClick: () => setPick(null)
  }, "try again")));
}
Object.assign(__ds_scope, { Quiz });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/Quiz.jsx", error: String((e && e.message) || e) }); }

// components/interactive/TerminalReplay.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-term{border:1px solid var(--stone-800);border-radius:var(--radius-md);overflow:hidden;background:#14130d;box-shadow:var(--shadow-sm);font-family:var(--font-mono);color:#d9d4c6;}
.r10-term__bar{display:flex;align-items:center;gap:10px;height:36px;padding:0 8px 0 13px;background:#1c1b14;border-bottom:1px solid #2c2a20;}
.r10-term__dots{display:flex;gap:5px;}.r10-term__dot{width:9px;height:9px;border-radius:999px;background:#3a372b;}
.r10-term__t{font-size:12px;color:#9a9483;}
.r10-term__sp{flex:1}
.r10-term__btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:26px;min-width:26px;padding:0 7px;border:none;border-radius:var(--radius-sm);
  background:transparent;color:#9a9483;cursor:pointer;font-family:var(--font-mono);font-size:11px;}
.r10-term__btn:hover{background:#2c2a20;color:#ece9df;}
.r10-term__body{padding:13px 16px;font-size:12.5px;line-height:1.65;min-height:var(--r10-term-h,180px);white-space:pre-wrap;}
.r10-term__p{color:var(--signal-400);}
.r10-term__cmd{color:#ece9df;}
.r10-term__out{color:#b0aa98;}
.r10-term__ok{color:#5dd47a}.r10-term__err{color:#ff7a63}.r10-term__dim{color:#6e6856}
.r10-term__cur{display:inline-block;width:.6em;height:1.1em;vertical-align:-.18em;background:var(--signal-400);animation:r10-blink 1s steps(1) infinite;}
@keyframes r10-blink{50%{opacity:0}}
.r10-term__prog{height:2px;background:#2c2a20;}
.r10-term__prog span{display:block;height:100%;background:var(--signal-400);transition:width 120ms linear;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-term-css')) {
  const s = document.createElement('style');
  s.id = 'r10-term-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Replays a recorded terminal session. `steps`: [{cmd:'cargo bench'} | {out:'…', tone?:'ok'|'err'|'dim', delay?:ms}].
 * Commands type out character by character; starts when scrolled into view.
 */
function TerminalReplay({
  steps = [],
  title = 'zsh',
  prompt = '$',
  height = 180,
  autoPlay = true,
  className = '',
  ...rest
}) {
  const ref = React.useRef(null);
  const [i, setI] = React.useState(0);
  const [c, setC] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const done = i >= steps.length;
  React.useEffect(() => {
    if (!autoPlay || !ref.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setPlaying(true);
        io.disconnect();
      }
    }, {
      threshold: 0.5
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [autoPlay]);
  React.useEffect(() => {
    if (!playing || done) {
      if (done) setPlaying(false);
      return;
    }
    const st = steps[i];
    let t;
    if (st.cmd != null && c < st.cmd.length) t = setTimeout(() => setC(c + 1), (28 + Math.random() * 40) / speed);else t = setTimeout(() => {
      setI(i + 1);
      setC(0);
    }, (st.cmd != null ? 380 : st.delay != null ? st.delay : 140) / speed);
    return () => clearTimeout(t);
  }, [playing, i, c, speed, done, steps]);
  const restart = () => {
    setI(0);
    setC(0);
    setPlaying(true);
  };
  const shown = steps.slice(0, i + 1);
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    className: ['r10-term', className].filter(Boolean).join(' '),
    style: {
      '--r10-term-h': height + 'px'
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "r10-term__bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "r10-term__dots"
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-term__dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-term__dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "r10-term__dot"
  })), /*#__PURE__*/React.createElement("span", {
    className: "r10-term__t"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "r10-term__sp"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-term__btn",
    onClick: () => setSpeed(speed === 1 ? 2 : speed === 2 ? 4 : 1),
    title: "Speed"
  }, speed, "\xD7"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-term__btn",
    onClick: restart,
    "aria-label": "Restart"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "refresh",
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "r10-term__btn",
    onClick: () => done ? restart() : setPlaying(!playing),
    "aria-label": playing ? 'Pause' : 'Play'
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: playing ? 'pause' : 'play',
    size: 13
  }))), /*#__PURE__*/React.createElement("div", {
    className: "r10-term__prog"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: Math.min(i, steps.length) / Math.max(1, steps.length) * 100 + '%'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "r10-term__body",
    "aria-live": "polite"
  }, shown.map((st, k) => {
    const cur = k === i;
    if (st.cmd != null) return /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("span", {
      className: "r10-term__p"
    }, prompt, " "), /*#__PURE__*/React.createElement("span", {
      className: "r10-term__cmd"
    }, cur ? st.cmd.slice(0, c) : st.cmd), cur && !done && /*#__PURE__*/React.createElement("span", {
      className: "r10-term__cur"
    }));
    if (cur && !done) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      className: 'r10-term__out' + (st.tone ? ' r10-term__' + st.tone : '')
    }, st.out);
  }), done && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "r10-term__p"
  }, prompt, " "), /*#__PURE__*/React.createElement("span", {
    className: "r10-term__cur"
  }))));
}
Object.assign(__ds_scope, { TerminalReplay });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/interactive/TerminalReplay.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-crumb{display:flex;align-items:center;flex-wrap:wrap;gap:2px;font-family:var(--font-mono);font-size:12px;}
.r10-crumb__link{display:inline-flex;align-items:center;gap:5px;color:var(--text-subtle);text-decoration:none;
  padding:3px 6px;border-radius:var(--radius-xs);transition:color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-crumb__link:hover{color:var(--text);background:var(--surface-sunken);}
.r10-crumb__sep{color:var(--text-faint);display:inline-flex;}
.r10-crumb__current{color:var(--text);padding:3px 6px;font-weight:500;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-crumb-css')) {
  const s = document.createElement('style');
  s.id = 'r10-crumb-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Breadcrumb trail. `items`: [{label, href, icon?}] — the last is the current page. */
function Breadcrumb({
  items = [],
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['r10-crumb', className].filter(Boolean).join(' '),
    "aria-label": "Breadcrumb"
  }, rest), items.map((it, i) => {
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, last ? /*#__PURE__*/React.createElement("span", {
      className: "r10-crumb__current",
      "aria-current": "page"
    }, it.label) : /*#__PURE__*/React.createElement("a", {
      className: "r10-crumb__link",
      href: it.href || '#'
    }, it.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 13
    }), it.label), !last && /*#__PURE__*/React.createElement("span", {
      className: "r10-crumb__sep"
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "chevron-right",
      size: 13
    })));
  }));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/CommitBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-commit{display:inline-flex;align-items:center;gap:0;font-family:var(--font-mono);font-size:11.5px;
  border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;background:var(--surface);
  text-decoration:none;height:26px;}
.r10-commit__seg{display:inline-flex;align-items:center;gap:5px;padding:0 8px;height:100%;color:var(--text-muted);}
.r10-commit__seg--ver{background:var(--surface-sunken);border-right:1px solid var(--border);
  color:var(--text);font-weight:600;}
.r10-commit__seg--sha{color:var(--accent-fg);}
.r10-commit--link{cursor:pointer;}
.r10-commit--link:hover{border-color:var(--border-strong);}
.r10-commit--link:hover .r10-commit__seg--sha{text-decoration:underline;text-underline-offset:2px;}
.r10-commit__dot{width:6px;height:6px;border-radius:999px;flex:none;}
.r10-commit__dot--ok{background:var(--success);}
.r10-commit__dot--building{background:var(--warning);animation:r10-pulse 1.4s var(--ease-in-out) infinite;}
.r10-commit__dot--failed{background:var(--danger);}
@keyframes r10-pulse{0%,100%{opacity:1}50%{opacity:.35}}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-commit-css')) {
  const s = document.createElement('style');
  s.id = 'r10-commit-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Version + commit-SHA chip for the header. Optional build `status`
 * (ok · building · failed) shows a status dot. Renders as a link when `href` set.
 */
function CommitBadge({
  version,
  sha,
  status,
  href,
  className = '',
  ...rest
}) {
  const Tag = href ? 'a' : 'span';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: ['r10-commit', href && 'r10-commit--link', className].filter(Boolean).join(' '),
    href: href,
    title: sha ? `commit ${sha}` : undefined
  }, rest), version && /*#__PURE__*/React.createElement("span", {
    className: "r10-commit__seg r10-commit__seg--ver"
  }, version), sha && /*#__PURE__*/React.createElement("span", {
    className: "r10-commit__seg r10-commit__seg--sha"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "git-commit",
    size: 13
  }), sha), status && /*#__PURE__*/React.createElement("span", {
    className: "r10-commit__seg"
  }, /*#__PURE__*/React.createElement("span", {
    className: `r10-commit__dot r10-commit__dot--${status}`
  })));
}
Object.assign(__ds_scope, { CommitBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/CommitBadge.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-pager{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.r10-pager__card{display:flex;flex-direction:column;gap:6px;padding:14px 16px;text-decoration:none;
  border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease),transform var(--dur-1) var(--ease),box-shadow var(--dur-2) var(--ease);}
.r10-pager__card:hover{border-color:var(--accent);box-shadow:var(--shadow-sm);}
.r10-pager__card--next{text-align:right;align-items:flex-end;}
.r10-pager__dir{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;
  text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);}
.r10-pager__card:hover .r10-pager__dir{color:var(--accent-fg);}
.r10-pager__card--next .r10-pager__dir{flex-direction:row-reverse;}
.r10-pager__title{font-family:var(--font-display);font-weight:600;font-size:15px;color:var(--text);
  letter-spacing:-.01em;line-height:1.3;}
.r10-pager__card--empty{visibility:hidden;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-pager-css')) {
  const s = document.createElement('style');
  s.id = 'r10-pager-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function Card({
  post,
  dir
}) {
  if (!post) return /*#__PURE__*/React.createElement("span", {
    className: "r10-pager__card r10-pager__card--empty",
    "aria-hidden": "true"
  });
  const next = dir === 'next';
  return /*#__PURE__*/React.createElement("a", {
    className: ['r10-pager__card', next && 'r10-pager__card--next'].filter(Boolean).join(' '),
    href: post.href || '#'
  }, /*#__PURE__*/React.createElement("span", {
    className: "r10-pager__dir"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: next ? 'arrow-right' : 'arrow-left',
    size: 13
  }), next ? 'next' : 'previous'), /*#__PURE__*/React.createElement("span", {
    className: "r10-pager__title"
  }, post.title));
}

/** Previous/next article navigation footer. `prev` / `next`: {title, href}. */
function Pagination({
  prev,
  next,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['r10-pager', className].filter(Boolean).join(' '),
    "aria-label": "Post navigation"
  }, rest), /*#__PURE__*/React.createElement(Card, {
    post: prev,
    dir: "prev"
  }), /*#__PURE__*/React.createElement(Card, {
    post: next,
    dir: "next"
  }));
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SidebarNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-sidenav{display:flex;flex-direction:column;gap:22px;font-family:var(--font-sans);}
.r10-sidenav__group{display:flex;flex-direction:column;gap:3px;}
.r10-sidenav__label{font-family:var(--font-mono);font-size:10px;font-weight:600;text-transform:uppercase;
  letter-spacing:.13em;color:var(--text-subtle);padding:0 10px;margin-bottom:5px;display:flex;
  align-items:center;gap:7px;}
.r10-sidenav__label .r10-sidenav__count{margin-left:auto;color:var(--text-faint);font-weight:500;letter-spacing:.05em;}
.r10-sidenav__item{display:flex;align-items:center;gap:9px;padding:6px 10px;border-radius:var(--radius-sm);
  color:var(--text-muted);text-decoration:none;font-size:13.5px;line-height:1.3;position:relative;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-sidenav__item:hover{background:var(--surface-sunken);color:var(--text);}
.r10-sidenav__item .r10-sidenav__ico{color:var(--text-faint);flex:none;}
.r10-sidenav__item:hover .r10-sidenav__ico{color:var(--text-muted);}
.r10-sidenav__txt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.r10-sidenav__meta{flex:none;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-sidenav__item--active{background:var(--accent-wash);color:var(--text);font-weight:500;}
.r10-sidenav__item--active::before{content:"";position:absolute;left:0;top:6px;bottom:6px;width:2.5px;
  background:var(--accent);border-radius:2px;}
.r10-sidenav__item--active .r10-sidenav__ico{color:var(--accent-fg);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-sidenav-css')) {
  const s = document.createElement('style');
  s.id = 'r10-sidenav-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Left explorer sidebar. `sections`: [{ label, count?, items:[{label, href, icon?, meta?, active?}] }].
 */
function SidebarNav({
  sections = [],
  onNavigate,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['r10-sidenav', className].filter(Boolean).join(' ')
  }, rest), sections.map((sec, si) => /*#__PURE__*/React.createElement("div", {
    className: "r10-sidenav__group",
    key: si
  }, sec.label && /*#__PURE__*/React.createElement("div", {
    className: "r10-sidenav__label"
  }, sec.label, sec.count != null && /*#__PURE__*/React.createElement("span", {
    className: "r10-sidenav__count"
  }, sec.count)), sec.items.map((it, ii) => /*#__PURE__*/React.createElement("a", {
    key: ii,
    href: it.href || '#',
    className: ['r10-sidenav__item', it.active && 'r10-sidenav__item--active'].filter(Boolean).join(' '),
    "aria-current": it.active ? 'page' : undefined,
    onClick: onNavigate ? e => onNavigate(it, e) : undefined
  }, it.icon && /*#__PURE__*/React.createElement("span", {
    className: "r10-sidenav__ico"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: it.icon,
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    className: "r10-sidenav__txt"
  }, it.label), it.meta != null && /*#__PURE__*/React.createElement("span", {
    className: "r10-sidenav__meta"
  }, it.meta))))));
}
Object.assign(__ds_scope, { SidebarNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SidebarNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TableOfContents.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-toc{font-family:var(--font-sans);}
.r10-toc__title{font-family:var(--font-mono);font-size:10px;font-weight:600;text-transform:uppercase;
  letter-spacing:.13em;color:var(--text-subtle);margin:0 0 12px;}
.r10-toc__list{list-style:none;margin:0;padding:0;border-left:1.5px solid var(--border);}
.r10-toc__item{display:block;}
.r10-toc__link{display:block;padding:5px 0 5px 14px;margin-left:-1.5px;border-left:1.5px solid transparent;
  color:var(--text-subtle);text-decoration:none;font-size:13px;line-height:1.4;
  transition:color var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease);text-wrap:pretty;}
.r10-toc__link:hover{color:var(--text);}
.r10-toc__link--d3{padding-left:26px;font-size:12.5px;}
.r10-toc__link--active{color:var(--accent-fg);border-left-color:var(--accent);font-weight:600;}
.r10-toc__link--d3.r10-toc__link--active{font-weight:500;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-toc-css')) {
  const s = document.createElement('style');
  s.id = 'r10-toc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function resolveContainer(sc) {
  if (!sc) return null;
  return typeof sc === 'string' ? document.querySelector(sc) : sc;
}

/**
 * Right-rail table of contents with scroll-spy. `items`: [{id, label, depth}].
 * Self-tracks the active heading via scroll unless `activeId` is supplied.
 */
function TableOfContents({
  items = [],
  activeId,
  offset = 80,
  scrollContainer,
  title = 'On this page',
  onSelect,
  className = '',
  ...rest
}) {
  const [active, setActive] = React.useState(activeId || items[0] && items[0].id);
  React.useEffect(() => {
    if (activeId != null) setActive(activeId);
  }, [activeId]);
  React.useEffect(() => {
    if (activeId != null) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let cur = items[0] && items[0].id;
        for (const it of items) {
          const el = document.getElementById(it.id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= offset + 14) cur = it.id;else break;
        }
        setActive(cur);
      });
    };
    const c = resolveContainer(scrollContainer) || window;
    c.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      c.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items, activeId, offset, scrollContainer]);
  const onClick = (e, it) => {
    const el = document.getElementById(it.id);
    if (!el) return;
    e.preventDefault();
    const cont = resolveContainer(scrollContainer);
    if (cont) {
      const top = el.getBoundingClientRect().top - cont.getBoundingClientRect().top + cont.scrollTop - offset;
      cont.scrollTo({
        top,
        behavior: 'smooth'
      });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
    setActive(it.id);
    if (onSelect) onSelect(it);
  };
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['r10-toc', className].filter(Boolean).join(' '),
    "aria-label": "Table of contents"
  }, rest), title && /*#__PURE__*/React.createElement("p", {
    className: "r10-toc__title"
  }, title), /*#__PURE__*/React.createElement("ul", {
    className: "r10-toc__list"
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    className: "r10-toc__item",
    key: it.id
  }, /*#__PURE__*/React.createElement("a", {
    href: '#' + it.id,
    className: ['r10-toc__link', (it.depth || 2) >= 3 && 'r10-toc__link--d3', active === it.id && 'r10-toc__link--active'].filter(Boolean).join(' '),
    onClick: e => onClick(e, it)
  }, it.label)))));
}
Object.assign(__ds_scope, { TableOfContents });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TableOfContents.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TreeNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.r10-tree{font-family:var(--font-sans);}
.r10-tree ul{list-style:none;margin:0;padding:0;}
.r10-tree__children{margin-left:15px;padding-left:8px;border-left:1px solid var(--border);}
.r10-tree__row{display:flex;align-items:center;gap:6px;padding:5px 8px 5px 6px;border-radius:var(--radius-sm);
  cursor:pointer;color:var(--text-muted);position:relative;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-tree__row:hover{background:var(--surface-sunken);color:var(--text);}
.r10-tree__row.is-active{background:var(--accent-wash);color:var(--text);font-weight:500;}
.r10-tree__row.is-active::before{content:"";position:absolute;left:-9px;top:5px;bottom:5px;width:2.5px;
  background:var(--accent);border-radius:2px;}
.r10-tree__caret{flex:none;width:16px;height:16px;display:inline-flex;align-items:center;justify-content:center;
  border:none;background:none;color:var(--text-faint);cursor:pointer;padding:0;border-radius:var(--radius-xs);}
.r10-tree__caret:hover{color:var(--text);background:var(--surface-inset);}
.r10-tree__caret .r10-icon{transition:transform var(--dur-2) var(--ease);}
.r10-tree__caret--leaf{cursor:default;}
.r10-tree__caret--leaf .dot{width:4px;height:4px;border-radius:999px;background:var(--text-faint);opacity:.55;}
.r10-tree__icon{flex:none;color:var(--text-faint);display:inline-flex;}
.r10-tree__row:hover .r10-tree__icon,.r10-tree__row.is-active .r10-tree__icon{color:var(--accent-fg);}
.r10-tree__label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font-size:13.5px;line-height:1.35;color:inherit;text-decoration:none;}
.r10-tree__meta{flex:none;font-family:var(--font-mono);font-size:10px;color:var(--text-faint);}
.r10-tree__more{flex:none;display:inline-flex;align-items:center;gap:1px;font-family:var(--font-mono);font-size:10px;
  font-weight:600;color:var(--accent-fg);background:var(--accent-wash);border-radius:var(--radius-full);
  padding:1px 4px 1px 7px;}
.r10-tree__more .r10-icon{margin-right:-1px;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tree-css')) {
  const s = document.createElement('style');
  s.id = 'r10-tree-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Seed the expanded set: every node with defaultOpen, plus the ancestors of activeId. */
function collectExpanded(items, activeId, acc, ancestors) {
  for (const n of items) {
    if (n.defaultOpen) acc.add(n.id);
    if (n.id === activeId) {
      ancestors.forEach(a => acc.add(a));
      return true;
    }
    if (n.children && collectExpanded(n.children, activeId, acc, ancestors.concat(n.id))) {
      ancestors.forEach(a => acc.add(a));
      acc.add(n.id);
      return true;
    }
  }
  return false;
}
function TreeNode({
  node,
  level,
  maxDepth,
  expanded,
  onToggle,
  activeId,
  onNavigate
}) {
  const hasChildren = !!(node.children && node.children.length);
  const atCap = level >= maxDepth;
  const expandable = hasChildren && !atCap; // can open inline
  const cappedParent = hasChildren && atCap; // deeper hierarchy exists, shown as heading only
  const isOpen = expandable && expanded.has(node.id);
  const isActive = activeId === node.id;
  const onRowClick = e => {
    if (expandable) {
      e.preventDefault();
      onToggle(node.id);
    } else if (onNavigate) {
      e.preventDefault();
      onNavigate(node);
    }
  };
  return /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("div", {
    className: ['r10-tree__row', isActive && 'is-active', cappedParent && 'is-capped'].filter(Boolean).join(' '),
    onClick: onRowClick,
    role: expandable ? 'button' : undefined,
    "aria-expanded": expandable ? isOpen : undefined,
    "aria-current": isActive ? 'page' : undefined
  }, expandable ? /*#__PURE__*/React.createElement("button", {
    className: "r10-tree__caret",
    type: "button",
    "aria-label": isOpen ? 'Collapse' : 'Expand',
    onClick: e => {
      e.stopPropagation();
      onToggle(node.id);
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 13,
    style: {
      transform: isOpen ? 'rotate(90deg)' : 'none'
    }
  })) : /*#__PURE__*/React.createElement("span", {
    className: "r10-tree__caret r10-tree__caret--leaf",
    "aria-hidden": "true"
  }, !hasChildren && /*#__PURE__*/React.createElement("span", {
    className: "dot"
  })), /*#__PURE__*/React.createElement("span", {
    className: "r10-tree__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: node.icon || (hasChildren ? 'folder' : 'file-text'),
    size: 14
  })), /*#__PURE__*/React.createElement("a", {
    className: "r10-tree__label",
    href: node.href || '#',
    onClick: e => {
      if (expandable) e.preventDefault();
    }
  }, node.label), node.meta != null && /*#__PURE__*/React.createElement("span", {
    className: "r10-tree__meta"
  }, node.meta), cappedParent && /*#__PURE__*/React.createElement("span", {
    className: "r10-tree__more",
    title: node.children.length + ' more inside'
  }, node.children.length, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 11
  }))), isOpen && /*#__PURE__*/React.createElement("ul", {
    className: "r10-tree__children"
  }, node.children.map(c => /*#__PURE__*/React.createElement(TreeNode, {
    key: c.id,
    node: c,
    level: level + 1,
    maxDepth: maxDepth,
    expanded: expanded,
    onToggle: onToggle,
    activeId: activeId,
    onNavigate: onNavigate
  }))));
}

/**
 * Hierarchical (tree) sidebar nav. Renders up to `maxDepth` levels; nodes deeper
 * than that collapse into their depth-`maxDepth` parent (heading + a count of
 * what's inside). Active node's ancestors auto-expand.
 */
function TreeNav({
  items = [],
  maxDepth = 3,
  activeId,
  onNavigate,
  className = '',
  ...rest
}) {
  const [expanded, setExpanded] = React.useState(() => {
    const s = new Set();
    collectExpanded(items, activeId, s, []);
    return s;
  });
  const onToggle = id => setExpanded(prev => {
    const n = new Set(prev);
    if (n.has(id)) n.delete(id);else n.add(id);
    return n;
  });
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['r10-tree', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("ul", {
    className: "r10-tree__root"
  }, items.map(n => /*#__PURE__*/React.createElement(TreeNode, {
    key: n.id,
    node: n,
    level: 1,
    maxDepth: maxDepth,
    expanded: expanded,
    onToggle: onToggle,
    activeId: activeId,
    onNavigate: onNavigate
  }))));
}
Object.assign(__ds_scope, { TreeNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TreeNav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lab-blog/anchors.jsx
try { (() => {
(() => {
  /* Reader anchoring: linkable blocks / code lines / table rows / text quotes,
     landing highlight, hover gutter, custom context menu, annotation popover. */
  const {
    ContextMenu,
    Icon,
    Button
  } = window.Romeosarkar10xLabDesignSystem_d68f04;
  const KIND_NAMES = {
    p: 'paragraph',
    ul: 'list',
    ol: 'list',
    code: 'code',
    callout: 'callout',
    figure: 'figure',
    table: 'table',
    quote: 'quote',
    diagram: 'diagram',
    formula: 'formula',
    quiz: 'quiz',
    poll: 'poll',
    tasks: 'checklist',
    terminal: 'terminal',
    diff: 'diff',
    playground: 'playground',
    demo: 'demo',
    details: 'details',
    tabs: 'code'
  };
  const fmtL = r => r[0] === r[1] ? 'L' + r[0] : 'L' + r[0] + '–L' + r[1];
  const headingText = h => h.textContent.replace(/#\s*$/, '').trim();
  const isHeading = el => /^H[1-4]$/.test(el.tagName);
  const nodeEl = n => n && n.nodeType === 3 ? n.parentElement : n;
  const clip = (s, n = 140) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
  function blockLabel(el, article) {
    if (isHeading(el)) return '§ ' + headingText(el);
    const kind = el.dataset.kind || el.tagName.toLowerCase();
    if (el.dataset.label) return el.dataset.label;
    let sec = null;
    article.querySelectorAll('h2[data-block],h3[data-block]').forEach(h => {
      if (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) sec = h;
    });
    return (KIND_NAMES[kind] || kind) + (sec ? ' · in “' + headingText(sec) + '”' : '');
  }
  function buildHash(a) {
    const p = new URLSearchParams();
    p.set('b', a.block);
    if (a.lines) p.set('L', a.lines[0] + (a.lines[1] !== a.lines[0] ? '-' + a.lines[1] : ''));
    if (a.row) p.set('r', String(a.row));
    if (a.q) {
      p.set('q', a.q);
      if (a.qp) p.set('qp', a.qp);
      if (a.qs) p.set('qs', a.qs);
    }
    return '#' + p.toString();
  }
  function parseHash(h) {
    if (!h || h.length < 2) return null;
    const s = h.slice(1);
    if (!/(^|&)b=/.test(s)) return {
      block: decodeURIComponent(s),
      heading: true
    };
    const p = new URLSearchParams(s);
    const L = p.get('L');
    return {
      block: p.get('b'),
      row: p.get('r') ? +p.get('r') : null,
      lines: L ? L.split('-').map(Number).concat(L.includes('-') ? [] : [Number(L)]).slice(0, 2) : null,
      q: p.get('q'),
      qp: p.get('qp') || '',
      qs: p.get('qs') || ''
    };
  }

  /* text-quote anchoring: find exact text (disambiguated by prefix/suffix) inside root */
  function findQuote(root, q, qp = '', qs = '') {
    if (!root || !q) return null;
    const nodes = [];
    let full = '';
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      nodes.push({
        n: w.currentNode,
        at: full.length
      });
      full += w.currentNode.data;
    }
    let start = full.indexOf(qp + q + qs);
    if (start >= 0) start += qp.length;else start = full.indexOf(q);
    if (start < 0) return null;
    const end = start + q.length;
    const locate = off => {
      for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i].at <= off) return [nodes[i].n, Math.min(off - nodes[i].at, nodes[i].n.data.length)];
      return null;
    };
    const a = locate(start),
      b = locate(end);
    if (!a || !b) return null;
    const r = document.createRange();
    r.setStart(a[0], a[1]);
    r.setEnd(b[0], b[1]);
    return r;
  }
  function quoteFromRange(block, range) {
    const q = clip(range.toString().replace(/\s+/g, ' ').trim(), 300);
    const pre = document.createRange();
    pre.setStart(block, 0);
    pre.setEnd(range.startContainer, range.startOffset);
    const post = document.createRange();
    post.setStart(range.endContainer, range.endOffset);
    post.setEnd(block, block.childNodes.length);
    return {
      q,
      qp: pre.toString().slice(-24),
      qs: post.toString().slice(0, 24)
    };
  }
  const docRect = (r, pad = 0) => ({
    x: r.left + window.scrollX - pad,
    y: r.top + window.scrollY - pad,
    w: r.width + pad * 2,
    h: r.height + pad * 2
  });
  async function copyToClipboard(text, html) {
    try {
      if (html && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        await navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([html], {
            type: 'text/html'
          }),
          'text/plain': new Blob([text], {
            type: 'text/plain'
          })
        })]);
        return;
      }
      await navigator.clipboard.writeText(text);
      return;
    } catch (e) {/* fall through */}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    ta.remove();
  }
  const baseUrl = () => location.href.split('#')[0];
  function AnnotatePopover({
    at,
    anchor,
    onSave,
    onClose
  }) {
    const [v, setV] = React.useState('');
    const ref = React.useRef(null);
    React.useEffect(() => {
      const t = setTimeout(() => ref.current && ref.current.focus(), 30);
      return () => clearTimeout(t);
    }, []);
    const left = Math.max(12, Math.min(at.x, window.innerWidth - 352)),
      top = Math.min(at.y + 10, window.innerHeight - 230);
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-annot",
      style: {
        left,
        top
      },
      onMouseDown: e => e.stopPropagation()
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-annot__h"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "message-plus",
      size: 13
    }), "annotate \xB7 ", anchor.label), anchor.quote && /*#__PURE__*/React.createElement("div", {
      className: "lab-annot__q"
    }, "\u201C", clip(anchor.quote, 110), "\u201D"), /*#__PURE__*/React.createElement("textarea", {
      ref: ref,
      value: v,
      onChange: e => setV(e.target.value),
      placeholder: "leave a note on this\u2026",
      onKeyDown: e => {
        if (e.key === 'Escape') onClose();
        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && v.trim()) onSave(v.trim());
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "lab-annot__f"
    }, /*#__PURE__*/React.createElement("span", null, "\u2318\u21B5 to post"), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: onClose
    }, "cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm",
      disabled: !v.trim(),
      onClick: () => onSave(v.trim())
    }, "annotate")));
  }

  /**
   * Wires a post article for anchoring. The article element needs `data-article`;
   * linkable children need `data-block="<stable id>"` (+ optional data-kind / data-label).
   */
  function useReaderAnchors({
    articleRef,
    onLines,
    onQuote,
    onAnnotate,
    onSearch,
    onEdit,
    toast,
    annotations = []
  }) {
    const [flash, setFlash] = React.useState(null);
    const [menu, setMenu] = React.useState(null);
    const [gutter, setGutter] = React.useState(null);
    const [annot, setAnnot] = React.useState(null);
    const flashT = React.useRef([]);
    const resolve = React.useCallback((hash, {
      smooth = true
    } = {}) => {
      const a = parseHash(hash);
      const art = articleRef.current;
      if (!a || !art) return false;
      let el = art.querySelector(`[data-block="${CSS.escape(a.block)}"]`) || (a.heading ? document.getElementById(a.block) : null);
      let rects = [];
      if (a.q) {
        const r = findQuote(el, a.q, a.qp, a.qs) || findQuote(art, a.q, a.qp, a.qs); // fallback: block moved/renamed
        if (r) rects = Array.from(r.getClientRects()).filter(x => x.width > 1).map(x => docRect(x, 2));
        if (r && !el) el = nodeEl(r.startContainer);
      }
      if (!el) {
        toast({
          icon: 'alert-circle',
          message: 'That spot no longer exists in this post'
        });
        return false;
      }
      if (!rects.length && a.lines) {
        const [s, e] = a.lines;
        el.querySelectorAll('[data-line]').forEach(ln => {
          const n = +ln.dataset.line;
          if (n >= s && n <= e) rects.push(docRect(ln.getBoundingClientRect()));
        });
        onLines && onLines(a.block, [s, e]);
      }
      if (!rects.length && a.row) {
        const tr = el.querySelectorAll('tbody tr')[a.row - 1];
        if (tr) rects = [docRect(tr.getBoundingClientRect(), 1)];
      }
      if (!rects.length) rects = [docRect(el.getBoundingClientRect(), isHeading(el) ? 6 : 8)];
      const top = Math.min(...rects.map(r => r.y));
      window.scrollTo({
        top: Math.max(0, top - window.innerHeight * 0.3),
        behavior: smooth ? 'smooth' : 'auto'
      });
      flashT.current.forEach(clearTimeout);
      setFlash({
        id: Date.now(),
        rects,
        fading: false,
        text: !!a.q
      });
      flashT.current = [setTimeout(() => setFlash(f => f && {
        ...f,
        fading: true
      }), 2600), setTimeout(() => setFlash(null), 3500)];
      return true;
    }, [articleRef, onLines, toast]);
    React.useEffect(() => {
      const on = () => resolve(location.hash);
      window.addEventListener('hashchange', on);
      return () => window.removeEventListener('hashchange', on);
    }, [resolve]);

    // persistent annotation highlights (CSS Custom Highlight API)
    React.useEffect(() => {
      if (!window.CSS || !CSS.highlights || !articleRef.current) return;
      const ranges = annotations.map(an => {
        const el = articleRef.current.querySelector(`[data-block="${CSS.escape(an.block)}"]`);
        return an.q ? findQuote(el, an.q, an.qp, an.qs) : null;
      }).filter(Boolean);
      CSS.highlights.set('lab-annot', new Highlight(...ranges));
    });
    const simulateOpen = hash => {
      window.getSelection().removeAllRanges();
      window.scrollTo({
        top: 0
      });
      try {
        history.replaceState(null, '', hash);
      } catch (e) {}
      setTimeout(() => resolve(hash), 420);
    };
    const copyLink = (anchor, what = 'Link') => {
      const hash = buildHash(anchor);
      copyToClipboard(baseUrl() + hash);
      toast({
        message: what + ' copied',
        detail: decodeURIComponent(hash),
        action: 'open as a reader',
        onAction: () => simulateOpen(hash)
      });
    };
    const toCommentAnchor = ctx => ({
      kind: ctx.kind,
      label: ctx.label,
      quote: ctx.quote,
      hash: buildHash(ctx.anchor)
    });

    /* figure out what was right-clicked */
    const readContext = e => {
      const art = articleRef.current;
      const sel = window.getSelection();
      let range = sel && sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0) : null;
      if (range && !art.contains(range.commonAncestorContainer)) range = null;
      const block = range && nodeEl(range.startContainer).closest('[data-block]') || e.target.closest('[data-block]');
      if (!block) return null;
      const id = block.dataset.block,
        kind = block.dataset.kind || block.tagName.toLowerCase();
      const isCode = !!block.querySelector('[data-line]');
      const label = blockLabel(block, art);
      if (isCode) {
        const lnOf = n => {
          const l = nodeEl(n) && nodeEl(n).closest('[data-line]');
          return l ? +l.dataset.line : null;
        };
        let lines = null;
        if (range) {
          const a = lnOf(range.startContainer),
            b = lnOf(range.endContainer);
          if (a && b) lines = [Math.min(a, b), Math.max(a, b)];
        }
        const hit = e.target.closest('[data-line]');
        const cur = block.querySelectorAll('[data-sel="true"]');
        if (!lines && cur.length) {
          const ns = Array.from(cur).map(x => +x.dataset.line);
          if (!hit || ns.includes(+hit.dataset.line)) lines = [Math.min(...ns), Math.max(...ns)];
        }
        if (!lines && hit) lines = [+hit.dataset.line, +hit.dataset.line];
        const file = block.dataset.file || 'code';
        if (lines) {
          const txt = Array.from(block.querySelectorAll('[data-line]')).filter(l => +l.dataset.line >= lines[0] && +l.dataset.line <= lines[1]).map(l => (l.querySelector('.r10-cb__code') || l).textContent).join('\n');
          return {
            kind: 'lines',
            block: block,
            id,
            anchor: {
              block: id,
              lines
            },
            label: file + ' · ' + fmtL(lines),
            quote: txt,
            plain: txt,
            icon: 'code'
          };
        }
      }
      if (range && range.toString().trim()) {
        const qq = quoteFromRange(block, range);
        const frag = document.createElement('div');
        frag.appendChild(range.cloneContents());
        return {
          kind: 'text',
          block,
          id,
          anchor: {
            block: id,
            ...qq
          },
          label: isHeading(block) ? 'highlight · in “' + headingText(block) + '”' : label.replace(/^[a-z]+/, 'highlight'),
          quote: qq.q,
          plain: range.toString(),
          html: frag.innerHTML,
          icon: 'highlight'
        };
      }
      const tr = e.target.closest('tbody tr');
      if (tr && block.contains(tr)) {
        const row = Array.from(tr.parentElement.children).indexOf(tr) + 1;
        const txt = Array.from(tr.children).map(c => c.textContent.trim()).join(' · ');
        return {
          kind: 'row',
          block,
          id,
          anchor: {
            block: id,
            row
          },
          label: 'table · row ' + row,
          quote: txt,
          plain: txt.replace(/ · /g, '\t'),
          html: '<table>' + tr.outerHTML + '</table>',
          icon: 'table'
        };
      }
      const txt = block.innerText.replace(/#\s*$/, '').trim();
      return {
        kind: isHeading(block) ? 'heading' : 'block',
        block,
        id,
        anchor: {
          block: id
        },
        label,
        quote: clip(txt.replace(/\s+/g, ' '), 140),
        plain: txt,
        html: block.outerHTML,
        icon: isHeading(block) ? 'hash' : 'pilcrow'
      };
    };
    const onContextMenu = e => {
      if (e.shiftKey) return; // shift+right-click → native menu
      const ctx = readContext(e);
      if (!ctx) return;
      e.preventDefault();
      const items = [{
        heading: 'link'
      }];
      if (ctx.kind === 'text') items.push({
        label: 'Copy link to highlight',
        icon: 'highlight',
        shortcut: '⌘+⇧+C',
        onSelect: () => copyLink(ctx.anchor, 'Highlight link')
      });
      if (ctx.kind === 'lines') items.push({
        label: 'Copy link to ' + fmtL(ctx.anchor.lines),
        icon: 'code',
        onSelect: () => {
          onLines && onLines(ctx.id, ctx.anchor.lines);
          copyLink(ctx.anchor, 'Line link');
        }
      });
      if (ctx.kind === 'row') items.push({
        label: 'Copy link to row ' + ctx.anchor.row,
        icon: 'table',
        onSelect: () => copyLink(ctx.anchor, 'Row link')
      });
      items.push({
        label: ctx.kind === 'heading' ? 'Copy link to section' : 'Copy link to block',
        icon: 'link',
        onSelect: () => copyLink({
          block: ctx.id
        }, ctx.kind === 'heading' ? 'Section link' : 'Block link')
      });
      items.push('divider', {
        heading: 'copy'
      });
      if (ctx.kind === 'lines') items.push({
        label: ctx.anchor.lines[0] === ctx.anchor.lines[1] ? 'Copy line' : 'Copy lines',
        icon: 'copy',
        hint: fmtL(ctx.anchor.lines),
        onSelect: () => {
          copyToClipboard(ctx.plain);
          toast({
            message: 'Code copied'
          });
        }
      });
      if (ctx.kind !== 'lines') items.push({
        label: 'Copy as rich text',
        icon: 'clipboard',
        hint: 'with source',
        onSelect: () => {
          const url = baseUrl() + buildHash(ctx.anchor);
          copyToClipboard(ctx.plain + '\n\n— ' + url, (ctx.html || '') + `<p><a href="${url}">— romeosarkar10x-lab</a></p>`);
          toast({
            message: 'Copied as rich text with a link back'
          });
        }
      });
      items.push('divider', {
        heading: 'discuss'
      });
      items.push({
        label: 'Quote in comment',
        icon: 'quote',
        onSelect: () => onQuote && onQuote(toCommentAnchor(ctx))
      });
      items.push({
        label: 'Add annotation',
        icon: 'message-plus',
        onSelect: () => setAnnot({
          at: {
            x: e.clientX,
            y: e.clientY
          },
          ctx
        })
      });
      items.push('divider');
      if (ctx.kind === 'text') items.push({
        label: 'Search the lab for “' + clip(ctx.quote, 22) + '”',
        icon: 'search',
        onSelect: () => onSearch && onSearch(ctx.quote)
      });
      items.push({
        label: 'Edit this block',
        icon: 'pencil',
        shortcut: 'E',
        onSelect: () => onEdit && onEdit(ctx)
      });
      setMenu({
        x: e.clientX,
        y: e.clientY,
        ctx,
        items
      });
    };
    const onMouseMove = e => {
      if (menu) return;
      const art = articleRef.current;
      if (!art) return;
      const b = e.target.closest && e.target.closest('[data-block]');
      if (!b || isHeading(b)) {
        if (b && isHeading(b)) setGutter(null);
        return;
      }
      if (gutter && gutter.id === b.dataset.block) return;
      const r = b.getBoundingClientRect(),
        ar = art.getBoundingClientRect();
      setGutter({
        id: b.dataset.block,
        x: ar.left + window.scrollX - 36,
        y: r.top + window.scrollY + (b.dataset.kind === 'p' || !b.dataset.kind ? 2 : 6),
        label: blockLabel(b, art)
      });
    };
    const layer = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "lab-layer",
      "aria-hidden": "true"
    }, flash && flash.rects.map((r, i) => /*#__PURE__*/React.createElement("div", {
      key: flash.id + '-' + i,
      className: 'lab-flash' + (flash.text ? ' lab-flash--text' : '') + (flash.fading ? ' lab-flash--out' : ''),
      style: {
        left: r.x,
        top: r.y,
        width: r.w,
        height: r.h
      }
    }))), gutter && /*#__PURE__*/React.createElement("button", {
      className: "lab-gutter",
      style: {
        left: gutter.x,
        top: gutter.y
      },
      title: 'Copy link to ' + gutter.label,
      onClick: () => copyLink({
        block: gutter.id
      }, 'Block link'),
      onMouseDown: e => e.preventDefault(),
      onMouseLeave: e => {
        const t = e.relatedTarget;
        if (!(t && t.closest && t.closest('[data-article]'))) setGutter(null);
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "link",
      size: 14
    })), menu && /*#__PURE__*/React.createElement(ContextMenu, {
      x: menu.x,
      y: menu.y,
      items: menu.items,
      context: {
        icon: menu.ctx.icon,
        label: menu.ctx.label,
        quote: menu.ctx.kind === 'heading' ? undefined : clip(menu.ctx.quote || '', 120)
      },
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
        name: "mouse",
        size: 12
      }), "shift + right-click for the browser menu"),
      onClose: () => setMenu(null)
    }), annot && /*#__PURE__*/React.createElement(AnnotatePopover, {
      at: annot.at,
      anchor: {
        label: annot.ctx.label,
        quote: annot.ctx.quote
      },
      onClose: () => setAnnot(null),
      onSave: text => {
        onAnnotate && onAnnotate(toCommentAnchor(annot.ctx), text, annot.ctx.anchor);
        setAnnot(null);
        window.getSelection().removeAllRanges();
      }
    }));
    return {
      layer,
      resolve,
      copyLink,
      simulateOpen,
      articleProps: {
        onContextMenu,
        onMouseMove,
        onMouseLeave: e => {
          const t = e.relatedTarget;
          if (!(t && t.closest && t.closest('.lab-gutter'))) setGutter(null);
        }
      }
    };
  }
  Object.assign(window, {
    useReaderAnchors,
    buildHash,
    parseHash,
    copyToClipboard
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lab-blog/anchors.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lab-blog/app.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  /* App shell: routing between home and post, palette, toasts. */
  const {
    Toast
  } = window.Romeosarkar10xLabDesignSystem_d68f04;
  function App() {
    const [view, setView] = React.useState(() => location.hash.includes('b=') ? 'post' : 'home');
    const [slug, setSlug] = React.useState(POSTS[0].slug);
    const [palette, setPalette] = React.useState({
      open: false,
      q: ''
    });
    const [isFull, setIsFull] = React.useState(false);
    const [toastState, setToastState] = React.useState(null);
    const toast = React.useCallback(t => setToastState({
      ...t,
      key: Date.now()
    }), []);
    React.useEffect(() => {
      const onKey = e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          setPalette(p => ({
            open: !p.open,
            q: ''
          }));
        }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);
    const openPost = s => {
      setSlug(s);
      setView('post');
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (e) {}
      window.scrollTo({
        top: 0
      });
    };
    const goHome = () => {
      setView('home');
      window.scrollTo({
        top: 0
      });
    };
    const toggleFull = () => {
      try {
        if (!document.fullscreenElement) {
          (document.documentElement.requestFullscreen || (() => {})).call(document.documentElement);
          setIsFull(true);
        } else {
          (document.exitFullscreen || (() => {})).call(document);
          setIsFull(false);
        }
      } catch (e) {
        setIsFull(f => !f);
      }
    };
    const idx = POSTS.findIndex(p => p.slug === slug);
    const post = POSTS[idx] || POSTS[0];
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-app"
    }, /*#__PURE__*/React.createElement(LabHeader, {
      onHome: goHome,
      onOpenSearch: () => setPalette({
        open: true,
        q: ''
      }),
      onToggleFull: toggleFull,
      isFull: isFull
    }), /*#__PURE__*/React.createElement("div", {
      className: 'lab-shell' + (view === 'post' ? ' lab-shell--post' : '')
    }, /*#__PURE__*/React.createElement(LabLeftSidebar, {
      posts: POSTS,
      builds: BUILDS,
      activeSlug: view === 'post' ? slug : null,
      onSelect: openPost,
      onHome: goHome
    }), /*#__PURE__*/React.createElement("div", {
      className: "lab-content"
    }, view === 'home' ? /*#__PURE__*/React.createElement(HomeView, {
      posts: POSTS,
      builds: BUILDS,
      onSelect: openPost
    }) : /*#__PURE__*/React.createElement(PostView, {
      key: post.slug,
      post: post,
      prev: POSTS[idx + 1],
      next: POSTS[idx - 1],
      toast: toast,
      onSearch: q => setPalette({
        open: true,
        q
      })
    }))), /*#__PURE__*/React.createElement(LabCommandPalette, {
      open: palette.open,
      initialQuery: palette.q,
      onClose: () => setPalette({
        open: false,
        q: ''
      }),
      posts: POSTS,
      onSelect: openPost
    }), toastState && /*#__PURE__*/React.createElement(Toast, _extends({
      key: toastState.key
    }, toastState, {
      onClose: () => setToastState(null),
      onAction: () => {
        toastState.onAction && toastState.onAction();
        setToastState(null);
      }
    })));
  }
  ReactDOM.createRoot(document.getElementById('app-root')).render(/*#__PURE__*/React.createElement(App, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lab-blog/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lab-blog/chrome.jsx
try { (() => {
(() => {
  const {
    Logo,
    SearchBar,
    CommitBadge,
    ThemeToggle,
    IconButton,
    Tooltip,
    TreeNav,
    Tag,
    Icon,
    Kbd,
    Badge,
    Button
  } = window.Romeosarkar10xLabDesignSystem_d68f04;
  /* ================= chrome ================= */
  function LabHeader({
    onHome,
    onOpenSearch,
    onToggleFull,
    isFull
  }) {
    return /*#__PURE__*/React.createElement("header", {
      className: "lab-hd"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-hd__in"
    }, /*#__PURE__*/React.createElement("button", {
      className: "lab-hd__brand",
      onClick: onHome,
      "aria-label": "Home"
    }, /*#__PURE__*/React.createElement(Logo, {
      size: 19
    })), /*#__PURE__*/React.createElement("div", {
      className: "lab-hd__search"
    }, /*#__PURE__*/React.createElement(SearchBar, {
      onClick: onOpenSearch
    })), /*#__PURE__*/React.createElement("div", {
      className: "lab-hd__right"
    }, /*#__PURE__*/React.createElement("span", {
      className: "lab-hd__commit"
    }, /*#__PURE__*/React.createElement(CommitBadge, {
      version: "v2.3.1",
      sha: "4a9f2c1",
      status: "ok",
      href: "#commit"
    })), /*#__PURE__*/React.createElement("span", {
      className: "lab-hd__div"
    }), /*#__PURE__*/React.createElement(ThemeToggle, null), /*#__PURE__*/React.createElement(Tooltip, {
      label: "Fullscreen",
      side: "bottom"
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: isFull ? 'minimize' : 'maximize',
      label: "Fullscreen",
      onClick: onToggleFull
    })), /*#__PURE__*/React.createElement(Tooltip, {
      label: "Source on GitHub",
      side: "bottom"
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "github",
      label: "GitHub",
      onClick: () => window.open('https://github.com/romeosarkar10x/lab', '_blank')
    })))));
  }
  function LabLeftSidebar({
    posts,
    builds,
    activeSlug,
    onSelect,
    onHome
  }) {
    return /*#__PURE__*/React.createElement("aside", {
      className: "lab-left"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-left__scroll"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-left__group"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-left__group-h"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "book-open",
      size: 12
    }), "Topics"), /*#__PURE__*/React.createElement(TreeNav, {
      items: TOPIC_TREE,
      maxDepth: 3,
      activeId: activeSlug || undefined,
      onNavigate: node => {
        if (POST_SLUGS.has(node.id)) onSelect(node.id);
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "lab-left__group"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-left__group-h"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "folder",
      size: 12
    }), "Builds"), /*#__PURE__*/React.createElement(TreeNav, {
      items: BUILD_TREE,
      maxDepth: 3,
      onNavigate: () => {}
    })), /*#__PURE__*/React.createElement("div", {
      className: "lab-left__tags"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-left__tags-h"
    }, "Tags"), /*#__PURE__*/React.createElement("div", {
      className: "lab-left__tags-row"
    }, ['rust', 'systems', 'webgpu', 'compilers', 'editors', 'perf'].map(t => /*#__PURE__*/React.createElement(Tag, {
      as: "button",
      size: "sm",
      key: t
    }, t))))), /*#__PURE__*/React.createElement("div", {
      className: "lab-left__foot"
    }, /*#__PURE__*/React.createElement("a", {
      href: "#rss",
      className: "lab-left__foot-link"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "rss",
      size: 14
    }), "feed"), /*#__PURE__*/React.createElement("a", {
      href: "#gh",
      className: "lab-left__foot-link"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "github",
      size: 14
    }), "github")));
  }
  function LabCommandPalette({
    open,
    onClose,
    posts,
    onSelect,
    initialQuery = ''
  }) {
    const [q, setQ] = React.useState('');
    const [sel, setSel] = React.useState(0);
    const inputRef = React.useRef(null);
    const ql = q.trim().toLowerCase();
    const results = posts.filter(p => !ql || p.title.toLowerCase().includes(ql) || p.tags.join(' ').includes(ql));
    React.useEffect(() => {
      if (!open) return;
      setQ(initialQuery || '');
      setSel(0);
      const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
      return () => clearTimeout(t);
    }, [open, initialQuery]);
    React.useEffect(() => {
      setSel(0);
    }, [q]);
    React.useEffect(() => {
      if (!open) return;
      const onKey = e => {
        if (e.key === 'Escape') onClose();else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSel(s => Math.min(s + 1, results.length - 1));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSel(s => Math.max(s - 1, 0));
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const r = results[sel];
          if (r) {
            onSelect(r.slug);
            onClose();
          }
        }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [open, results, sel]); // eslint-disable-line

    if (!open) return null;
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-cmd",
      onMouseDown: onClose
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-cmd__panel",
      onMouseDown: e => e.stopPropagation()
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-cmd__input"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 18
    }), /*#__PURE__*/React.createElement("input", {
      ref: inputRef,
      placeholder: "search the lab\u2026",
      value: q,
      onChange: e => setQ(e.target.value)
    }), /*#__PURE__*/React.createElement(Kbd, null, "Esc")), /*#__PURE__*/React.createElement("div", {
      className: "lab-cmd__results"
    }, results.length === 0 && /*#__PURE__*/React.createElement("div", {
      className: "lab-cmd__empty"
    }, "no titles match \u201C", q, "\u201D \xB7 full-text search lands with the backend"), results.map((p, idx) => /*#__PURE__*/React.createElement("button", {
      key: p.slug,
      className: 'lab-cmd__item' + (idx === sel ? ' lab-cmd__item--active' : ''),
      onMouseEnter: () => setSel(idx),
      onClick: () => {
        onSelect(p.slug);
        onClose();
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "file-text",
      size: 16
    }), /*#__PURE__*/React.createElement("span", {
      className: "lab-cmd__item-t"
    }, p.title), /*#__PURE__*/React.createElement("span", {
      className: "lab-cmd__item-m"
    }, p.date)))), /*#__PURE__*/React.createElement("div", {
      className: "lab-cmd__foot"
    }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Kbd, {
      keys: "\u2191+\u2193"
    }), " navigate"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Kbd, null, "\u21B5"), " open"), /*#__PURE__*/React.createElement("span", {
      className: "lab-cmd__foot-by"
    }, "searching ", posts.length, " notes"))));
  }
  function ReadingProgress() {
    const [p, setP] = React.useState(0);
    React.useEffect(() => {
      let raf = 0;
      const on = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const h = document.documentElement;
          const max = h.scrollHeight - h.clientHeight;
          setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
        });
      };
      window.addEventListener('scroll', on, {
        passive: true
      });
      window.addEventListener('resize', on);
      on();
      return () => {
        window.removeEventListener('scroll', on);
        window.removeEventListener('resize', on);
        cancelAnimationFrame(raf);
      };
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-progress",
      style: {
        transform: `scaleX(${p})`
      },
      "aria-hidden": "true"
    });
  }

  /* ================= home ================= */
  function PostCard({
    post,
    onSelect
  }) {
    return /*#__PURE__*/React.createElement("article", {
      className: "lab-pc",
      onClick: () => onSelect(post.slug)
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-pc__meta"
    }, post.status && /*#__PURE__*/React.createElement(Badge, {
      variant: post.status.variant,
      dot: true
    }, post.status.label), /*#__PURE__*/React.createElement("span", {
      className: "lab-pc__date"
    }, post.date), /*#__PURE__*/React.createElement("span", {
      className: "lab-pc__dot"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, post.read, " min read")), /*#__PURE__*/React.createElement("h3", {
      className: "lab-pc__title"
    }, post.title), /*#__PURE__*/React.createElement("p", {
      className: "lab-pc__excerpt"
    }, post.excerpt), /*#__PURE__*/React.createElement("div", {
      className: "lab-pc__tags"
    }, post.tags.map(t => /*#__PURE__*/React.createElement(Tag, {
      as: "span",
      size: "sm",
      key: t
    }, t)), /*#__PURE__*/React.createElement("span", {
      className: "lab-pc__more"
    }, "read note ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 14
    }))));
  }
  function BuildCard({
    build
  }) {
    return /*#__PURE__*/React.createElement("a", {
      className: "lab-bc",
      href: "#build"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-bc__top"
    }, /*#__PURE__*/React.createElement("span", {
      className: "lab-bc__ico"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "folder",
      size: 16
    })), /*#__PURE__*/React.createElement("span", {
      className: "lab-bc__name"
    }, build.title), build.wip && /*#__PURE__*/React.createElement(Badge, {
      variant: "warning"
    }, "wip")), /*#__PURE__*/React.createElement("p", {
      className: "lab-bc__desc"
    }, build.desc), /*#__PURE__*/React.createElement("div", {
      className: "lab-bc__foot"
    }, /*#__PURE__*/React.createElement("span", {
      className: "lab-bc__lang"
    }, /*#__PURE__*/React.createElement("span", {
      className: "lab-bc__lang-dot",
      style: {
        background: build.color
      }
    }), build.lang), /*#__PURE__*/React.createElement("span", {
      className: "lab-bc__stars"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "star",
      size: 13
    }), build.stars)));
  }
  function HomeView({
    posts,
    builds,
    onSelect
  }) {
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-home"
    }, /*#__PURE__*/React.createElement("section", {
      className: "lab-hero grid-texture"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-hero__in"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono-label lab-hero__kicker"
    }, "romeosarkar10x-lab // est. 2023"), /*#__PURE__*/React.createElement("h1", {
      className: "lab-hero__title"
    }, "a lab notebook for", /*#__PURE__*/React.createElement("br", null), "things i build & break."), /*#__PURE__*/React.createElement("p", {
      className: "lab-hero__sub"
    }, "short writeups of experiments, dead ends, and the occasional thing that actually worked. mostly systems, graphics, and developer tools."), /*#__PURE__*/React.createElement("div", {
      className: "lab-hero__cta"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      hard: true,
      trailingIcon: "arrow-right",
      onClick: () => onSelect(posts[0].slug)
    }, "read the latest"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      leadingIcon: "rss",
      as: "a",
      href: "#feed"
    }, "subscribe")))), /*#__PURE__*/React.createElement("section", {
      className: "lab-sec"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-sec__head"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "lab-sec__title"
    }, "field notes"), /*#__PURE__*/React.createElement("a", {
      className: "lab-sec__all",
      href: "#all"
    }, "all ", posts.length, " notes ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 14
    }))), /*#__PURE__*/React.createElement("div", {
      className: "lab-notes"
    }, posts.map(p => /*#__PURE__*/React.createElement(PostCard, {
      key: p.slug,
      post: p,
      onSelect: onSelect
    })))), /*#__PURE__*/React.createElement("section", {
      className: "lab-sec"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-sec__head"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "lab-sec__title"
    }, "builds"), /*#__PURE__*/React.createElement("span", {
      className: "mono-label"
    }, "open source \xB7 mit")), /*#__PURE__*/React.createElement("div", {
      className: "lab-builds"
    }, builds.map(b => /*#__PURE__*/React.createElement(BuildCard, {
      key: b.title,
      build: b
    })))));
  }
  Object.assign(window, {
    LabHeader,
    LabLeftSidebar,
    LabCommandPalette,
    ReadingProgress,
    PostCard,
    BuildCard,
    HomeView
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lab-blog/chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lab-blog/data.jsx
try { (() => {
(() => {
  const NS = window.Romeosarkar10xLabDesignSystem_d68f04;
  /* ================= mock data ================= */
  const POSTS = [{
    slug: 'rope',
    title: 'a rope from scratch',
    date: 'May 28, 2026',
    month: 'May',
    read: 7,
    status: {
      label: 'new',
      variant: 'accent'
    },
    tags: ['rust', 'editors', 'systems'],
    excerpt: 'building the data structure every text editor secretly runs on — and the two unicode bugs that ate an evening each.'
  }, {
    slug: 'webgpu',
    title: 'a thousand particles in webgpu',
    date: 'Apr 14, 2026',
    month: 'Apr',
    read: 9,
    tags: ['webgpu', 'graphics'],
    excerpt: 'a compute-shader particle system that stays at 120fps. notes on storage buffers, workgroups, and why my first version melted.'
  }, {
    slug: 'planner',
    title: 'a tiny SQL query planner',
    date: 'Mar 30, 2026',
    month: 'Mar',
    read: 11,
    tags: ['databases', 'compilers'],
    excerpt: 'from parse tree to physical plan in ~800 lines. cost models, join ordering, and the moment it beat my hand-written loop.'
  }, {
    slug: 'raster',
    title: 'a software rasterizer, no gpu',
    date: 'Mar 02, 2026',
    month: 'Mar',
    read: 8,
    tags: ['graphics', 'c'],
    excerpt: 'triangles, barycentric coordinates, and a depth buffer — drawing a spinning model with nothing but a pixel array.'
  }, {
    slug: 'lsp',
    title: 'a language server in a weekend',
    date: 'Feb 11, 2026',
    month: 'Feb',
    read: 6,
    status: {
      label: 'updated',
      variant: 'info'
    },
    tags: ['tooling', 'rust'],
    excerpt: 'just enough of the LSP spec to get hovers and go-to-definition working in vscode for a toy language.'
  }, {
    slug: 'wasm',
    title: 'shipping rust to the browser',
    date: 'Jan 22, 2026',
    month: 'Jan',
    read: 5,
    tags: ['rust', 'wasm'],
    excerpt: 'wasm-bindgen, the size budget, and getting a 1.2MB binary down to 90KB without losing my mind.'
  }];
  const BUILDS = [{
    title: 'pidgin',
    desc: 'a toy relational db with a real query planner.',
    lang: 'Rust',
    color: '#d97706',
    stars: 412,
    wip: true
  }, {
    title: 'raster',
    desc: 'cpu triangle rasterizer in ~600 loc.',
    lang: 'C',
    color: '#6b7280',
    stars: 188
  }, {
    title: 'flick',
    desc: 'frame-accurate gif & video scrubber.',
    lang: 'TypeScript',
    color: '#2d7ff9',
    stars: 96
  }, {
    title: 'ropey-notes',
    desc: 'the editor experiments from these notes.',
    lang: 'Rust',
    color: '#d97706',
    stars: 233
  }];

  /* Topic hierarchy — learnings + experiments share one tree (same category).
     Depth-3 leaves whose id matches a post slug navigate to that post; nodes
     deeper than 3 collapse into their depth-3 parent (heading + count). */
  const TOPIC_TREE = [{
    id: 'learnings',
    label: 'learnings',
    icon: 'book-open',
    defaultOpen: true,
    children: [{
      id: 't-systems',
      label: 'systems',
      defaultOpen: true,
      children: [{
        id: 'rope',
        label: 'a rope from scratch',
        icon: 'file-text'
      }, {
        id: 't-mem',
        label: 'memory & allocators',
        children: [{
          id: 't-arenas',
          label: 'arena allocators',
          children: [{
            id: 't-bump',
            label: 'bump pointers'
          }, {
            id: 't-reset',
            label: 'reset & scopes'
          }]
        }, {
          id: 't-slabs',
          label: 'slab allocators'
        }]
      }, {
        id: 't-concurrency',
        label: 'concurrency',
        children: [{
          id: 't-locks',
          label: 'locks vs lock-free'
        }, {
          id: 't-channels',
          label: 'channels'
        }]
      }]
    }, {
      id: 't-graphics',
      label: 'graphics',
      children: [{
        id: 'raster',
        label: 'a software rasterizer',
        icon: 'file-text'
      }, {
        id: 't-shading',
        label: 'shading models',
        children: [{
          id: 't-brdf',
          label: 'brdf basics'
        }, {
          id: 't-pbr',
          label: 'physically-based'
        }]
      }]
    }]
  }, {
    id: 'experiments',
    label: 'experiments',
    icon: 'zap',
    defaultOpen: true,
    children: [{
      id: 'x-webgpu',
      label: 'webgpu',
      defaultOpen: true,
      children: [{
        id: 'webgpu',
        label: 'a thousand particles',
        icon: 'file-text'
      }, {
        id: 'x-reduce',
        label: 'parallel reduce'
      }]
    }, {
      id: 'x-compilers',
      label: 'compilers',
      children: [{
        id: 'planner',
        label: 'a tiny SQL query planner',
        icon: 'file-text'
      }, {
        id: 'lsp',
        label: 'a language server',
        icon: 'file-text'
      }]
    }, {
      id: 'x-wasm',
      label: 'wasm',
      children: [{
        id: 'wasm',
        label: 'shipping rust to the browser',
        icon: 'file-text'
      }]
    }]
  }];
  /* Builds — projects, each a tree of concepts; kept in their own branch. */
  const BUILD_TREE = [{
    id: 'b-pidgin',
    label: 'pidgin',
    icon: 'folder',
    meta: 'WIP',
    defaultOpen: true,
    children: [{
      id: 'b-planner',
      label: 'query planner',
      children: [{
        id: 'b-cost',
        label: 'cost model'
      }, {
        id: 'b-join',
        label: 'join ordering'
      }]
    }, {
      id: 'b-storage',
      label: 'storage engine'
    }]
  }, {
    id: 'b-raster',
    label: 'raster',
    icon: 'folder',
    children: [{
      id: 'b-trisetup',
      label: 'triangle setup'
    }]
  }, {
    id: 'b-flick',
    label: 'flick',
    icon: 'folder'
  }, {
    id: 'b-ropey',
    label: 'ropey-notes',
    icon: 'folder'
  }];
  const POST_SLUGS = new Set(POSTS.map(p => p.slug));
  Object.assign(window, {
    POSTS,
    BUILDS,
    TOPIC_TREE,
    BUILD_TREE,
    POST_SLUGS
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lab-blog/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lab-blog/post.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  /* The post view: article content (every block anchorable), right rail, comments. */
  const {
    Tag,
    Icon,
    Badge,
    CodeBlock,
    Callout,
    ContentTable,
    Figure,
    Blockquote,
    TableOfContents,
    Pagination,
    CommentThread,
    Breadcrumb,
    Avatar,
    Button,
    CodeTabs,
    Playground,
    DiffView,
    Details,
    Footnote,
    FootnoteList,
    Formula,
    Diagram,
    Slider,
    Chart,
    TerminalReplay,
    Quiz,
    Poll,
    TaskList,
    Term
  } = window.Romeosarkar10xLabDesignSystem_d68f04;
  const TOC = [{
    id: 'why',
    label: 'why a rope?',
    depth: 2
  }, {
    id: 'shape',
    label: 'the shape of it',
    depth: 2
  }, {
    id: 'split',
    label: 'splitting in O(log n)',
    depth: 2
  }, {
    id: 'leaf',
    label: 'how big is a leaf?',
    depth: 3
  }, {
    id: 'bench',
    label: 'microbenchmarks',
    depth: 3
  }, {
    id: 'pitfalls',
    label: 'pitfalls i hit',
    depth: 3
  }, {
    id: 'wrap',
    label: 'wrapping up',
    depth: 2
  }];
  const SPLIT_TS = `// split a rope at index i -> [left, right]
export function split(node, i) {
  if (node.kind === "leaf") {
    return [leaf(node.text.slice(0, i)),
            leaf(node.text.slice(i))]
  }
  if (i < node.weight) {
    const [l, r] = split(node.left, i)
    return [l, concat(r, node.right)]   // rebalance lazily
  }
  const [l, r] = split(node.right, i - node.weight)
  return [concat(node.left, l), r]
}`;
  const SPLIT_RS = `// split a rope at byte index i
pub fn split(node: Rc<Node>, i: usize) -> (Rc<Node>, Rc<Node>) {
    match &*node {
        Node::Leaf(text) => {
            let (l, r) = text.split_at(i);
            (leaf(l), leaf(r))
        }
        Node::Branch { left, right, weight } if i < *weight => {
            let (l, r) = split(left.clone(), i);
            (l, concat(r, right.clone()))
        }
        Node::Branch { left, right, weight } => {
            let (l, r) = split(right.clone(), i - weight);
            (concat(left.clone(), l), r)
        }
    }
}`;
  const SPLIT_PY = `# split a rope at index i -> (left, right)
def split(node, i):
    if node.is_leaf:
        return leaf(node.text[:i]), leaf(node.text[i:])
    if i < node.weight:
        l, r = split(node.left, i)
        return l, concat(r, node.right)
    l, r = split(node.right, i - node.weight)
    return concat(node.left, l), r`;
  const PG_TS = `interface Rope {
  text?: string;
  left?: Rope;
  right?: Rope;
  weight: number;
}
type Pair = [Rope, Rope];

const leaf = (text: string): Rope => ({ text, weight: text.length });
const len = (n: Rope): number =>
  n.text !== undefined ? n.text.length : n.weight + len(n.right);
const concat = (left: Rope, right: Rope): Rope =>
  ({ left, right, weight: len(left) });

function split(n: Rope, i: number): Pair {
  if (n.text !== undefined) return [leaf(n.text.slice(0, i)), leaf(n.text.slice(i))];
  if (i < n.weight) { const [l, r] = split(n.left, i); return [l, concat(r, n.right)]; }
  const [l, r] = split(n.right, i - n.weight);
  return [concat(n.left, l), r];
}
const str = (n: Rope): string => n.text ?? str(n.left) + str(n.right);

const rope = concat(leaf("hello, "), concat(leaf("rope "), leaf("world")));
const [a, b] = split(rope, 9);   // try other indices
console.log(JSON.stringify(str(a)), "|", JSON.stringify(str(b)));
console.log("root weight:", rope.weight, "· length:", len(rope));`;
  const PG_JS = PG_TS.replace(/interface Rope \{[\s\S]*?\}\ntype Pair = \[Rope, Rope\];\n\n/, '').replace(/: (Rope|number|string|Pair)(?=[ ,)=])/g, '').replace(/\(text: string\)/, '(text)');
  const BEFORE = `function splitLeaf(text, i) {
  return [text.slice(0, i), text.slice(i)]
}`;
  const AFTER = `function splitLeaf(text, i) {
  // snap i to the nearest grapheme boundary
  const seg = new Intl.Segmenter("en", { granularity: "grapheme" })
  let at = 0
  for (const { index } of seg.segment(text)) {
    if (index > i) break
    at = index
  }
  return [text.slice(0, at), text.slice(at)]
}`;
  const BENCH_STEPS = [{
    cmd: 'cargo bench --bench insert'
  }, {
    out: '   Compiling ropey-notes v0.3.0',
    tone: 'dim',
    delay: 500
  }, {
    out: '    Finished bench [optimized] target(s) in 4.21s',
    tone: 'dim',
    delay: 700
  }, {
    out: '     Running benches/insert.rs',
    tone: 'dim'
  }, {
    out: 'insert/string/2MB       time: [14.08 ms 14.21 ms 14.37 ms]',
    delay: 420
  }, {
    out: 'insert/string/8MB       time: [60.40 ms 61.02 ms 61.80 ms]',
    delay: 600
  }, {
    out: 'insert/rope/2MB         time: [0.881 ms 0.902 ms 0.930 ms]',
    tone: 'ok',
    delay: 300
  }, {
    out: 'insert/rope/8MB         time: [1.071 ms 1.104 ms 1.140 ms]',
    tone: 'ok',
    delay: 300
  }, {
    out: 'insert/rope+cache/8MB   time: [0.391 ms 0.402 ms 0.420 ms]  change: −63.6%',
    tone: 'ok',
    delay: 300
  }];
  const SIZES = [1, 2, 4, 8, 16, 32];
  function LeafDemo() {
    const [mb, setMb] = React.useState(8);
    const [k, setK] = React.useState(10);
    const leafB = 2 ** k,
      N = mb * 1024 * 1024;
    const leaves = Math.ceil(N / leafB),
      depth = Math.ceil(Math.log2(leaves));
    const rope = +(depth * 0.018 + leafB / 1024 * 0.35).toFixed(2);
    const str = +(mb * 7.4).toFixed(1);
    const sweet = k >= 9 && k <= 11;
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-demo"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-demo__h"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "adjustments",
      size: 13
    }), "try it \xB7 leaf size vs. depth"), /*#__PURE__*/React.createElement("div", {
      className: "lab-demo__ctl"
    }, /*#__PURE__*/React.createElement(Slider, {
      label: "buffer",
      min: 1,
      max: 64,
      value: mb,
      onChange: setMb,
      format: v => v + ' MB'
    }), /*#__PURE__*/React.createElement(Slider, {
      label: "leaf size",
      min: 6,
      max: 14,
      value: k,
      onChange: setK,
      format: v => 2 ** v >= 1024 ? 2 ** v / 1024 + ' KB' : 2 ** v + ' B',
      marks: ['64 B', '1 KB', '16 KB']
    })), /*#__PURE__*/React.createElement("div", {
      className: "lab-demo__stats"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "leaves"), /*#__PURE__*/React.createElement("b", null, leaves.toLocaleString())), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "tree depth"), /*#__PURE__*/React.createElement("b", null, depth)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "est. insert"), /*#__PURE__*/React.createElement("b", null, rope, " ms"))), /*#__PURE__*/React.createElement(Chart, {
      type: "bar",
      unit: " ms",
      data: [{
        label: 'string · ' + mb + 'MB',
        v: str
      }, {
        label: 'rope · ' + mb + 'MB',
        v: rope,
        hl: true
      }]
    }), /*#__PURE__*/React.createElement("div", {
      className: 'lab-demo__note' + (sweet ? ' lab-demo__note--ok' : '')
    }, /*#__PURE__*/React.createElement(Icon, {
      name: sweet ? 'check-circle' : 'info',
      size: 14
    }), sweet ? 'sweet spot: shallow tree, leaves small enough to copy in one cache-friendly memmove.' : k < 9 ? 'tiny leaves: the tree gets deep and pointer-chasing dominates.' : 'huge leaves: every edit copies a big chunk — you\u2019re drifting back toward a flat string.'));
  }
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const INITIAL_COMMENTS = () => [{
    id: 'c1',
    author: 'romeo',
    isAuthor: true,
    time: '2d ago',
    body: 'the <code>concat</code> trick is the whole game — everything else is bookkeeping.',
    reactions: [{
      type: 'rocket',
      count: 5,
      mine: true
    }, {
      type: '+1',
      count: 3
    }],
    replies: [{
      author: 'sam',
      time: '1d ago',
      body: 'wait, how do you keep it balanced without rotations?'
    }, {
      author: 'romeo',
      isAuthor: true,
      op: true,
      time: '1d ago',
      body: 'lazy rebalance — only when a subtree blows past a height cap.'
    }]
  }, {
    id: 'c2',
    author: 'sam',
    time: '1d ago',
    anchor: {
      kind: 'lines',
      label: 'rope.ts · L7–L8',
      quote: '  if (i < node.weight) {\n    const [l, r] = split(node.left, i)',
      hash: buildHash({
        block: 'c-split',
        lines: [7, 8]
      })
    },
    body: 'what happens when <code>i === weight</code> exactly? looks like it recurses right with <code>i = 0</code>.',
    replies: [{
      author: 'romeo',
      isAuthor: true,
      op: true,
      time: '20h ago',
      body: 'it does — <code>split(right, 0)</code> hands back an empty left leaf. harmless but wasteful; fast path is on the part-2 list.'
    }]
  }, {
    id: 'c3',
    author: 'ada',
    time: '1d ago',
    anchor: {
      kind: 'text',
      label: 'highlight · in “pitfalls i hit”',
      quote: 'split on grapheme boundaries',
      hash: buildHash({
        block: 'l-pitfalls',
        q: 'split on grapheme boundaries'
      })
    },
    body: 'ported this to rust over the weekend. one note: <code>Intl.Segmenter</code>-style segmentation is slow in hot loops, so cache boundaries per leaf.',
    reactions: [{
      type: 'heart',
      count: 4
    }, {
      type: 'hooray',
      count: 2
    }]
  }, {
    id: 'c4',
    author: 'lin',
    time: '6h ago',
    body: 'quick poll for whoever’s following along:',
    poll: {
      question: 'what do you edit code in day to day?',
      options: [{
        label: 'vscode',
        votes: 14
      }, {
        label: 'neovim',
        votes: 11
      }, {
        label: 'helix',
        votes: 6
      }, {
        label: 'emacs',
        votes: 4
      }],
      closes: 'closes in 2 days'
    }
  }];
  function PostView({
    post,
    prev,
    next,
    onSearch,
    toast
  }) {
    const articleRef = React.useRef(null);
    const composerRef = React.useRef(null);
    const commentsRef = React.useRef(null);
    const [lineSel, setLineSel] = React.useState({});
    const [comments, setComments] = React.useState(INITIAL_COMMENTS);
    const [quote, setQuote] = React.useState(null);
    const [annots, setAnnots] = React.useState([]);
    const [composerHl, setComposerHl] = React.useState(false);
    const scrollToEl = (el, off = 140) => el && window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - off,
      behavior: 'smooth'
    });
    const onLines = React.useCallback((id, r) => setLineSel(s => ({
      ...s,
      [id]: r
    })), []);
    const anchors = useReaderAnchors({
      articleRef,
      onLines,
      toast,
      annotations: annots,
      onSearch,
      onQuote: a => {
        setQuote(a);
        scrollToEl(composerRef.current, 200);
        setComposerHl(true);
        setTimeout(() => setComposerHl(false), 1600);
        setTimeout(() => {
          const ta = composerRef.current && composerRef.current.querySelector('textarea');
          ta && ta.focus({
            preventScroll: true
          });
        }, 500);
      },
      onAnnotate: (a, text, raw) => {
        const id = 'n' + Date.now();
        setComments(c => [...c, {
          id,
          author: 'you',
          time: 'just now',
          body: esc(text),
          anchor: a,
          isNew: true
        }]);
        if (raw.q) setAnnots(x => [...x, raw]);
        toast({
          icon: 'message-plus',
          message: 'Annotation posted to the thread',
          action: 'view',
          onAction: () => scrollToEl(commentsRef.current && commentsRef.current.querySelector('.r10-comments__list > li:last-child'), 200)
        });
      },
      onEdit: () => toast({
        icon: 'pencil',
        message: 'Edit mode is the next stage — this block will open in the editor'
      })
    });
    React.useEffect(() => {
      if (location.hash && location.hash.length > 1) {
        const t = setTimeout(() => anchors.resolve(location.hash, {
          smooth: false
        }), 400);
        return () => clearTimeout(t);
      }
    }, []); // eslint-disable-line
    const copyLine = id => r => anchors.copyLink({
      block: id,
      lines: r
    }, 'Line link');
    const submit = (text, q) => {
      setComments(c => [...c, {
        id: 'n' + Date.now(),
        author: 'you',
        time: 'just now',
        body: esc(text || '↑'),
        anchor: q || undefined,
        isNew: true
      }]);
      setQuote(null);
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "lab-post-wrap"
    }, /*#__PURE__*/React.createElement(ReadingProgress, null), /*#__PURE__*/React.createElement(Breadcrumb, {
      items: [{
        label: 'lab',
        href: '#',
        icon: 'terminal'
      }, {
        label: 'field notes',
        href: '#'
      }, {
        label: post.title
      }]
    }), /*#__PURE__*/React.createElement("header", {
      className: "lab-post__head"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lab-post__meta"
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "accent",
      dot: true
    }, "field note"), /*#__PURE__*/React.createElement("span", null, post.date), /*#__PURE__*/React.createElement("span", {
      className: "lab-pc__dot"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, post.read, " min read"), /*#__PURE__*/React.createElement("span", {
      className: "lab-pc__dot"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "lab-post__sha"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "git-commit",
      size: 13
    }), "rev 14")), /*#__PURE__*/React.createElement("h1", {
      className: "lab-post__title"
    }, post.title), /*#__PURE__*/React.createElement("p", {
      className: "lab-post__standfirst"
    }, post.excerpt), /*#__PURE__*/React.createElement("div", {
      className: "lab-post__byline"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: "Romeo Sarkar",
      size: 30,
      ring: true
    }), /*#__PURE__*/React.createElement("span", {
      className: "l