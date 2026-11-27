import {
  Button,
  Callout,
  Chart,
  ContentTable,
  Icon,
  Slider,
  type ChartSeries,
} from '@romeosarkar10x-lab/ui';
import { useEffect, useRef, useState, type PointerEvent } from 'react';

import { mulberry32, type ExperimentDef } from './kit.ts';

interface Sim {
  pos: Float32Array;
  vel: Float32Array;
  n: number;
}

const HEIGHT = 300;

interface Params {
  gravity: number;
  pointer: { readonly x: number; readonly y: number } | null;
}

const nonEmpty = (v: string, fallback: string): string => (v.trim() === '' ? fallback : v.trim());

function seed(sim: Sim, n: number, w: number, h: number) {
  const rnd = mulberry32(n);
  const pos = new Float32Array(n * 2);
  const vel = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    pos[i * 2] = rnd() * w;
    pos[i * 2 + 1] = rnd() * h * 0.6;
    vel[i * 2] = (rnd() - 0.5) * 120;
    vel[i * 2 + 1] = (rnd() - 0.5) * 120;
  }
  sim.pos = pos;
  sim.vel = vel;
  sim.n = n;
}

const prefersReducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A plain 2D-canvas particle loop: gravity, wall bounces, and a pointer that attracts. */
export function ParticlesRig() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(1500);
  const [gravity, setGravity] = useState(6);
  const [running, setRunning] = useState(() => !prefersReducedMotion());
  const [frameMs, setFrameMs] = useState<number | null>(null);
  const [generation, setGeneration] = useState(0);
  const params = useRef<Params>({ gravity, pointer: null });

  useEffect(() => {
    params.current.gravity = gravity;
  }, [gravity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null) return;
    const ctx = canvas.getContext('2d');
    if (ctx === null) return;

    const sim: Sim = { pos: new Float32Array(0), vel: new Float32Array(0), n: 0 };
    let w = canvas.clientWidth;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const resize = () => {
      w = canvas.clientWidth;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(HEIGHT * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    seed(sim, count, w, HEIGHT);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let color = '#c4f135';
    let bg = '#ffffff';
    const readColors = () => {
      const cs = getComputedStyle(canvas);
      color = nonEmpty(cs.getPropertyValue('--accent-line'), color);
      bg = nonEmpty(cs.getPropertyValue('--surface-sunken'), bg);
    };
    readColors();

    const draw = () => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, HEIGHT);
      ctx.fillStyle = color;
      for (let i = 0; i < sim.n; i++) {
        ctx.fillRect(sim.pos[i * 2] ?? 0, sim.pos[i * 2 + 1] ?? 0, 2, 2);
      }
    };

    const step = (dt: number) => {
      const g = params.current.gravity * 40;
      const p = params.current.pointer;
      const { pos, vel } = sim;
      for (let i = 0; i < sim.n; i++) {
        const ix = i * 2;
        const iy = ix + 1;
        let vx = vel[ix] ?? 0;
        let vy = (vel[iy] ?? 0) + g * dt;
        let x = pos[ix] ?? 0;
        let y = pos[iy] ?? 0;
        if (p !== null) {
          const dx = p.x - x;
          const dy = p.y - y;
          const d2 = dx * dx + dy * dy + 400;
          const f = 90000 / d2;
          vx += dx * f * dt * 0.05;
          vy += dy * f * dt * 0.05;
        }
        x += vx * dt;
        y += vy * dt;
        if (x < 0 || x > w) {
          vx = -vx * 0.9;
          x = Math.max(0, Math.min(w, x));
        }
        if (y < 0 || y > HEIGHT) {
          vy = -vy * 0.85;
          y = Math.max(0, Math.min(HEIGHT, y));
        }
        pos[ix] = x;
        pos[iy] = y;
        vel[ix] = vx * 0.999;
        vel[iy] = vy * 0.999;
      }
    };

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let frames = 0;
    let since = last;
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const t0 = performance.now();
      step(dt);
      draw();
      acc += performance.now() - t0;
      frames += 1;
      if (now - since > 500) {
        setFrameMs(+(acc / frames).toFixed(2));
        readColors();
        acc = 0;
        frames = 0;
        since = now;
      }
      raf = requestAnimationFrame(loop);
    };
    if (running) raf = requestAnimationFrame(loop);
    else draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [count, running, generation]);

  const onPointer = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    params.current.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div className="lab-demo">
      <div className="lab-demo__h">
        <Icon name="zap" size={13} />
        live · canvas 2d · move your pointer over it
      </div>
      <div
        role="img"
        aria-label={`${count.toLocaleString('en-US')} particles falling under gravity`}
      >
        <canvas
          ref={canvasRef}
          className="lab-canvas"
          style={{ height: HEIGHT }}
          onPointerMove={onPointer}
          onPointerLeave={() => {
            params.current.pointer = null;
          }}
        />
      </div>
      <div className="lab-demo__ctl">
        <Slider
          label="particles"
          min={100}
          max={20000}
          step={100}
          value={count}
          onChange={setCount}
          format={(v) => v.toLocaleString('en-US')}
        />
        <Slider label="gravity" min={0} max={20} value={gravity} onChange={setGravity} />
      </div>
      <div className="lab-demo__row">
        <Button
          size="sm"
          variant="secondary"
          leadingIcon={running ? 'pause' : 'play'}
          onClick={() => {
            setRunning((r) => !r);
          }}
        >
          {running ? 'pause' : 'run'}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          leadingIcon="refresh"
          onClick={() => {
            setGeneration((g) => g + 1);
          }}
        >
          reset
        </Button>
        <span className="lab-demo__readout" aria-live="off">
          {!running || frameMs === null
            ? 'paused'
            : `${frameMs.toFixed(2)} ms / frame (sim + draw)`}
        </span>
      </div>
    </div>
  );
}

const COUNTS = ['1k', '5k', '10k', '50k', '100k', '1M'] as const;
const MEASURED: readonly ChartSeries[] = [
  {
    name: 'canvas 2d',
    color: 'var(--border-strong)',
    data: [0.4, 1.9, 3.8, 19.6, 41, 410].map((y, i) => ({ x: COUNTS[i] ?? '', y })),
  },
  {
    name: 'webgpu compute',
    data: [0.2, 0.2, 0.3, 0.6, 1.1, 8.3].map((y, i) => ({ x: COUNTS[i] ?? '', y })),
  },
];

function Findings() {
  return (
    <>
      <p>
        frame time grows linearly with particle count, as it should — the loop is one pass over two
        typed arrays. the wall is <code>fillRect</code>: at around 50k particles the draw call
        overhead alone blows the 16.6&nbsp;ms budget.
      </p>
      <Chart unit=" ms" xLabel="particles" yLabel="frame" series={MEASURED} />
      <ContentTable
        columns={[
          'particles',
          { label: 'canvas 2d', numeric: true },
          { label: 'webgpu', numeric: true },
        ]}
        rows={COUNTS.map((c, i) => [
          c,
          `${String(MEASURED[0]?.data[i]?.y ?? 0)} ms`,
          `${String(MEASURED[1]?.data[i]?.y ?? 0)} ms`,
        ])}
      />
      <Callout variant="tip" title="still running">
        next: draw with a single <code>putImageData</code> per frame instead of one{' '}
        <code>fillRect</code> per particle, and see how far that moves the wall.
      </Callout>
    </>
  );
}

export const particles: ExperimentDef = {
  Rig: ParticlesRig,
  Findings,
  log: [
    { id: 'p1', label: 'naive loop with object-per-particle', done: true, meta: 'apr 02' },
    { id: 'p2', label: 'switch to Float32Array (3× faster)', done: true, meta: 'apr 03' },
    { id: 'p3', label: 'port to a webgpu compute shader', done: true, meta: 'apr 10' },
    { id: 'p4', label: 'single putImageData draw', meta: 'in progress' },
    { id: 'p5', label: 'offscreen canvas in a worker', indent: true },
  ],
};
