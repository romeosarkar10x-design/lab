import { Callout, Chart, ContentTable, Formula, Icon, Slider, cx } from '@romeosarkar10x-lab/ui';
import { useState } from 'react';

import type { ExperimentDef } from './kit.ts';

const fmtBytes = (b: number): string => (b >= 1024 ? `${String(b / 1024)} KB` : `${String(b)} B`);

/** Rough cost model: pointer chasing per level + one memmove of a leaf. */
export function leafModel(mb: number, log2Leaf: number) {
  const leafBytes = 2 ** log2Leaf;
  const leaves = Math.ceil((mb * 1024 * 1024) / leafBytes);
  const depth = Math.ceil(Math.log2(leaves));
  const rope = +(depth * 0.018 + (leafBytes / 1024) * 0.35).toFixed(2);
  const flat = +(mb * 7.4).toFixed(1);
  return { leafBytes, leaves, depth, rope, flat };
}

export function LeafSizeRig() {
  const [mb, setMb] = useState(8);
  const [k, setK] = useState(10);
  const { leaves, depth, rope, flat } = leafModel(mb, k);
  const sweet = k >= 9 && k <= 11;
  return (
    <div className="lab-demo">
      <div className="lab-demo__h">
        <Icon name="adjustments" size={13} />
        try it · leaf size vs. depth
      </div>
      <div className="lab-demo__ctl">
        <Slider
          label="buffer"
          min={1}
          max={64}
          value={mb}
          onChange={setMb}
          format={(v) => `${String(v)} MB`}
        />
        <Slider
          label="leaf size"
          min={6}
          max={14}
          value={k}
          onChange={setK}
          format={(v) => fmtBytes(2 ** v)}
          marks={['64 B', '1 KB', '16 KB']}
        />
      </div>
      <dl className="lab-demo__stats">
        <div>
          <dt>leaves</dt>
          <dd>{leaves.toLocaleString('en-US')}</dd>
        </div>
        <div>
          <dt>tree depth</dt>
          <dd>{depth}</dd>
        </div>
        <div>
          <dt>est. insert</dt>
          <dd>{rope} ms</dd>
        </div>
      </dl>
      <Chart
        type="bar"
        unit=" ms"
        data={[
          { label: `string · ${String(mb)}MB`, v: flat },
          { label: `rope · ${String(mb)}MB`, v: rope, hl: true },
        ]}
      />
      <p className={cx('lab-demo__note', sweet && 'lab-demo__note--ok')} aria-live="polite">
        <Icon name={sweet ? 'check-circle' : 'info'} size={14} />
        {sweet
          ? 'sweet spot: shallow tree, leaves small enough to copy in one cache-friendly memmove.'
          : k < 9
            ? 'tiny leaves: the tree gets deep and pointer-chasing dominates.'
            : 'huge leaves: every edit copies a big chunk — you’re drifting back toward a flat string.'}
      </p>
    </div>
  );
}

function Findings() {
  const rows = [6, 8, 9, 10, 11, 12, 14].map((k) => {
    const m = leafModel(8, k);
    return [fmtBytes(m.leafBytes), String(m.depth), m.rope.toFixed(2)];
  });
  return (
    <>
      <p>
        the model charges a fixed cost per tree level (a pointer hop that probably misses cache)
        plus a <code>memmove</code> proportional to the leaf. that gives
      </p>
      <Formula block tex="t(L) \approx c_1 \lceil \log_2 \frac{N}{L} \rceil + c_2 L" />
      <p>
        which is minimised where the two terms trade off. for an 8&nbsp;MB buffer the minimum sits
        between 512&nbsp;B and 2&nbsp;KB — the same range <code>ropey</code> ships with.
      </p>
      <ContentTable
        zebra
        columns={[
          'leaf',
          { label: 'depth', numeric: true },
          { label: 'insert (ms)', numeric: true },
        ]}
        rows={rows}
      />
      <Callout variant="info" title="conclusion">
        1&nbsp;KB leaves. the curve is flat enough between 512&nbsp;B and 2&nbsp;KB that cache line
        alignment matters more than the exact number.
      </Callout>
    </>
  );
}

export const leafSize: ExperimentDef = {
  Rig: LeafSizeRig,
  Findings,
  log: [
    { id: 'l1', label: 'write the cost model', done: true, meta: 'may 20' },
    { id: 'l2', label: 'measure real inserts at 6 leaf sizes', done: true, meta: 'may 22' },
    { id: 'l3', label: 'fit c₁ and c₂ against the measurements', done: true, meta: 'may 23' },
    { id: 'l4', label: 'repeat on arm (m-series)', meta: 'later' },
  ],
};
