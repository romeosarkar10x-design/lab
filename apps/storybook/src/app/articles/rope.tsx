import {
  Blockquote,
  Callout,
  Chart,
  CodeBlock,
  CodeTabs,
  ContentTable,
  Details,
  Diagram,
  DiffView,
  Figure,
  Footnote,
  FootnoteList,
  Formula,
  Playground,
  Poll,
  Quiz,
  TaskList,
  Term,
  TerminalReplay,
  type LineRange,
  type TerminalStep,
} from '@romeosarkar10x-lab/ui';
import { useState } from 'react';

import { Link, useApp } from '../context.tsx';
import { LeafSizeRig } from '../experiments/LeafSize.tsx';
import { Block, H2, H3, P, toc, type ArticleDef } from './kit.tsx';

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
const concat = (left: Rope, right: Rope): Rope => ({ left, right, weight: len(left) });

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

const BENCH: readonly TerminalStep[] = [
  { cmd: 'cargo bench --bench insert' },
  { out: '   Compiling ropey-notes v0.3.0', tone: 'dim', delay: 500 },
  { out: '    Finished bench [optimized] target(s) in 4.21s', tone: 'dim', delay: 700 },
  { out: '     Running benches/insert.rs', tone: 'dim' },
  { out: 'insert/string/2MB       time: [14.08 ms 14.21 ms 14.37 ms]', delay: 420 },
  { out: 'insert/string/8MB       time: [60.40 ms 61.02 ms 61.80 ms]', delay: 600 },
  { out: 'insert/rope/2MB         time: [0.881 ms 0.902 ms 0.930 ms]', tone: 'ok', delay: 300 },
  { out: 'insert/rope/8MB         time: [1.071 ms 1.104 ms 1.140 ms]', tone: 'ok', delay: 300 },
  {
    out: 'insert/rope+cache/8MB   time: [0.391 ms 0.402 ms 0.420 ms]  change: −63.6%',
    tone: 'ok',
    delay: 300,
  },
];

const SIZES = [1, 2, 4, 8, 16, 32] as const;

function Body() {
  const { toast } = useApp();
  const [lines, setLines] = useState<LineRange | null>(null);
  const copyLines = ([a, b]: LineRange) => {
    toast({
      icon: 'link',
      message: `Link to rope.ts L${String(a)}${a === b ? '' : `–L${String(b)}`} copied`,
    });
  };

  return (
    <>
      <P id="p-intro">
        i keep rebuilding the same data structure to understand editors, so this time i wrote it
        down. a{' '}
        <Term
          term="rope"
          def="a balanced binary tree whose leaves hold short strings. concatenation is O(1), indexing and splitting are O(log n)."
        >
          rope
        </Term>{' '}
        is a binary tree of string chunks that makes inserts and splits cheap —{' '}
        <code>O(log n)</code> instead of <code>O(n)</code> — which is exactly what you want when
        someone holds down a key in a 2&nbsp;MB file.
        <Footnote n={1}>
          vscode uses a piece tree, xi and helix use ropes, emacs uses a gap buffer.
        </Footnote>
      </P>
      <Block id="c-hint" kind="callout" label="tip">
        <Callout variant="tip" title="this post is linkable">
          right-click anything — a paragraph, a code block, a table — to copy a link to it or quote
          it in a comment. shift + right-click gets you the normal browser menu.
        </Callout>
      </Block>

      <H2 id="why">why a rope?</H2>
      <P id="p-why">
        the naive move is one big <code>string</code>. it&apos;s great until you mutate the middle:
        every insert copies the whole buffer. ropes trade that for a tree where each leaf holds a
        small slice, so edits only touch the path from root to leaf.
      </P>
      <Block id="c-weight" kind="callout" label="the one idea">
        <Callout variant="note" title="the one idea">
          every node stores the total length of its <em>left</em> subtree (its{' '}
          <Term
            term="weight"
            def="the number of characters in a node’s left subtree. comparing an index against it tells you which child to descend into."
          >
            weight
          </Term>
          ). that single number is what makes <code>O(log n)</code> indexing work.
        </Callout>
      </Block>

      <H2 id="shape">the shape of it</H2>
      <P id="p-shape">
        here&apos;s <code>&quot;hello, rope world&quot;</code> as a rope with three leaves. internal
        nodes hold no text, only weights. hover a node to trace what it points at.
      </P>
      <Block id="d-tree" kind="diagram" label="Fig. 1">
        <Figure
          index={1}
          caption="a three-leaf rope. the root's weight is 7 because its left subtree holds “hello, ”."
        >
          <Diagram
            nodes={[
              { id: 'r', label: 'concat', sub: 'weight 7', x: 2, y: 0, tone: 'accent' },
              { id: 'a', label: '"hello, "', sub: 'leaf · 7', x: 0, y: 1 },
              { id: 'b', label: 'concat', sub: 'weight 5', x: 3, y: 1 },
              { id: 'c', label: '"rope "', sub: 'leaf · 5', x: 2, y: 2 },
              { id: 'd', label: '"world"', sub: 'leaf · 5', x: 4, y: 2 },
            ]}
            edges={[
              { from: 'r', to: 'a', label: 'left' },
              { from: 'r', to: 'b', label: 'right' },
              { from: 'b', to: 'c', label: 'left' },
              { from: 'b', to: 'd', label: 'right' },
            ]}
          />
        </Figure>
      </Block>
      <P id="p-depth">
        with <Formula tex="N" /> characters split into leaves of size <Formula tex="L" />, the
        tree&apos;s depth is <Formula tex="d = \lceil \log_2 (N / L) \rceil" />. that&apos;s 13
        levels for an 8&nbsp;MB file with 1&nbsp;KB leaves.
      </P>
      <Details summary="why insert is O(log n), roughly" meta="proof sketch">
        <p>
          an insert is one split plus two concats. split walks a single root-to-leaf path, doing
          constant work per level, then copies at most one leaf:
        </p>
        <Formula block number={1} tex="T_{insert}(N) = \Theta(\log \frac{N}{L}) + O(L)" />
        <p>
          concat allocates one node. with <Formula tex="L" /> fixed, the first term dominates, and
          lazy rebalancing keeps the depth bound true amortized.
        </p>
      </Details>
      <Quiz
        question={
          <>
            a node&apos;s left subtree holds <code>&quot;hello, &quot;</code> and its right subtree
            holds <code>&quot;rope world&quot;</code>. what&apos;s the node&apos;s weight?
          </>
        }
        options={[
          {
            label: '7',
            correct: true,
            why: 'right — weight only counts the left subtree. that’s what lets split decide which way to go in O(1).',
          },
          { label: '17', why: '17 is the total length. weight deliberately counts only the left.' },
          { label: '10', why: '10 is the right subtree’s length — weight is the left one.' },
          { label: '2', why: 'that’s the number of children, not characters.' },
        ]}
      />

      <H2 id="split">splitting in O(log n)</H2>
      <P id="p-split">
        split is the primitive everything else is built on — insert is split-then-concat, delete is
        split-twice-then-concat. click a line number to select it, shift-click to select a range,
        then copy a link to exactly those lines:
      </P>
      <Block id="c-split" kind="code" label="rope.ts">
        <CodeBlock
          filename="rope.ts"
          lang="ts"
          highlightLines={[8, 11]}
          code={SPLIT_TS}
          selectable
          selectedLines={lines}
          onSelectLines={setLines}
          onCopyLineLink={copyLines}
        />
      </Block>
      <P id="p-langs">
        the same function in the other two languages i keep reaching for. your pick sticks across
        every snippet on the site.
      </P>
      <Block id="t-split" kind="code" label="split, three ways">
        <CodeTabs
          tabs={[
            { label: 'typescript', lang: 'ts', code: SPLIT_TS, filename: 'rope.ts' },
            { label: 'rust', lang: 'rust', code: SPLIT_RS, filename: 'rope.rs' },
            { label: 'python', lang: 'py', code: SPLIT_PY, filename: 'rope.py' },
          ]}
        />
      </Block>
      <P id="p-pg">or skip reading and poke at it. this runs in your browser:</P>
      <Block id="pg-split" kind="demo" label="playground">
        <Playground title="rope.ts" code={PG_TS} lang="ts" />
      </Block>

      <H3 id="leaf">how big is a leaf?</H3>
      <P id="p-leaf">
        leaf size is the one knob that matters. too small and the tree gets deep; too big and
        you&apos;re back to copying long strings. drag the sliders (or open the{' '}
        <Link to={{ page: 'experiment', slug: 'leaf-size' }}>full experiment</Link>):
      </P>
      <Block id="demo-leaf" kind="demo" label="leaf size demo">
        <LeafSizeRig />
      </Block>

      <H3 id="bench">microbenchmarks</H3>
      <P id="p-bench">
        inserting one character at the midpoint of an N-byte buffer, 10k times. here&apos;s the
        actual run:
      </P>
      <Block id="term-bench" kind="demo" label="cargo bench">
        <TerminalReplay title="~/ropey-notes — cargo" steps={BENCH} height={210} />
      </Block>
      <Block id="f-curve" kind="figure" label="Fig. 2">
        <Figure
          index={2}
          caption="p50 insert latency as the buffer grows. hover for values; click the legend to hide a series."
        >
          <Chart
            unit=" ms"
            xLabel="buffer"
            yLabel="p50"
            formatX={(x) => `${String(x)}MB`}
            series={[
              {
                name: 'string',
                color: 'var(--border-strong)',
                data: SIZES.map((x) => ({ x, y: +(x * 7.4).toFixed(1) })),
              },
              {
                name: 'rope',
                data: SIZES.map((x, i) => ({ x, y: +(0.82 + i * 0.09).toFixed(2) })),
              },
            ]}
          />
        </Figure>
      </Block>
      <Block id="tbl-bench" kind="table" label="benchmark table">
        <ContentTable
          zebra
          columns={[
            'approach',
            { label: 'p50 (ms)', numeric: true },
            { label: 'p99 (ms)', numeric: true },
            { label: 'alloc', numeric: true },
          ]}
          rows={[
            ['naive string', '14.2', '38.0', '1.2 MB'],
            ['rope', '0.9', '2.1', '64 KB'],
            ['rope + leaf cache', '0.4', '1.0', '64 KB'],
          ]}
        />
      </Block>

      <H3 id="pitfalls">pitfalls i hit</H3>
      <P id="p-pit">two bugs ate an evening each:</P>
      <ol data-block="l-pitfalls" data-kind="list">
        <li>
          <strong>codepoints vs bytes.</strong> my indices were byte offsets, so splitting
          mid-character produced invalid utf-8. fix: split on grapheme boundaries.
          <Footnote n={2}>
            a <em>grapheme cluster</em> is what a reader perceives as one character. a flag is two
            codepoints and eight bytes of utf-8.
          </Footnote>
          <ul>
            <li>
              the same bug hid in <code>len()</code>, which counted bytes.
            </li>
            <li>tests passed because every fixture was ascii.</li>
          </ul>
        </li>
        <li>
          <strong>never rebalancing.</strong> without a height cap, a pathological edit pattern
          degrades the tree into a linked list. a simple weight-balanced rule fixed it.
        </li>
      </ol>
      <Block id="diff-fix" kind="code" label="leaf.ts diff">
        <DiffView filename="leaf.ts" lang="ts" before={BEFORE} after={AFTER} />
      </Block>
      <Block id="c-ship" kind="callout" label="don't ship this">
        <Callout variant="warning" title="don't ship this">
          this is a teaching toy. for real work use a tested rope (<code>ropey</code>,{' '}
          <code>crop</code>) — they handle unicode, undo, and crlf for you.
        </Callout>
      </Block>

      <H2 id="wrap">wrapping up</H2>
      <P id="p-wrap">
        the payoff wasn&apos;t the rope — it was finally understanding why every editor reaches for
        one. here&apos;s what&apos;s queued for part 2:
      </P>
      <TaskList
        title="part 2"
        items={[
          { id: 't1', label: 'fix the grapheme split bug', done: true, meta: '4a9f2c1' },
          { id: 't2', label: 'piece table implementation', meta: 'in progress' },
          { id: 't3', label: 'benchmark it against this rope' },
          { id: 't4', label: 'undo via persistent nodes', indent: true },
          { id: 't5', label: 'crlf normalization' },
        ]}
      />
      <Poll
        question="what should part 2 compare against?"
        closes="closes in 5 days"
        options={[
          { label: 'piece table', votes: 48 },
          { label: 'gap buffer', votes: 21 },
          { label: 'crdt (rga)', votes: 33 },
          { label: 'b-tree rope (crop)', votes: 12 },
        ]}
      />
      <Block id="bq-kay" kind="quote" label="quote">
        <Blockquote cite="Alan Kay">the best way to predict the future is to invent it.</Blockquote>
      </Block>
      <FootnoteList
        notes={[
          {
            n: 1,
            content: 'vscode uses a piece tree, xi and helix use ropes, emacs uses a gap buffer.',
          },
          {
            n: 2,
            content: (
              <>
                a <em>grapheme cluster</em> is what a reader perceives as one character. a flag is
                two codepoints and eight bytes of utf-8.
              </>
            ),
          },
        ]}
      />
    </>
  );
}

export const rope: ArticleDef = {
  toc: toc(
    ['why', 'why a rope?', 2],
    ['shape', 'the shape of it', 2],
    ['split', 'splitting in O(log n)', 2],
    ['leaf', 'how big is a leaf?', 3],
    ['bench', 'microbenchmarks', 3],
    ['pitfalls', 'pitfalls i hit', 3],
    ['wrap', 'wrapping up', 2],
  ),
  Body,
  comments: [
    {
      id: 'c1',
      author: 'romeo',
      isAuthor: true,
      time: '2d ago',
      body: (
        <>
          the <code>concat</code> trick is the whole game — everything else is bookkeeping.
        </>
      ),
      reactions: [
        { type: 'rocket', count: 5, mine: true },
        { type: '+1', count: 3 },
      ],
      replies: [
        {
          id: 'c1r1',
          author: 'sam',
          time: '1d ago',
          body: 'wait, how do you keep it balanced without rotations?',
        },
        {
          id: 'c1r2',
          author: 'romeo',
          isAuthor: true,
          op: true,
          time: '1d ago',
          body: 'lazy rebalance — only when a subtree blows past a height cap.',
        },
      ],
    },
    {
      id: 'c2',
      author: 'sam',
      time: '1d ago',
      anchor: {
        kind: 'lines',
        label: 'rope.ts · L7–L8',
        quote: '  if (i < node.weight) {\n    const [l, r] = split(node.left, i)',
        hash: '#c-split',
      },
      body: (
        <>
          what happens when <code>i === weight</code> exactly? looks like it recurses right with{' '}
          <code>i = 0</code>.
        </>
      ),
      replies: [
        {
          id: 'c2r1',
          author: 'romeo',
          isAuthor: true,
          op: true,
          time: '20h ago',
          body: (
            <>
              it does — <code>split(right, 0)</code> hands back an empty left leaf. harmless but
              wasteful; a fast path is on the part-2 list.
            </>
          ),
        },
      ],
    },
    {
      id: 'c3',
      author: 'ada',
      time: '1d ago',
      anchor: {
        kind: 'text',
        label: 'highlight · in “pitfalls i hit”',
        quote: 'split on grapheme boundaries',
        hash: '#l-pitfalls',
      },
      body: 'ported this to rust over the weekend. grapheme segmentation is slow in hot loops, so cache boundaries per leaf.',
      reactions: [
        { type: 'heart', count: 4 },
        { type: 'hooray', count: 2 },
      ],
    },
    {
      id: 'c4',
      author: 'lin',
      time: '6h ago',
      body: 'quick poll for whoever’s following along:',
      poll: {
        question: 'what do you edit code in day to day?',
        options: [
          { label: 'vscode', votes: 14 },
          { label: 'neovim', votes: 11 },
          { label: 'helix', votes: 6 },
          { label: 'emacs', votes: 4 },
        ],
        closes: 'closes in 2 days',
      },
    },
  ],
};
