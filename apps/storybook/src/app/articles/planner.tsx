import {
  Callout,
  Chart,
  CodeTabs,
  ContentTable,
  Details,
  Diagram,
  Figure,
  Formula,
  Term,
} from '@romeosarkar10x-lab/ui';

import { Link } from '../context.tsx';
import { Block, H2, H3, P, toc, type ArticleDef } from './kit.tsx';

const RULE_RS = `/// Push a filter below a join when it only touches one side.
fn push_filter(plan: Plan) -> Plan {
    match plan {
        Plan::Filter { pred, input } => match *input {
            Plan::Join { left, right, on } if pred.cols() ⊆ left.schema() => Plan::Join {
                left: Box::new(Plan::Filter { pred, input: left }),
                right,
                on,
            },
            other => Plan::Filter { pred, input: Box::new(other) },
        },
        other => other.map_children(push_filter),
    }
}`;

const PLAN_TXT = `HashJoin (cost=6,000 rows=4,000)
  hash: o.user_id = u.id AND o.item_id = i.id
  -> SeqScan orders o            (rows=1,000,000)
  -> NestedLoop (rows=2,000)     -- cross product, on purpose
       -> Filter country = 'NZ'  (rows=200)
            -> SeqScan users u
       -> Filter category = 'books' (rows=10)
            -> SeqScan items i`;

function Body() {
  return (
    <>
      <P id="p-intro">
        every database i&apos;ve used has a planner i treat as a black box. so i wrote a small one
        for <Link to={{ page: 'build', slug: 'pidgin' }}>pidgin</Link>, my toy database: about 800
        lines from parse tree to physical plan.
      </P>

      <H2 id="pipeline">the pipeline</H2>
      <P id="p-pipe">
        a query goes through four representations. only the last one knows about hash tables or
        indexes:
      </P>
      <Block id="d-pipe" kind="diagram" label="Fig. 1">
        <Figure
          index={1}
          caption="sql in, rows out. the optimizer rewrites the logical plan in place."
        >
          <Diagram
            nodes={[
              { id: 'sql', label: 'sql text', x: 0, y: 0, shape: 'pill' },
              { id: 'ast', label: 'ast', sub: 'parser', x: 1, y: 0 },
              { id: 'log', label: 'logical plan', sub: 'binder', x: 2, y: 0 },
              { id: 'opt', label: 'optimizer', sub: 'rules + costs', x: 2, y: 1, tone: 'accent' },
              { id: 'phy', label: 'physical plan', sub: 'operators', x: 3, y: 0 },
              { id: 'rows', label: 'rows', x: 4, y: 0, shape: 'pill' },
            ]}
            edges={[
              { from: 'sql', to: 'ast' },
              { from: 'ast', to: 'log' },
              { from: 'log', to: 'opt', label: 'rewrite' },
              { from: 'opt', to: 'phy' },
              { from: 'phy', to: 'rows', label: 'execute' },
            ]}
          />
        </Figure>
      </Block>

      <H2 id="rules">rewrite rules</H2>
      <P id="p-rules">
        the first pass is pure pattern matching. the one rule that matters most is filter pushdown:
        filter rows before a join, not after. it moves a{' '}
        <Term
          term="predicate"
          def="a boolean condition on rows, like country = 'NZ'. a filter keeps the rows where it is true."
        >
          predicate
        </Term>{' '}
        down the tree as far as the columns it reads allow.
      </P>
      <Block id="c-rule" kind="code" label="push_filter">
        <CodeTabs
          tabs={[
            { label: 'rust', lang: 'rust', code: RULE_RS, filename: 'rules.rs' },
            { label: 'plan', lang: 'text', code: PLAN_TXT, filename: 'explain.txt' },
          ]}
        />
      </Block>

      <H2 id="costs">a cost model</H2>
      <P id="p-cost">
        the second pass picks a join order. to compare orders you need a number, and the simplest
        one that works is the total number of rows every join emits:
      </P>
      <Formula block number={1} tex="C_{out}(T) = \sum_{j \in joins(T)} |j|" />
      <P id="p-card">
        and that needs a{' '}
        <Term
          term="cardinality"
          def="the number of rows an operator produces. planners estimate it from table sizes and predicate selectivities."
        >
          cardinality
        </Term>{' '}
        estimate per join. with uniform, independent columns:
      </P>
      <Formula
        block
        number={2}
        tex="|R \bowtie_{a=b} S| \approx \frac{|R| \cdot |S|}{\max(V(R,a), V(S,b))}"
      />
      <Details summary="why max(V(R,a), V(S,b))?" meta="derivation">
        <p>
          each row of the side with fewer distinct values matches, on average, a{' '}
          <Formula tex="1/V" /> slice of the other side. taking the larger V is the conservative
          choice when one side&apos;s values are a subset of the other&apos;s — true for every
          foreign key.
        </p>
      </Details>

      <H3 id="orders">join ordering</H3>
      <P id="p-orders">
        three tables give three left-deep orders worth checking. i put them in an{' '}
        <Link to={{ page: 'experiment', slug: 'join-order' }}>interactive experiment</Link>; the
        short version:
      </P>
      <Block id="tbl-orders" kind="table" label="join orders">
        <ContentTable
          zebra
          columns={[
            'order',
            { label: 'C_out', numeric: true },
            { label: 'vs best', numeric: true },
          ]}
          rows={[
            ['(users × items) ⋈ orders', '6,000', '1.0×'],
            ['(users ⋈ orders) ⋈ items', '24,000', '4.0×'],
            ['(orders ⋈ items) ⋈ users', '204,000', '34×'],
          ]}
        />
      </Block>
      <Block id="c-cross" kind="callout" label="cross products">
        <Callout variant="warning" title="don't prune cross products blindly">
          textbooks often skip them to shrink the search space. here the winning plan is one.
        </Callout>
      </Block>

      <H2 id="results">results</H2>
      <Block id="f-bench" kind="figure" label="Fig. 2">
        <Figure index={2} caption="tpc-h q3 at scale factor 0.1. lower is better.">
          <Chart
            type="bar"
            unit=" ms"
            data={[
              { label: 'hand-written loop', v: 412 },
              { label: 'planner, no costs', v: 655 },
              { label: 'planner + C_out', v: 188, hl: true },
            ]}
          />
        </Figure>
      </Block>
      <P id="p-end">
        the moment it beat my hand-written loop was the moment i stopped trusting my intuition about
        join order. next up: histograms, because &quot;uniform and independent&quot; is a lie for
        real data.
      </P>
    </>
  );
}

export const planner: ArticleDef = {
  toc: toc(
    ['pipeline', 'the pipeline', 2],
    ['rules', 'rewrite rules', 2],
    ['costs', 'a cost model', 2],
    ['orders', 'join ordering', 3],
    ['results', 'results', 2],
  ),
  Body,
  comments: [
    {
      id: 'q1',
      author: 'mira',
      time: '3w ago',
      body: 'have you tried DPccp for bushy trees? it enumerates connected subgraphs only, so cross products drop out for free.',
      reactions: [{ type: 'eyes', count: 3 }],
      replies: [
        {
          id: 'q1r1',
          author: 'romeo',
          isAuthor: true,
          op: true,
          time: '3w ago',
          body: 'on the list! though here the cross product is the winner, so i want it in the space.',
        },
      ],
    },
  ],
};
