import React from 'react';
import { Icon } from '../core/Icon';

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
  const s = document.createElement('style'); s.id = 'r10-cb-css'; s.textContent = CSS; document.head.appendChild(s);
}

const KW = new Set(('const let var function return if else for while do new class extends import export from default async await yield of in typeof instanceof try catch throw switch case break continue this null true false undefined void delete fn pub struct impl use match mut def lambda type interface enum public private static package' ).split(' '));
const HASH_LANGS = new Set(['bash', 'sh', 'shell', 'zsh', 'python', 'py', 'ruby', 'rb', 'toml', 'yaml', 'yml', 'ini', 'rust', 'r']);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlightLine(line, lang) {
  const hash = HASH_LANGS.has((lang || '').toLowerCase());
  const specs = [
    ['com', hash ? /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)/y : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/y],
    ['str', /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/y],
    ['num', /(\b0x[0-9a-fA-F]+|\b\d[\d_]*(?:\.\d+)?\b)/y],
    ['word', /([A-Za-z_$][\w$]*)/y],
    ['ws', /(\s+)/y],
    ['any', /([^\s\w$])/y],
  ];
  let i = 0, out = '';
  while (i < line.length) {
    let matched = false;
    for (const [kind, re] of specs) {
      re.lastIndex = i;
      const m = re.exec(line);
      if (m && m.index === i) {
        const t = m[0];
        if (kind === 'com') out += `<span class="tk-com">${esc(t)}</span>`;
        else if (kind === 'str') out += `<span class="tk-str">${esc(t)}</span>`;
        else if (kind === 'num') out += `<span class="tk-num">${esc(t)}</span>`;
        else if (kind === 'word') {
          if (KW.has(t)) out += `<span class="tk-kw">${esc(t)}</span>`;
          else if (/^[A-Z]/.test(t)) out += `<span class="tk-cls">${esc(t)}</span>`;
          else if (line[i + t.length] === '(') out += `<span class="tk-fn">${esc(t)}</span>`;
          else out += esc(t);
        } else if (kind === 'any') out += `<span class="tk-punct">${esc(t)}</span>`;
        else out += esc(t);
        i += t.length; matched = true; break;
      }
    }
    if (!matched) { out += esc(line[i]); i++; }
  }
  return out || '&nbsp;';
}

/** Format a 1-based line range as "L8" or "L8–L11". */
export const fmtLines = (r) => !r ? '' : (r[0] === r[1] ? 'L' + r[0] : 'L' + r[0] + '–L' + r[1]);

/**
 * Syntax-highlighted code block: filename bar, language tag, copy, line numbers + highlights.
 * With `selectable`, clicking a line number selects it (shift-click extends to a range);
 * the bar shows a link chip for the selection. Lines carry `data-line` for anchoring.
 */
export function CodeBlock({
  code = '', lang = 'text', filename, showLineNumbers = true, highlightLines = [],
  copyable = true, html, selectable = false, selectedLines, onSelectLines, onCopyLineLink,
  className = '', ...rest
}) {
  const [ok, setOk] = React.useState(false);
  const [innerSel, setInnerSel] = React.useState(null);
  const sel = selectedLines !== undefined ? selectedLines : innerSel;
  const setSel = (r) => { if (selectedLines === undefined) setInnerSel(r); onSelectLines && onSelectLines(r); };
  const lines = String(code).replace(/\n$/, '').split('\n');
  const copy = () => {
    try { navigator.clipboard.writeText(code); } catch (e) {}
    setOk(true); setTimeout(() => setOk(false), 1400);
  };
  const clickLn = (n, e) => {
    if (e.shiftKey && sel) setSel([Math.min(sel[0], n), Math.max(sel[1], n)]);
    else if (sel && sel[0] === n && sel[1] === n) setSel(null);
    else setSel([n, n]);
  };
  const inSel = (n) => !!sel && n >= sel[0] && n <= sel[1];
  return (
    <div className={['r10-cb', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-cb__bar">
        <div className="r10-cb__dots"><span className="r10-cb__dot" /><span className="r10-cb__dot" /><span className="r10-cb__dot" /></div>
        {filename && <span className="r10-cb__file">{filename}</span>}
        <span className="r10-cb__spacer" />
        {sel && (
          <span className="r10-cb__sel" role="button" tabIndex={0} title="Copy link to these lines" onClick={() => onCopyLineLink && onCopyLineLink(sel)}>
            <Icon name="link" size={12} />{fmtLines(sel)}
            <span className="r10-cb__sel-x" aria-label="Clear selection" onClick={(e) => { e.stopPropagation(); setSel(null); }}><Icon name="x" size={12} /></span>
          </span>
        )}
        <span className="r10-cb__lang">{lang}</span>
        {copyable && (
          <button type="button" className={['r10-cb__copy', ok && 'r10-cb__copy--ok'].filter(Boolean).join(' ')} onClick={copy} aria-label="Copy code">
            <Icon name={ok ? 'check' : 'copy'} size={15} />
          </button>
        )}
      </div>
      <div className="r10-cb__scroll">
        {html
          ? <div className="r10-cb__line"><span className="r10-cb__code" dangerouslySetInnerHTML={{ __html: html }} /></div>
          : lines.map((ln, idx) => {
            const n = idx + 1;
            return (
              <div className="r10-cb__line" key={idx} data-line={n} data-hl={highlightLines.includes(n)} data-sel={inSel(n)}>
                {showLineNumbers && (selectable
                  ? <button type="button" className="r10-cb__ln r10-cb__ln--btn" onClick={(e) => clickLn(n, e)} aria-label={'Select line ' + n}>{n}</button>
                  : <span className="r10-cb__ln">{n}</span>)}
                <span className="r10-cb__code" dangerouslySetInnerHTML={{ __html: highlightLine(ln, lang) }} />
              </div>
            );
          })}
      </div>
    </div>
  );
}
