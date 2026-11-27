(() => {
/* Reader anchoring: linkable blocks / code lines / table rows / text quotes,
   landing highlight, hover gutter, custom context menu, annotation popover. */
const { ContextMenu, Icon, Button } = window.Romeosarkar10xLabDesignSystem_d68f04;

const KIND_NAMES = { p: 'paragraph', ul: 'list', ol: 'list', code: 'code', callout: 'callout', figure: 'figure', table: 'table', quote: 'quote',
  diagram: 'diagram', formula: 'formula', quiz: 'quiz', poll: 'poll', tasks: 'checklist', terminal: 'terminal', diff: 'diff', playground: 'playground', demo: 'demo', details: 'details', tabs: 'code' };
const fmtL = (r) => (r[0] === r[1] ? 'L' + r[0] : 'L' + r[0] + '–L' + r[1]);
const headingText = (h) => h.textContent.replace(/#\s*$/, '').trim();
const isHeading = (el) => /^H[1-4]$/.test(el.tagName);
const nodeEl = (n) => (n && n.nodeType === 3 ? n.parentElement : n);
const clip = (s, n = 140) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

function blockLabel(el, article) {
  if (isHeading(el)) return '§ ' + headingText(el);
  const kind = el.dataset.kind || el.tagName.toLowerCase();
  if (el.dataset.label) return el.dataset.label;
  let sec = null;
  article.querySelectorAll('h2[data-block],h3[data-block]').forEach((h) => { if (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) sec = h; });
  return (KIND_NAMES[kind] || kind) + (sec ? ' · in “' + headingText(sec) + '”' : '');
}

function buildHash(a) {
  const p = new URLSearchParams();
  p.set('b', a.block);
  if (a.lines) p.set('L', a.lines[0] + (a.lines[1] !== a.lines[0] ? '-' + a.lines[1] : ''));
  if (a.row) p.set('r', String(a.row));
  if (a.q) { p.set('q', a.q); if (a.qp) p.set('qp', a.qp); if (a.qs) p.set('qs', a.qs); }
  return '#' + p.toString();
}
function parseHash(h) {
  if (!h || h.length < 2) return null;
  const s = h.slice(1);
  if (!/(^|&)b=/.test(s)) return { block: decodeURIComponent(s), heading: true };
  const p = new URLSearchParams(s);
  const L = p.get('L');
  return {
    block: p.get('b'), row: p.get('r') ? +p.get('r') : null,
    lines: L ? L.split('-').map(Number).concat(L.includes('-') ? [] : [Number(L)]).slice(0, 2) : null,
    q: p.get('q'), qp: p.get('qp') || '', qs: p.get('qs') || '',
  };
}

/* text-quote anchoring: find exact text (disambiguated by prefix/suffix) inside root */
function findQuote(root, q, qp = '', qs = '') {
  if (!root || !q) return null;
  const nodes = []; let full = '';
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { nodes.push({ n: w.currentNode, at: full.length }); full += w.currentNode.data; }
  let start = full.indexOf(qp + q + qs);
  if (start >= 0) start += qp.length; else start = full.indexOf(q);
  if (start < 0) return null;
  const end = start + q.length;
  const locate = (off) => { for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i].at <= off) return [nodes[i].n, Math.min(off - nodes[i].at, nodes[i].n.data.length)]; return null; };
  const a = locate(start), b = locate(end);
  if (!a || !b) return null;
  const r = document.createRange(); r.setStart(a[0], a[1]); r.setEnd(b[0], b[1]);
  return r;
}
function quoteFromRange(block, range) {
  const q = clip(range.toString().replace(/\s+/g, ' ').trim(), 300);
  const pre = document.createRange(); pre.setStart(block, 0); pre.setEnd(range.startContainer, range.startOffset);
  const post = document.createRange(); post.setStart(range.endContainer, range.endOffset); post.setEnd(block, block.childNodes.length);
  return { q, qp: pre.toString().slice(-24), qs: post.toString().slice(0, 24) };
}
const docRect = (r, pad = 0) => ({ x: r.left + window.scrollX - pad, y: r.top + window.scrollY - pad, w: r.width + pad * 2, h: r.height + pad * 2 });

async function copyToClipboard(text, html) {
  try {
    if (html && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([text], { type: 'text/plain' }) })]);
      return;
    }
    await navigator.clipboard.writeText(text); return;
  } catch (e) { /* fall through */ }
  const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
  document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
}
const baseUrl = () => location.href.split('#')[0];

function AnnotatePopover({ at, anchor, onSave, onClose }) {
  const [v, setV] = React.useState('');
  const ref = React.useRef(null);
  React.useEffect(() => { const t = setTimeout(() => ref.current && ref.current.focus(), 30); return () => clearTimeout(t); }, []);
  const left = Math.max(12, Math.min(at.x, window.innerWidth - 352)), top = Math.min(at.y + 10, window.innerHeight - 230);
  return (
    <div className="lab-annot" style={{ left, top }} onMouseDown={(e) => e.stopPropagation()}>
      <div className="lab-annot__h"><Icon name="message-plus" size={13} />annotate · {anchor.label}</div>
      {anchor.quote && <div className="lab-annot__q">“{clip(anchor.quote, 110)}”</div>}
      <textarea ref={ref} value={v} onChange={(e) => setV(e.target.value)} placeholder="leave a note on this…"
        onKeyDown={(e) => { if (e.key === 'Escape') onClose(); if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && v.trim()) onSave(v.trim()); }} />
      <div className="lab-annot__f">
        <span>⌘↵ to post</span>
        <Button variant="ghost" size="sm" onClick={onClose}>cancel</Button>
        <Button variant="primary" size="sm" disabled={!v.trim()} onClick={() => onSave(v.trim())}>annotate</Button>
      </div>
    </div>
  );
}

/**
 * Wires a post article for anchoring. The article element needs `data-article`;
 * linkable children need `data-block="<stable id>"` (+ optional data-kind / data-label).
 */
function useReaderAnchors({ articleRef, onLines, onQuote, onAnnotate, onSearch, onEdit, toast, annotations = [] }) {
  const [flash, setFlash] = React.useState(null);
  const [menu, setMenu] = React.useState(null);
  const [gutter, setGutter] = React.useState(null);
  const [annot, setAnnot] = React.useState(null);
  const flashT = React.useRef([]);

  const resolve = React.useCallback((hash, { smooth = true } = {}) => {
    const a = parseHash(hash); const art = articleRef.current;
    if (!a || !art) return false;
    let el = art.querySelector(`[data-block="${CSS.escape(a.block)}"]`) || (a.heading ? document.getElementById(a.block) : null);
    let rects = [];
    if (a.q) {
      const r = findQuote(el, a.q, a.qp, a.qs) || findQuote(art, a.q, a.qp, a.qs);   // fallback: block moved/renamed
      if (r) rects = Array.from(r.getClientRects()).filter((x) => x.width > 1).map((x) => docRect(x, 2));
      if (r && !el) el = nodeEl(r.startContainer);
    }
    if (!el) { toast({ icon: 'alert-circle', message: 'That spot no longer exists in this post' }); return false; }
    if (!rects.length && a.lines) {
      const [s, e] = a.lines;
      el.querySelectorAll('[data-line]').forEach((ln) => { const n = +ln.dataset.line; if (n >= s && n <= e) rects.push(docRect(ln.getBoundingClientRect())); });
      onLines && onLines(a.block, [s, e]);
    }
    if (!rects.length && a.row) { const tr = el.querySelectorAll('tbody tr')[a.row - 1]; if (tr) rects = [docRect(tr.getBoundingClientRect(), 1)]; }
    if (!rects.length) rects = [docRect(el.getBoundingClientRect(), isHeading(el) ? 6 : 8)];
    const top = Math.min(...rects.map((r) => r.y));
    window.scrollTo({ top: Math.max(0, top - window.innerHeight * 0.3), behavior: smooth ? 'smooth' : 'auto' });
    flashT.current.forEach(clearTimeout);
    setFlash({ id: Date.now(), rects, fading: false, text: !!a.q });
    flashT.current = [setTimeout(() => setFlash((f) => f && { ...f, fading: true }), 2600), setTimeout(() => setFlash(null), 3500)];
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
    const ranges = annotations.map((an) => {
      const el = articleRef.current.querySelector(`[data-block="${CSS.escape(an.block)}"]`);
      return an.q ? findQuote(el, an.q, an.qp, an.qs) : null;
    }).filter(Boolean);
    CSS.highlights.set('lab-annot', new Highlight(...ranges));
  });

  const simulateOpen = (hash) => {
    window.getSelection().removeAllRanges();
    window.scrollTo({ top: 0 });
    try { history.replaceState(null, '', hash); } catch (e) {}
    setTimeout(() => resolve(hash), 420);
  };
  const copyLink = (anchor, what = 'Link') => {
    const hash = buildHash(anchor);
    copyToClipboard(baseUrl() + hash);
    toast({ message: what + ' copied', detail: decodeURIComponent(hash), action: 'open as a reader', onAction: () => simulateOpen(hash) });
  };
  const toCommentAnchor = (ctx) => ({ kind: ctx.kind, label: ctx.label, quote: ctx.quote, hash: buildHash(ctx.anchor) });

  /* figure out what was right-clicked */
  const readContext = (e) => {
    const art = articleRef.current;
    const sel = window.getSelection();
    let range = sel && sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0) : null;
    if (range && !art.contains(range.commonAncestorContainer)) range = null;
    const block = (range && nodeEl(range.startContainer).closest('[data-block]')) || e.target.closest('[data-block]');
    if (!block) return null;
    const id = block.dataset.block, kind = block.dataset.kind || block.tagName.toLowerCase();
    const isCode = !!block.querySelector('[data-line]');
    const label = blockLabel(block, art);
    if (isCode) {
      const lnOf = (n) => { const l = nodeEl(n) && nodeEl(n).closest('[data-line]'); return l ? +l.dataset.line : null; };
      let lines = null;
      if (range) { const a = lnOf(range.startContainer), b = lnOf(range.endContainer); if (a && b) lines = [Math.min(a, b), Math.max(a, b)]; }
      const hit = e.target.closest('[data-line]');
      const cur = block.querySelectorAll('[data-sel="true"]');
      if (!lines && cur.length) { const ns = Array.from(cur).map((x) => +x.dataset.line); if (!hit || ns.includes(+hit.dataset.line)) lines = [Math.min(...ns), Math.max(...ns)]; }
      if (!lines && hit) lines = [+hit.dataset.line, +hit.dataset.line];
      const file = block.dataset.file || 'code';
      if (lines) {
        const txt = Array.from(block.querySelectorAll('[data-line]')).filter((l) => +l.dataset.line >= lines[0] && +l.dataset.line <= lines[1])
          .map((l) => (l.querySelector('.r10-cb__code') || l).textContent).join('\n');
        return { kind: 'lines', block: block, id, anchor: { block: id, lines }, label: file + ' · ' + fmtL(lines), quote: txt, plain: txt, icon: 'code' };
      }
    }
    if (range && range.toString().trim()) {
      const qq = quoteFromRange(block, range);
      const frag = document.createElement('div'); frag.appendChild(range.cloneContents());
      return { kind: 'text', block, id, anchor: { block: id, ...qq }, label: isHeading(block) ? 'highlight · in “' + headingText(block) + '”' : label.replace(/^[a-z]+/, 'highlight'), quote: qq.q, plain: range.toString(), html: frag.innerHTML, icon: 'highlight' };
    }
    const tr = e.target.closest('tbody tr');
    if (tr && block.contains(tr)) {
      const row = Array.from(tr.parentElement.children).indexOf(tr) + 1;
      const txt = Array.from(tr.children).map((c) => c.textContent.trim()).join(' · ');
      return { kind: 'row', block, id, anchor: { block: id, row }, label: 'table · row ' + row, quote: txt, plain: txt.replace(/ · /g, '\t'), html: '<table>' + tr.outerHTML + '</table>', icon: 'table' };
    }
    const txt = block.innerText.replace(/#\s*$/, '').trim();
    return { kind: isHeading(block) ? 'heading' : 'block', block, id, anchor: { block: id }, label, quote: clip(txt.replace(/\s+/g, ' '), 140), plain: txt, html: block.outerHTML, icon: isHeading(block) ? 'hash' : 'pilcrow' };
  };

  const onContextMenu = (e) => {
    if (e.shiftKey) return;                       // shift+right-click → native menu
    const ctx = readContext(e);
    if (!ctx) return;
    e.preventDefault();
    const items = [{ heading: 'link' }];
    if (ctx.kind === 'text') items.push({ label: 'Copy link to highlight', icon: 'highlight', shortcut: '⌘+⇧+C', onSelect: () => copyLink(ctx.anchor, 'Highlight link') });
    if (ctx.kind === 'lines') items.push({ label: 'Copy link to ' + fmtL(ctx.anchor.lines), icon: 'code', onSelect: () => { onLines && onLines(ctx.id, ctx.anchor.lines); copyLink(ctx.anchor, 'Line link'); } });
    if (ctx.kind === 'row') items.push({ label: 'Copy link to row ' + ctx.anchor.row, icon: 'table', onSelect: () => copyLink(ctx.anchor, 'Row link') });
    items.push({ label: ctx.kind === 'heading' ? 'Copy link to section' : 'Copy link to block', icon: 'link', onSelect: () => copyLink({ block: ctx.id }, ctx.kind === 'heading' ? 'Section link' : 'Block link') });
    items.push('divider', { heading: 'copy' });
    if (ctx.kind === 'lines') items.push({ label: ctx.anchor.lines[0] === ctx.anchor.lines[1] ? 'Copy line' : 'Copy lines', icon: 'copy', hint: fmtL(ctx.anchor.lines), onSelect: () => { copyToClipboard(ctx.plain); toast({ message: 'Code copied' }); } });
    if (ctx.kind !== 'lines') items.push({
      label: 'Copy as rich text', icon: 'clipboard', hint: 'with source',
      onSelect: () => {
        const url = baseUrl() + buildHash(ctx.anchor);
        copyToClipboard(ctx.plain + '\n\n— ' + url, (ctx.html || '') + `<p><a href="${url}">— romeosarkar10x-lab</a></p>`);
        toast({ message: 'Copied as rich text with a link back' });
      },
    });
    items.push('divider', { heading: 'discuss' });
    items.push({ label: 'Quote in comment', icon: 'quote', onSelect: () => onQuote && onQuote(toCommentAnchor(ctx)) });
    items.push({ label: 'Add annotation', icon: 'message-plus', onSelect: () => setAnnot({ at: { x: e.clientX, y: e.clientY }, ctx }) });
    items.push('divider');
    if (ctx.kind === 'text') items.push({ label: 'Search the lab for “' + clip(ctx.quote, 22) + '”', icon: 'search', onSelect: () => onSearch && onSearch(ctx.quote) });
    items.push({ label: 'Edit this block', icon: 'pencil', shortcut: 'E', onSelect: () => onEdit && onEdit(ctx) });
    setMenu({ x: e.clientX, y: e.clientY, ctx, items });
  };

  const onMouseMove = (e) => {
    if (menu) return;
    const art = articleRef.current; if (!art) return;
    const b = e.target.closest && e.target.closest('[data-block]');
    if (!b || isHeading(b)) { if (b && isHeading(b)) setGutter(null); return; }
    if (gutter && gutter.id === b.dataset.block) return;
    const r = b.getBoundingClientRect(), ar = art.getBoundingClientRect();
    setGutter({ id: b.dataset.block, x: ar.left + window.scrollX - 36, y: r.top + window.scrollY + (b.dataset.kind === 'p' || !b.dataset.kind ? 2 : 6), label: blockLabel(b, art) });
  };

  const layer = (
    <>
      <div className="lab-layer" aria-hidden="true">
        {flash && flash.rects.map((r, i) => (
          <div key={flash.id + '-' + i} className={'lab-flash' + (flash.text ? ' lab-flash--text' : '') + (flash.fading ? ' lab-flash--out' : '')}
            style={{ left: r.x, top: r.y, width: r.w, height: r.h }} />
        ))}
      </div>
      {gutter && (
        <button className="lab-gutter" style={{ left: gutter.x, top: gutter.y }} title={'Copy link to ' + gutter.label}
          onClick={() => copyLink({ block: gutter.id }, 'Block link')} onMouseDown={(e) => e.preventDefault()}
          onMouseLeave={(e) => { const t = e.relatedTarget; if (!(t && t.closest && t.closest('[data-article]'))) setGutter(null); }}>
          <Icon name="link" size={14} />
        </button>
      )}
      {menu && (
        <ContextMenu x={menu.x} y={menu.y} items={menu.items}
          context={{ icon: menu.ctx.icon, label: menu.ctx.label, quote: menu.ctx.kind === 'heading' ? undefined : clip(menu.ctx.quote || '', 120) }}
          footer={<><Icon name="mouse" size={12} />shift + right-click for the browser menu</>}
          onClose={() => setMenu(null)} />
      )}
      {annot && (
        <AnnotatePopover at={annot.at} anchor={{ label: annot.ctx.label, quote: annot.ctx.quote }} onClose={() => setAnnot(null)}
          onSave={(text) => { onAnnotate && onAnnotate(toCommentAnchor(annot.ctx), text, annot.ctx.anchor); setAnnot(null); window.getSelection().removeAllRanges(); }} />
      )}
    </>
  );

  return {
    layer, resolve, copyLink, simulateOpen,
    articleProps: { onContextMenu, onMouseMove, onMouseLeave: (e) => { const t = e.relatedTarget; if (!(t && t.closest && t.closest('.lab-gutter'))) setGutter(null); } },
  };
}

Object.assign(window, { useReaderAnchors, buildHash, parseHash, copyToClipboard });

})();
