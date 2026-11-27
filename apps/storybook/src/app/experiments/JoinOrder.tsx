import {
  Callout,
  Chart,
  Checkbox,
  CodeBlock,
  ContentTable,
  Diagram,
  Figure,
  Formula,
  Icon,
  type DiagramEdge,
  type DiagramNode,
} from '@romeosarkar10x-lab/ui';
import { useState } from 'react';

import type { ExperimentDef } from './kit.ts';

type Table = 'users' | 'orders' | 'items';
type Plan = 'A' | 'B' | 'C';

const ROWS = { users: 10_000, orders: 1_000_000, items: 50 } as const satisfies Record<
  Table,
  number
>;
const FILTER = {
  users: { sel: 0.02, text: "country = 'NZ'" },
  items: { sel: 0.2, text: "category = 'books'" },
} as const;

/** Left-deep join orders: ((first ⋈ second) ⋈ third). */
const PLANS = {
  A: ['users', 'orders', 'items'],
  B: ['orders', 'items', 'users'],
  C: ['users', 'items', 'orders'],
} as const satisfies Record<Plan, readonly [Table, Table, Table]>;
const PLAN_IDS = ['A', 'B', 'C'] as const satisfies readonly Plan[];

const PREDICATE: Readonly<Record<string, { readonly sel: number; readonly on: string }>> = {
  'orders|users': { sel: 1 / ROWS.users, on: 'user_id' },
  'items|orders': { sel: 1 / ROWS.items, on: 'item_id' },
};
const pairKey = (a: Table, b: Table) => [a, b].sort().join('|');

export interface PlanCost {
  readonly first: number;
  readonly final: number;
  /** C_out: sum of join output sizes. */
  readonly cost: number;
  readonly cross: boolean;
}

export function costOf(plan: Plan, pushdown: boolean): PlanCost {
  const base = (t: Table): number => {
    if (!pushdown) return ROWS[t];
    return t === 'orders' ? ROWS[t] : ROWS[t] * FILTER[t].sel;
  };
  const [a, b, c] = PLANS[plan];
  const p1 = PREDICATE[pairKey(a, b)];
  const first = base(a) * base(b) * (p1?.sel ?? 1);
  const sel2 = [pairKey(a, c), pairKey(b, c)].reduce((s, k) => s * (PREDICATE[k]?.sel ?? 1), 1);
  const joined = first * base(c) * sel2;
  const final = pushdown ? joined : joined * FILTER.users.sel * FILTER.items.sel;
  return { first, final, cost: first + joined, cross: p1 === undefined };
}

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

function planGraph(plan: Plan, pushdown: boolean) {
  const [a, b, c] = PLANS[plan];
  const { first, final, cross } = costOf(plan, pushdown);
  const top = pushdown ? 0 : 1;
  const scan = (t: Table, x: number, y: number): DiagramNode => ({
    id: t,
    label: `scan ${t}`,
    sub:
      pushdown && t !== 'orders'
        ? `σ ${FILTER[t].text} · ${fmt(ROWS[t] * FILTER[t].sel)}`
        : `${fmt(ROWS[t])} rows`,
    x,
    y,
    tone: 'muted',
  });
  const p2 = PREDICATE[pairKey(a, c)] ?? PREDICATE[pairKey(b, c)];
  const nodes: DiagramNode[] = [
    {
      id: 'j2',
      label: `⋈ ${p2?.on ?? '×'}`,
      sub: `${fmt(pushdown ? final : final / (FILTER.users.sel * FILTER.items.sel))} rows`,
      x: 2,
      y: top,
      tone: 'accent',
    },
    {
      id: 'j1',
      label: cross ? '× cross product' : `⋈ ${PREDICATE[pairKey(a, b)]?.on ?? ''}`,
      sub: `${fmt(first)} rows`,
      x: 1,
      y: top + 1,
    },
    scan(a, 0, top + 2),
    scan(b, 2, top + 2),
    scan(c, 3, top + 1),
  ];
  const edges: DiagramEdge[] = [
    { from: 'j2', to: 'j1' },
    { from: 'j2', to: c },
    { from: 'j1', to: a, dashed: cross },
    { from: 'j1', to: b, dashed: cross },
  ];
  if (!pushdown) {
    nodes.unshift({
      id: 'f',
      label: 'σ filters',
      sub: `${fmt(final)} rows`,
      x: 2,
      y: 0,
      shape: 'pill',
    });
    edges.unshift({ from: 'f', to: 'j2' });
  }
  return { nodes, edges };
}

const SQL = `select u.name, i.title, o.placed_at
from users u
join orders o on o.user_id = u.id
join items  i on i.id = o.item_id
where u.country = 'NZ'
  and i.category = 'books';`;

const PLAN_LABEL = {
  A: '(users ⋈ orders) ⋈ items',
  B: '(orders ⋈ items) ⋈ users',
  C: '(users × items) ⋈ orders',
} as const satisfies Record<Plan, string>;

export function JoinOrderRig() {
  const [plan, setPlan] = useState<Plan>('A');
  const [pushdown, setPushdown] = useState(true);
  const { nodes, edges } = planGraph(plan, pushdown);
  const costs = PLAN_IDS.map((p) => ({ p, ...costOf(p, pushdown) }));
  const best = costs.reduce((m, c) => (c.cost < m.cost ? c : m));

  return (
    <div className="lab-demo">
      <div className="lab-demo__h">
        <Icon name="sitemap" size={13} />
        pick a join order
      </div>
      <CodeBlock filename="query.sql" lang="sql" code={SQL} highlightLines={[5, 6]} />
      <div className="lab-seg" role="group" aria-label="Join order">
        {PLAN_IDS.map((p) => (
          <button
            key={p}
            type="button"
            className="lab-seg__btn"
            aria-pressed={plan === p}
            onClick={() => {
              setPlan(p);
            }}
          >
            <b>{p}</b> {PLAN_LABEL[p]}
          </button>
        ))}
      </div>
      <Checkbox
        label="push filters below the joins"
        strike={false}
        checked={pushdown}
        onChange={setPushdown}
      />
      <Figure caption={`plan ${plan} · C_out = ${fmt(costOf(plan, pushdown).cost)} rows`}>
        <Diagram nodes={nodes} edges={edges} hint={null} />
      </Figure>
      <Chart
        type="bar"
        unit="k"
        data={costs.map((c) => ({
          label: `plan ${c.p}`,
          v: +(c.cost / 1000).toFixed(1),
          hl: c.p === plan,
        }))}
      />
      <p className="lab-demo__note" aria-live="polite">
        <Icon name={best.p === plan ? 'check-circle' : 'info'} size={14} />
        {best.p === plan
          ? `plan ${plan} is the cheapest order${costs.find((c) => c.p === plan)?.cross === true ? ' — yes, the cross product wins when both sides are tiny.' : '.'}`
          : `plan ${best.p} is ${(costOf(plan, pushdown).cost / best.cost).toFixed(1)}× cheaper than this one.`}
      </p>
    </div>
  );
}

function Findings() {
  const rows = [true, false].flatMap((push) =>
    PLAN_IDS.map((p) => {
      const c = costOf(p, push);
      return [
        `${p} · ${push ? 'pushed down' : 'filter last'}`,
        fmt(c.first),
        fmt(c.final),
        fmt(c.cost),
      ];
    }),
  );
  return (
    <>
      <p>the cost model is the simplest one that still works: count the rows every join emits.</p>
      <Formula block tex="C_{out}(T) = \sum_{j \in joins(T)} |j|" />
      <ContentTable
        zebra
        columns={[
          'plan',
          { label: 'first join', numeric: true },
          { label: 'result', numeric: true },
          { label: 'C_out', numeric: true },
        ]}
        rows={rows}
      />
      <Callout variant="warning" title="the surprise">
        my first planner refused to consider cross products (most textbooks prune them). with the
        filters pushed down, <code>users × items</code> is 2,000 rows and plan C beats the
        &quot;obvious&quot; plan A by 4×.
      </Callout>
    </>
  );
}

export const joinOrder: ExperimentDef = {
  Rig: JoinOrderRig,
  Findings,
  log: [
    { id: 'j1', label: 'C_out cost model', done: true, meta: 'mar 18' },
    { id: 'j2', label: 'enumerate left-deep orders', done: true, meta: 'mar 19' },
    { id: 'j3', label: 'stop pruning cross products', done: true, meta: 'mar 21' },
    { id: 'j4', label: 'bushy trees via DPccp', meta: 'in progress' },
    { id: 'j5', label: 'histograms instead of uniform selectivity', indent: true },
  ],
};
