(() => {
/* The post view: article content (every block anchorable), right rail, comments. */
const {
  Tag, Icon, Badge, CodeBlock, Callout, ContentTable, Figure, Blockquote, TableOfContents, Pagination,
  CommentThread, Breadcrumb, Avatar, Button, CodeTabs, Playground, DiffView, Details, Footnote, FootnoteList,
  Formula, Diagram, Slider, Chart, TerminalReplay, Quiz, Poll, TaskList, Term,
} = window.Romeosarkar10xLabDesignSystem_d68f04;

const TOC = [
  { id: 'why', label: 'why a rope?', depth: 2 },
  { id: 'shape', label: 'the shape of it', depth: 2 },
  { id: 'split', label: 'splitting in O(log n)', depth: 2 },
  { id: 'leaf', label: 'how big is a leaf?', depth: 3 },
  { id: 'bench', label: 'microbenchmarks', depth: 3 },
  { id: 'pitfalls', label: 'pitfalls i hit', depth: 3 },
  { id: 'wrap', label: 'wrapping up', depth: 2 },
];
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
const PG_JS = PG_TS.replace(/interface Rope \{[\s\S]*?\}\ntype Pair = \[Rope, Rope\];\n\n/, '')
  .replace(/: (Rope|number|string|Pair)(?=[ ,)=])/g, '').replace(/\(text: string\)/, '(text)');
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
const BENCH_STEPS = [
  { cmd: 'cargo bench --bench insert' },
  { out: '   Compiling ropey-notes v0.3.0', tone: 'dim', delay: 500 },
  { out: '    Finished bench [optimized] target(s) in 4.21s', tone: 'dim', delay: 700 },
  { out: '     Running benches/insert.rs', tone: 'dim' },
  { out: 'insert/string/2MB       time: [14.08 ms 14.21 ms 14.37 ms]', delay: 420 },
  { out: 'insert/string/8MB       time: [60.40 ms 61.02 ms 61.80 ms]', delay: 600 },
  { out: 'insert/rope/2MB         time: [0.881 ms 0.902 ms 0.930 ms]', tone: 'ok', delay: 300 },
  { out: 'insert/rope/8MB         time: [1.071 ms 1.104 ms 1.140 ms]', tone: 'ok', delay: 300 },
  { out: 'insert/rope+cache/8MB   time: [0.391 ms 0.402 ms 0.420 ms]  change: −63.6%', tone: 'ok', delay: 300 },
];
const SIZES = [1, 2, 4, 8, 16, 32];

function LeafDemo() {
  const [mb, setMb] = React.useState(8);
  const [k, setK] = React.useState(10);
  const leafB = 2 ** k, N = mb * 1024 * 1024;
  const leaves = Math.ceil(N / leafB), depth = Math.ceil(Math.log2(leaves));
  const rope = +(depth * 0.018 + (leafB / 1024) * 0.35).toFixed(2);
  const str = +(mb * 7.4).toFixed(1);
  const sweet = k >= 9 && k <= 11;
  return (
    <div className="lab-demo">
      <div className="lab-demo__h"><Icon name="adjustments" size={13} />try it · leaf size vs. depth</div>
      <div className="lab-demo__ctl">
        <Slider label="buffer" min={1} max={64} value={mb} onChange={setMb} format={(v) => v + ' MB'} />
        <Slider label="leaf size" min={6} max={14} value={k} onChange={setK} format={(v) => (2 ** v >= 1024 ? (2 ** v) / 1024 + ' KB' : 2 ** v + ' B')} marks={['64 B', '1 KB', '16 KB']} />
      </div>
      <div className="lab-demo__stats">
        <div><span>leaves</span><b>{leaves.toLocaleString()}</b></div>
        <div><span>tree depth</span><b>{depth}</b></div>
        <div><span>est. insert</span><b>{rope} ms</b></div>
      </div>
      <Chart type="bar" unit=" ms" data={[{ label: 'string · ' + mb + 'MB', v: str }, { label: 'rope · ' + mb + 'MB', v: rope, hl: true }]} />
      <div className={'lab-demo__note' + (sweet ? ' lab-demo__note--ok' : '')}>
        <Icon name={sweet ? 'check-circle' : 'info'} size={14} />
        {sweet ? 'sweet spot: shallow tree, leaves small enough to copy in one cache-friendly memmove.'
          : k < 9 ? 'tiny leaves: the tree gets deep and pointer-chasing dominates.' : 'huge leaves: every edit copies a big chunk — you\u2019re drifting back toward a flat string.'}
      </div>
    </div>
  );
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const INITIAL_COMMENTS = () => [
  { id: 'c1', author: 'romeo', isAuthor: true, time: '2d ago', body: 'the <code>concat</code> trick is the whole game — everything else is bookkeeping.', reactions: [{ type: 'rocket', count: 5, mine: true }, { type: '+1', count: 3 }], replies: [{ author: 'sam', time: '1d ago', body: 'wait, how do you keep it balanced without rotations?' }, { author: 'romeo', isAuthor: true, op: true, time: '1d ago', body: 'lazy rebalance — only when a subtree blows past a height cap.' }] },
  { id: 'c2', author: 'sam', time: '1d ago',
    anchor: { kind: 'lines', label: 'rope.ts · L7–L8', quote: '  if (i < node.weight) {\n    const [l, r] = split(node.left, i)', hash: buildHash({ block: 'c-split', lines: [7, 8] }) },
    body: 'what happens when <code>i === weight</code> exactly? looks like it recurses right with <code>i = 0</code>.',
    replies: [{ author: 'romeo', isAuthor: true, op: true, time: '20h ago', body: 'it does — <code>split(right, 0)</code> hands back an empty left leaf. harmless but wasteful; fast path is on the part-2 list.' }] },
  { id: 'c3', author: 'ada', time: '1d ago',
    anchor: { kind: 'text', label: 'highlight · in “pitfalls i hit”', quote: 'split on grapheme boundaries', hash: buildHash({ block: 'l-pitfalls', q: 'split on grapheme boundaries' }) },
    body: 'ported this to rust over the weekend. one note: <code>Intl.Segmenter</code>-style segmentation is slow in hot loops, so cache boundaries per leaf.', reactions: [{ type: 'heart', count: 4 }, { type: 'hooray', count: 2 }] },
  { id: 'c4', author: 'lin', time: '6h ago', body: 'quick poll for whoever’s following along:',
    poll: { question: 'what do you edit code in day to day?', options: [{ label: 'vscode', votes: 14 }, { label: 'neovim', votes: 11 }, { label: 'helix', votes: 6 }, { label: 'emacs', votes: 4 }], closes: 'closes in 2 days' } },
];

function PostView({ post, prev, next, onSearch, toast }) {
  const articleRef = React.useRef(null);
  const composerRef = React.useRef(null);
  const commentsRef = React.useRef(null);
  const [lineSel, setLineSel] = React.useState({});
  const [comments, setComments] = React.useState(INITIAL_COMMENTS);
  const [quote, setQuote] = React.useState(null);
  const [annots, setAnnots] = React.useState([]);
  const [composerHl, setComposerHl] = React.useState(false);

  const scrollToEl = (el, off = 140) => el && window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
  const onLines = React.useCallback((id, r) => setLineSel((s) => ({ ...s, [id]: r })), []);
  const anchors = useReaderAnchors({
    articleRef, onLines, toast, annotations: annots, onSearch,
    onQuote: (a) => {
      setQuote(a); scrollToEl(composerRef.current, 200);
      setComposerHl(true); setTimeout(() => setComposerHl(false), 1600);
      setTimeout(() => { const ta = composerRef.current && composerRef.current.querySelector('textarea'); ta && ta.focus({ preventScroll: true }); }, 500);
    },
    onAnnotate: (a, text, raw) => {
      const id = 'n' + Date.now();
      setComments((c) => [...c, { id, author: 'you', time: 'just now', body: esc(text), anchor: a, isNew: true }]);
      if (raw.q) setAnnots((x) => [...x, raw]);
      toast({ icon: 'message-plus', message: 'Annotation posted to the thread', action: 'view', onAction: () => scrollToEl(commentsRef.current && commentsRef.current.querySelector('.r10-comments__list > li:last-child'), 200) });
    },
    onEdit: () => toast({ icon: 'pencil', message: 'Edit mode is the next stage — this block will open in the editor' }),
  });
  React.useEffect(() => {
    if (location.hash && location.hash.length > 1) { const t = setTimeout(() => anchors.resolve(location.hash, { smooth: false }), 400); return () => clearTimeout(t); }
  }, []); // eslint-disable-line
  const copyLine = (id) => (r) => anchors.copyLink({ block: id, lines: r }, 'Line link');
  const submit = (text, q) => {
    setComments((c) => [...c, { id: 'n' + Date.now(), author: 'you', time: 'just now', body: esc(text || '↑'), anchor: q || undefined, isNew: true }]);
    setQuote(null);
  };

  return (
    <div className="lab-post-wrap">
      <ReadingProgress />
      <Breadcrumb items={[{ label: 'lab', href: '#', icon: 'terminal' }, { label: 'field notes', href: '#' }, { label: post.title }]} />
      <header className="lab-post__head">
        <div className="lab-post__meta">
          <Badge variant="accent" dot>field note</Badge>
          <span>{post.date}</span><span className="lab-pc__dot">·</span>
          <span>{post.read} min read</span><span className="lab-pc__dot">·</span>
          <span className="lab-post__sha"><Icon name="git-commit" size={13} />rev 14</span>
        </div>
        <h1 className="lab-post__title">{post.title}</h1>
        <p className="lab-post__standfirst">{post.excerpt}</p>
        <div className="lab-post__byline">
          <Avatar name="Romeo Sarkar" size={30} ring />
          <span className="lab-post__author">romeo sarkar</span>
          <div className="lab-post__tags">{post.tags.map((t) => <Tag as="span" size="sm" key={t}>{t}</Tag>)}</div>
        </div>
      </header>
      <div className="lab-post__cols">
        <article className="prose lab-prose" data-article ref={articleRef} {...anchors.articleProps}>
          <p data-block="p-intro" data-kind="p">i keep rebuilding the same data structure to understand editors, so this time i wrote it down. a <Term term="rope" def={<>a balanced binary tree whose leaves hold short strings. concatenation is O(1), indexing and splitting are O(log n).</>}>rope</Term> is a binary tree of string chunks that makes inserts and splits cheap — <code>O(log n)</code> instead of <code>O(n)</code> — which is exactly what you want when someone holds down a key in a 2&nbsp;MB file.<Footnote n={1}>vscode uses a piece tree, xi and helix use ropes, emacs uses a gap buffer. all three avoid copying the whole buffer per keystroke.</Footnote></p>
          <div className="lab-hint" data-block="p-hint" data-kind="callout">
            <Callout variant="tip" title="this post is linkable">right-click anything — a sentence, a code line, a table row — to copy a link straight to it. shift + right-click gets you the normal browser menu.</Callout>
          </div>

          <h2 id="why" data-block="why">why a rope?<a className="lab-anchor" href="#why" aria-label="Link to this section">#</a></h2>
          <p data-block="p-why" data-kind="p">the naive move is one big <code>string</code>. it's great until you mutate the middle: every insert copies the whole buffer. ropes trade that for a tree where each leaf holds a small slice, so edits only touch the path from root to leaf.</p>
          <div data-block="c-weight" data-kind="callout">
            <Callout variant="note" title="the one idea">every node stores the total length of its <em>left</em> subtree (its <Term term="weight" def="the number of characters in a node’s left subtree. comparing an index against it tells you which child to descend into.">weight</Term>). that single number is what makes <code>O(log n)</code> indexing work.</Callout>
          </div>

          <h2 id="shape" data-block="shape">the shape of it<a className="lab-anchor" href="#shape" aria-label="Link to this section">#</a></h2>
          <p data-block="p-shape" data-kind="p">here's <code>"hello, rope world"</code> as a rope with three leaves. internal nodes hold no text, only weights. hover a node to trace what it points at.</p>
          <div data-block="d-tree" data-kind="diagram">
            <Figure index={1} caption="a three-leaf rope. the root's weight is 7 because its left subtree holds “hello, ”.">
              <Diagram nodes={[
                { id: 'r', label: 'concat', sub: 'weight 7', x: 1, y: 0, tone: 'accent' },
                { id: 'a', label: '"hello, "', sub: 'leaf · 7', x: 0, y: 1 },
                { id: 'b', label: 'concat', sub: 'weight 5', x: 2, y: 1 },
                { id: 'c', label: '"rope "', sub: 'leaf · 5', x: 1.5, y: 2 },
                { id: 'd', label: '"world"', sub: 'leaf · 5', x: 2.5, y: 2 },
              ]} edges={[{ from: 'r', to: 'a', label: 'left' }, { from: 'r', to: 'b', label: 'right' }, { from: 'b', to: 'c', label: 'left' }, { from: 'b', to: 'd', label: 'right' }]} />
            </Figure>
          </div>
          <p data-block="p-depth" data-kind="p">with <Formula tex="N" /> characters split into leaves of size <Formula tex="L" />, the tree's depth is <Formula tex="d = \lceil \log_2 (N / L) \rceil" />. that's 13 levels for an 8&nbsp;MB file with 1&nbsp;KB leaves.</p>
          <div data-block="x-proof" data-kind="details">
            <Details summary="why insert is O(log n), roughly" meta="proof sketch">
              <p>an insert is one split plus two concats. split walks a single root-to-leaf path, doing constant work per level, then copies at most one leaf:</p>
              <Formula block number={1} tex="T_{insert}(N) = \Theta(\log \frac{N}{L}) + O(L)" />
              <p>concat allocates one node. with <Formula tex="L" /> fixed, the first term dominates, and lazy rebalancing keeps the depth bound true amortized.</p>
            </Details>
          </div>
          <div data-block="q-weight" data-kind="quiz">
            <Quiz question={<>a node's left subtree holds <code>"hello, "</code> and its right subtree holds <code>"rope world"</code>. what's the node's weight?</>}
              options={[
                { label: '7', correct: true, why: 'right — weight only counts the left subtree. that’s what lets split decide which way to go in O(1).' },
                { label: '17', why: '17 is the total length. weight deliberately counts only the left subtree.' },
                { label: '10', why: '10 is the right subtree’s length — weight is the left one.' },
                { label: '2', why: 'that’s the number of children, not characters.' },
              ]} />
          </div>

          <h2 id="split" data-block="split">splitting in O(log n)<a className="lab-anchor" href="#split" aria-label="Link to this section">#</a></h2>
          <p data-block="p-split" data-kind="p">split is the primitive everything else is built on — insert is split-then-concat, delete is split-twice-then-concat. click a line number to select it, shift-click to select a range, then copy a link to exactly those lines:</p>
          <div data-block="c-split" data-kind="code" data-file="rope.ts">
            <CodeBlock filename="rope.ts" lang="ts" highlightLines={[8, 11]} code={SPLIT_TS} selectable
              selectedLines={lineSel['c-split'] || null} onSelectLines={(r) => onLines('c-split', r)} onCopyLineLink={copyLine('c-split')} />
          </div>
          <p data-block="p-langs" data-kind="p">the same function in the other two languages i keep reaching for. your pick sticks across every snippet on the site.</p>
          <div data-block="t-split" data-kind="tabs">
            <CodeTabs tabs={[
              { label: 'typescript', lang: 'ts', code: SPLIT_TS, filename: 'rope.ts' },
              { label: 'rust', lang: 'rust', code: SPLIT_RS, filename: 'rope.rs' },
              { label: 'python', lang: 'py', code: SPLIT_PY, filename: 'rope.py' },
            ]} />
          </div>
          <p data-block="p-pg" data-kind="p">or skip reading and poke at it. this runs in your browser:</p>
          <div data-block="pg-split" data-kind="playground">
            <Playground title="rope.ts" languages={{ ts: PG_TS, js: PG_JS }} lang="ts" autoRun />
          </div>

          <h3 id="leaf" data-block="leaf">how big is a leaf?<a className="lab-anchor" href="#leaf" aria-label="Link to this section">#</a></h3>
          <p data-block="p-leaf" data-kind="p">leaf size is the one knob that matters. too small and the tree gets deep; too big and you're back to copying long strings. drag the sliders:</p>
          <div data-block="demo-leaf" data-kind="demo"><LeafDemo /></div>

          <h3 id="bench" data-block="bench">microbenchmarks<a className="lab-anchor" href="#bench" aria-label="Link to this section">#</a></h3>
          <p data-block="p-bench" data-kind="p">inserting one character at the midpoint of an N-byte buffer, 10k times. here's the actual run:</p>
          <div data-block="term-bench" data-kind="terminal"><TerminalReplay title="~/ropey-notes — cargo" steps={BENCH_STEPS} height={210} /></div>
          <div data-block="f-curve" data-kind="figure">
            <Figure index={2} caption="p50 insert latency as the buffer grows. hover for values; click the legend to hide a series.">
              <Chart unit=" ms" xLabel="buffer" yLabel="p50" formatX={(x) => x + 'MB'} series={[
                { name: 'string', color: 'var(--border-strong)', data: SIZES.map((x) => ({ x, y: +(x * 7.4).toFixed(1) })) },
                { name: 'rope', data: SIZES.map((x, i) => ({ x, y: +(0.82 + i * 0.09).toFixed(2) })) },
              ]} />
            </Figure>
          </div>
          <div data-block="tbl-bench" data-kind="table">
            <ContentTable zebra
              columns={['approach', { label: 'p50 (ms)', numeric: true }, { label: 'p99 (ms)', numeric: true }, { label: 'alloc', numeric: true }]}
              rows={[['naive string', '14.2', '38.0', '1.2 MB'], ['rope', '0.9', '2.1', '64 KB'], ['rope + leaf cache', '0.4', '1.0', '64 KB']]} />
          </div>

          <h3 id="pitfalls" data-block="pitfalls">pitfalls i hit<a className="lab-anchor" href="#pitfalls" aria-label="Link to this section">#</a></h3>
          <p data-block="p-pit" data-kind="p">two bugs ate an evening each:</p>
          <ol data-block="l-pitfalls" data-kind="ol">
            <li><strong>codepoints vs bytes.</strong> my indices were byte offsets, so splitting mid-character produced invalid utf-8. fix: split on grapheme boundaries.<Footnote n={2}>a <em>grapheme cluster</em> is what a reader perceives as one character. a flag is two codepoints and eight bytes of utf-8.</Footnote>
              <ul><li>the same bug hid in <code>len()</code>, which counted bytes.</li><li>tests passed because every fixture was ascii.</li></ul>
            </li>
            <li><strong>never rebalancing.</strong> without a height cap, a pathological edit pattern degrades the tree into a linked list. a simple weight-balanced rule fixed it.</li>
          </ol>
          <div data-block="diff-fix" data-kind="diff"><DiffView filename="leaf.ts" lang="ts" before={BEFORE} after={AFTER} /></div>
          <div data-block="c-ship" data-kind="callout">
            <Callout variant="warning" title="don't ship this">this is a teaching toy. for real work use a tested rope (<code>ropey</code>, <code>crop</code>) — they handle unicode, undo, and crlf for you.</Callout>
          </div>

          <h2 id="wrap" data-block="wrap">wrapping up<a className="lab-anchor" href="#wrap" aria-label="Link to this section">#</a></h2>
          <p data-block="p-wrap" data-kind="p">the payoff wasn't the rope — it was finally understanding why every editor reaches for one. here's what's queued for part 2:</p>
          <div data-block="todo-p2" data-kind="tasks">
            <TaskList title="part 2" items={[
              { id: 't1', label: 'fix the grapheme split bug', done: true, meta: '4a9f2c1' },
              { id: 't2', label: 'piece table implementation', meta: 'in progress' },
              { id: 't3', label: 'benchmark it against this rope' },
              { id: 't4', label: 'undo via persistent nodes', indent: true },
              { id: 't5', label: 'crlf normalization' },
            ]} />
          </div>
          <div data-block="poll-p2" data-kind="poll">
            <Poll question="what should part 2 compare against?" closes="closes in 5 days" options={[
              { label: 'piece table', votes: 48 }, { label: 'gap buffer', votes: 21 }, { label: 'crdt (rga)', votes: 33 }, { label: 'b-tree rope (crop)', votes: 12 },
            ]} />
          </div>
          <div data-block="bq-kay" data-kind="quote"><Blockquote cite="Alan Kay">the best way to predict the future is to invent it.</Blockquote></div>
          <FootnoteList notes={[
            { n: 1, content: 'vscode uses a piece tree, xi and helix use ropes, emacs uses a gap buffer. all three avoid copying the whole buffer per keystroke.' },
            { n: 2, content: <>a <em>grapheme cluster</em> is what a reader perceives as one character. a flag is two codepoints and eight bytes of utf-8.</> },
          ]} />
        </article>
        <aside className="lab-toc">
          <div className="lab-toc__sticky">
            <TableOfContents items={TOC} offset={72} />
            <div className="lab-toc__share">
              <Button variant="ghost" size="sm" leadingIcon="link" onClick={() => { copyToClipboard(location.href.split('#')[0]); toast({ message: 'Post link copied' }); }}>copy link</Button>
              <Button variant="ghost" size="sm" leadingIcon="pencil" onClick={() => toast({ icon: 'pencil', message: 'Edit mode is the next stage' })}>edit post</Button>
            </div>
            <div className="lab-toc__tip"><Icon name="mouse" size={12} />right-click any block to link to it</div>
          </div>
        </aside>
      </div>
      <div className="lab-post__pager">
        <Pagination prev={prev && { title: prev.title }} next={next && { title: next.title }} />
      </div>
      <div className="lab-post__comments" ref={commentsRef}>
        <CommentThread repo="romeosarkar10x/lab" signedIn comments={comments}
          quote={quote} onClearQuote={() => setQuote(null)} onSubmit={submit}
          onAnchorClick={(a) => a.hash && anchors.resolve(a.hash)}
          composerRef={composerRef} composerHighlight={composerHl} />
      </div>
      {anchors.layer}
    </div>
  );
}

Object.assign(window, { PostView });

})();
