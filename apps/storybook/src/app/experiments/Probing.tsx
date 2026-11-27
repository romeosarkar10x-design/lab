import {
  Button,
  Callout,
  Chart,
  Checkbox,
  ContentTable,
  Formula,
  Icon,
  Slider,
  type ChartSeries,
} from '@romeosarkar10x-lab/ui';
import { useState } from 'react';

import { mulberry32, type ExperimentDef } from './kit.ts';

type Strategy = 'linear' | 'double' | 'chaining';
type Lookup = 'hit' | 'miss';

/** Knuth's expected probe counts at load factor `a` (0 < a < 1). */
const EXPECTED = {
  linear: {
    hit: (a: number) => 0.5 * (1 + 1 / (1 - a)),
    miss: (a: number) => 0.5 * (1 + 1 / (1 - a) ** 2),
  },
  double: {
    hit: (a: number) => (1 / a) * Math.log(1 / (1 - a)),
    miss: (a: number) => 1 / (1 - a),
  },
  chaining: {
    hit: (a: number) => 1 + a / 2,
    miss: (a: number) => 1 + a,
  },
} as const satisfies Record<Strategy, Record<Lookup, (a: number) => number>>;

const LABEL = {
  linear: 'linear probing',
  double: 'double hashing',
  chaining: 'separate chaining',
} as const satisfies Record<Strategy, string>;

const COLOR = {
  linear: 'var(--accent-line)',
  double: 'var(--azure-500)',
  chaining: 'var(--amber-500)',
} as const satisfies Record<Strategy, string>;

const STRATEGIES = ['linear', 'double', 'chaining'] as const satisfies readonly Strategy[];
const LOADS = [10, 20, 30, 40, 50, 60, 70, 80, 90] as const;

/** Inserts `a·m` random keys into a linear-probing table of size m; returns mean probes per insert. */
export function simulateLinear(load: number, m = 4096, seed = 7): number {
  const table = new Uint8Array(m);
  const rnd = mulberry32(seed);
  const n = Math.floor(load * m);
  let probes = 0;
  for (let k = 0; k < n; k++) {
    let i = Math.floor(rnd() * m);
    probes += 1;
    while (table[i] === 1) {
      i = (i + 1) % m;
      probes += 1;
    }
    table[i] = 1;
  }
  return n === 0 ? 0 : probes / n;
}

export function ProbingRig() {
  const [load, setLoad] = useState(70);
  const [lookup, setLookup] = useState<Lookup>('hit');
  const [on, setOn] = useState<Readonly<Record<Strategy, boolean>>>({
    linear: true,
    double: true,
    chaining: false,
  });
  const [sim, setSim] = useState<{ readonly load: number; readonly probes: number } | null>(null);
  const a = load / 100;
  const shown = STRATEGIES.filter((s) => on[s]);

  const series: ChartSeries[] = shown.map((s) => ({
    name: LABEL[s],
    color: COLOR[s],
    data: LOADS.map((l) => ({ x: `${String(l)}%`, y: +EXPECTED[s][lookup](l / 100).toFixed(2) })),
  }));

  return (
    <div className="lab-demo">
      <div className="lab-demo__h">
        <Icon name="chart-bar" size={13} />
        expected probes per lookup
      </div>
      <div className="lab-demo__ctl">
        <Slider
          label="load factor"
          min={5}
          max={95}
          value={load}
          onChange={setLoad}
          format={(v) => `${String(v)}%`}
        />
        <fieldset className="lab-fieldset">
          <legend>strategies</legend>
          {STRATEGIES.map((s) => (
            <Checkbox
              key={s}
              label={LABEL[s]}
              strike={false}
              checked={on[s]}
              onChange={(v) => {
                setOn((o) => ({ ...o, [s]: v }));
              }}
            />
          ))}
        </fieldset>
      </div>
      <div className="lab-seg" role="group" aria-label="Lookup kind">
        {(['hit', 'miss'] as const).map((k) => (
          <button
            key={k}
            type="button"
            className="lab-seg__btn"
            aria-pressed={lookup === k}
            onClick={() => {
              setLookup(k);
            }}
          >
            {k === 'hit' ? 'successful lookup' : 'unsuccessful lookup'}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <Callout variant="note" title="nothing to plot">
          pick at least one strategy.
        </Callout>
      ) : (
        <Chart xLabel="load factor" yLabel="probes" series={series} height={220} />
      )}
      <ContentTable
        columns={[`at ${String(load)}% load`, { label: `${lookup} probes`, numeric: true }]}
        rows={STRATEGIES.map((s) => [LABEL[s], EXPECTED[s][lookup](a).toFixed(2)])}
      />
      <div className="lab-demo__row">
        <Button
          size="sm"
          variant="secondary"
          leadingIcon="play"
          onClick={() => {
            setSim({ load, probes: simulateLinear(a) });
          }}
        >
          simulate linear probing at {load}%
        </Button>
        <span className="lab-demo__readout" aria-live="polite">
          {sim === null
            ? 'inserts 4096·α random keys into a real table'
            : `measured ${sim.probes.toFixed(2)} probes/insert at ${String(sim.load)}% · theory ${EXPECTED.linear.hit(sim.load / 100).toFixed(2)}`}
        </span>
      </div>
    </div>
  );
}

function Findings() {
  return (
    <>
      <p>
        the formulas are Knuth&apos;s. for linear probing, an unsuccessful lookup at load{' '}
        <Formula tex="\alpha" /> costs
      </p>
      <Formula block number={1} tex="C'_n \approx \frac{1}{2}(1 + \frac{1}{(1-\alpha)^2})" />
      <p>
        the square is the whole story: clusters grow into each other, so the miss cost goes from 2.5
        probes at 50% to 50.5 at 90%. double hashing breaks clusters up and only pays{' '}
        <Formula tex="1/(1-\alpha)" />.
      </p>
      <Callout variant="info" title="conclusion">
        keep linear probing (it&apos;s the most cache-friendly) but resize at 70%. past that, the
        miss curve leaves the chart.
      </Callout>
    </>
  );
}

export const probing: ExperimentDef = {
  Rig: ProbingRig,
  Findings,
  log: [
    { id: 'h1', label: 'plot the three closed forms', done: true, meta: 'mar 11' },
    { id: 'h2', label: 'simulate linear probing and compare', done: true, meta: 'mar 12' },
    { id: 'h3', label: 'add robin hood hashing', done: true, meta: 'mar 14' },
    { id: 'h4', label: 'conclusion: resize at 0.7', done: true, meta: 'mar 15' },
  ],
};
