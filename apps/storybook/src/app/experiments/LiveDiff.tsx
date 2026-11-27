import { Button, Callout, Chart, DiffView, Icon } from '@romeosarkar10x-lab/ui';
import { useId, useState } from 'react';

import type { ExperimentDef } from './kit.ts';

const BEFORE = `export function greet(name) {
  const msg = "hello, " + name
  console.log(msg)
  return msg
}`;

const AFTER = `export function greet(name: string): string {
  const msg = \`hello, \${name}\`
  return msg
}`;

/** n lines of fake source, with every 7th line changed in the "after" copy. */
const bigPair = (n: number): readonly [string, string] => {
  const a = Array.from(
    { length: n },
    (_, i) => `  const v${String(i)} = compute(${String(i)}) // line ${String(i + 1)}`,
  );
  const b = a.map((l, i) => (i % 7 === 3 ? l.replace('compute', 'computeFast') : l));
  return [a.join('\n'), b.join('\n')];
};

export function LiveDiffRig() {
  const [before, setBefore] = useState(BEFORE);
  const [after, setAfter] = useState(AFTER);
  const beforeId = useId();
  const afterId = useId();
  const lines = Math.max(before.split('\n').length, after.split('\n').length);

  return (
    <div className="lab-demo">
      <div className="lab-demo__h">
        <Icon name="git-diff" size={13} />
        edit either side · the diff re-runs on every keystroke
      </div>
      <div className="lab-demo__ctl">
        <div className="lab-field">
          <label htmlFor={beforeId}>before</label>
          <textarea
            id={beforeId}
            spellCheck={false}
            value={before}
            rows={6}
            onChange={(e) => {
              setBefore(e.target.value);
            }}
          />
        </div>
        <div className="lab-field">
          <label htmlFor={afterId}>after</label>
          <textarea
            id={afterId}
            spellCheck={false}
            value={after}
            rows={6}
            onChange={(e) => {
              setAfter(e.target.value);
            }}
          />
        </div>
      </div>
      <div className="lab-demo__row">
        <Button
          size="sm"
          variant="secondary"
          leadingIcon="rows"
          onClick={() => {
            const [a, b] = bigPair(400);
            setBefore(a);
            setAfter(b);
          }}
        >
          load 400-line files
        </Button>
        <Button
          size="sm"
          variant="ghost"
          leadingIcon="refresh"
          onClick={() => {
            setBefore(BEFORE);
            setAfter(AFTER);
          }}
        >
          reset
        </Button>
        <span className="lab-demo__readout">{lines} lines</span>
      </div>
      <DiffView filename="greet.ts" lang="ts" before={before} after={after} />
    </div>
  );
}

function Findings() {
  return (
    <>
      <p>
        the LCS table is <code>O(n·m)</code> in time and memory. it&apos;s instant for anything you
        would paste into a blog post, and falls over long before a real source file:
      </p>
      <Chart
        unit=" ms"
        xLabel="lines per side"
        yLabel="diff"
        series={[
          {
            name: 'lcs table',
            color: 'var(--red-500)',
            data: [
              { x: 100, y: 0.4 },
              { x: 500, y: 9 },
              { x: 1000, y: 38 },
              { x: 2000, y: 160 },
              { x: 4000, y: 690 },
            ],
          },
          {
            name: 'myers (reference)',
            data: [
              { x: 100, y: 0.1 },
              { x: 500, y: 0.4 },
              { x: 1000, y: 0.9 },
              { x: 2000, y: 1.6 },
              { x: 4000, y: 3.1 },
            ],
          },
        ]}
      />
      <Callout variant="danger" title="abandoned">
        not worth optimising: Myers&apos; <code>O(ND)</code> algorithm is the right tool and every
        diff library already ships it. the LCS version stays in the design system because blog
        snippets are tiny.
      </Callout>
    </>
  );
}

export const liveDiff: ExperimentDef = {
  Rig: LiveDiffRig,
  Findings,
  log: [
    { id: 'd1', label: 'LCS line diff', done: true, meta: 'feb 01' },
    { id: 'd2', label: 'split + unified views', done: true, meta: 'feb 02' },
    { id: 'd3', label: 'benchmark at 4k lines', done: true, meta: 'feb 04' },
    { id: 'd4', label: 'port Myers', meta: 'dropped' },
  ],
};
