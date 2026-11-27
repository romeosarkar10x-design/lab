/** The shorter notes: wasm, webgpu, raster, lsp. */
import {
  Blockquote,
  Callout,
  Chart,
  CodeBlock,
  ContentTable,
  Details,
  Diagram,
  DiffView,
  Figure,
  Formula,
  Poll,
  Quiz,
  TaskList,
  TerminalReplay,
} from '@romeosarkar10x-lab/ui';

import { Link } from '../context.tsx';
import { Block, H2, P, toc, type ArticleDef } from './kit.tsx';

/* ------------------------------------------------------------------ wasm */

const CARGO_BEFORE = `[package]
name = "ropey-wasm"
version = "0.1.0"

[dependencies]
wasm-bindgen = "0.2"
serde_json = "1"`;

const CARGO_AFTER = `[package]
name = "ropey-wasm"
version = "0.1.0"

[dependencies]
wasm-bindgen = "0.2"
miniserde = "0.1"

[profile.release]
opt-level = "z"
lto = true
codegen-units = 1
panic = "abort"`;

function WasmBody() {
  return (
    <>
      <P id="p-intro">
        i wanted the rope from <Link to={{ page: 'post', slug: 'rope' }}>the rope post</Link> to run
        in the browser. the first build was 1.2&nbsp;MB. this is how it got to 90&nbsp;KB.
      </P>
      <H2 id="build">the first build</H2>
      <Block id="t-build" kind="demo" label="wasm-pack build">
        <TerminalReplay
          title="~/ropey-wasm — zsh"
          height={170}
          steps={[
            { cmd: 'wasm-pack build --release --target web' },
            { out: '[INFO]: Compiling to Wasm...', tone: 'dim', delay: 500 },
            { out: '    Finished release [optimized] target(s) in 9.82s', tone: 'dim', delay: 800 },
            { out: '[INFO]: Optimizing wasm binaries with `wasm-opt`...', tone: 'dim' },
            { out: 'pkg/ropey_wasm_bg.wasm   1,214,880 bytes', tone: 'err', delay: 500 },
          ]}
        />
      </Block>
      <H2 id="budget">the size budget</H2>
      <P id="p-budget">
        each change below is cumulative. the two that mattered were dropping <code>serde_json</code>{' '}
        and turning on LTO:
      </P>
      <Block id="f-size" kind="figure" label="Fig. 1">
        <Figure index={1} caption="binary size after each change, in KB.">
          <Chart
            type="bar"
            unit=" KB"
            data={[
              { label: 'first build', v: 1186 },
              { label: 'opt-level = "z"', v: 742 },
              { label: 'lto + 1 codegen unit', v: 401 },
              { label: 'serde_json → miniserde', v: 162 },
              { label: 'panic = "abort"', v: 118 },
              { label: 'wasm-opt -Oz', v: 90, hl: true },
            ]}
          />
        </Figure>
      </Block>
      <Block id="diff-cargo" kind="code" label="Cargo.toml diff">
        <DiffView filename="Cargo.toml" lang="toml" before={CARGO_BEFORE} after={CARGO_AFTER} />
      </Block>
      <Block id="c-abort" kind="callout" label="panic = abort">
        <Callout variant="warning" title="panic = abort has a cost">
          a panic now kills the whole wasm instance instead of unwinding. fine for a demo; think
          twice for anything holding user data.
        </Callout>
      </Block>
      <TaskList
        title="checklist for next time"
        items={[
          { id: 'w1', label: 'start with opt-level = "z" and lto', done: true },
          { id: 'w2', label: 'run twiggy top before adding a dependency', done: true },
          { id: 'w3', label: 'avoid fmt in hot paths (it pulls in a lot)' },
          { id: 'w4', label: 'try wee_alloc → lol_alloc', meta: 'maybe' },
        ]}
      />
    </>
  );
}

/* ------------------------------------------------------------------ webgpu */

const WGSL = `@group(0) @binding(0) var<storage, read_write> pos: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> vel: array<vec2f>;
@group(0) @binding(2) var<uniform> dt: f32;

@compute @workgroup_size(64)
fn step(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&pos)) { return; }
  vel[i].y += 9.8 * dt;
  pos[i] += vel[i] * dt;
  if (pos[i].y > 1.0) { vel[i].y *= -0.85; pos[i].y = 1.0; }
}`;

function WebgpuBody() {
  return (
    <>
      <P id="p-intro">
        my <Link to={{ page: 'experiment', slug: 'particles' }}>canvas particle experiment</Link>{' '}
        hit a wall at about 50k particles. moving the simulation to a compute shader moved the wall
        to well past a million.
      </P>
      <H2 id="shader">the shader</H2>
      <Block id="c-wgsl" kind="code" label="step.wgsl">
        <CodeBlock filename="step.wgsl" lang="rust" code={WGSL} highlightLines={[5]} />
      </Block>
      <Quiz
        question="the shader runs with @workgroup_size(64). how many workgroups do you dispatch for 1,000 particles?"
        options={[
          { label: '1,000', why: 'that would launch 64,000 invocations — 64 per particle.' },
          {
            label: '16',
            correct: true,
            why: 'ceil(1000 / 64) = 16. the bounds check handles the 24 spare invocations.',
          },
          { label: '15', why: '15 × 64 = 960, so the last 40 particles would never move.' },
        ]}
      />
      <H2 id="numbers">numbers</H2>
      <Block id="f-fps" kind="figure" label="Fig. 1">
        <Figure index={1} caption="frame time by particle count, m2 macbook air.">
          <Chart
            unit=" ms"
            xLabel="particles"
            yLabel="frame"
            series={[
              {
                name: 'canvas 2d',
                color: 'var(--border-strong)',
                data: [
                  { x: '10k', y: 3.8 },
                  { x: '50k', y: 19.6 },
                  { x: '100k', y: 41 },
                  { x: '1M', y: 410 },
                ],
              },
              {
                name: 'webgpu',
                data: [
                  { x: '10k', y: 0.3 },
                  { x: '50k', y: 0.6 },
                  { x: '100k', y: 1.1 },
                  { x: '1M', y: 8.3 },
                ],
              },
            ]}
          />
        </Figure>
      </Block>
      <Block id="c-melt" kind="callout" label="why it melted">
        <Callout variant="danger" title="why my first version melted">
          i read the positions back to the cpu every frame with <code>mapAsync</code>. the gpu sat
          idle waiting for the copy. rendering straight from the storage buffer fixed it.
        </Callout>
      </Block>
    </>
  );
}

/* ------------------------------------------------------------------ raster */

const EDGE_C = `/* signed area: > 0 when p is left of the edge a→b */
static inline float edge(vec2 a, vec2 b, vec2 p) {
    return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
}

void draw_triangle(vec2 v0, vec2 v1, vec2 v2, uint32_t *px, float *depth) {
    float area = edge(v0, v1, v2);
    for (int y = miny; y <= maxy; y++)
    for (int x = minx; x <= maxx; x++) {
        vec2 p = { x + 0.5f, y + 0.5f };
        float w0 = edge(v1, v2, p) / area;
        float w1 = edge(v2, v0, p) / area;
        float w2 = 1.0f - w0 - w1;
        if (w0 < 0 || w1 < 0 || w2 < 0) continue;
        /* depth test + shade */
    }
}`;

function RasterBody() {
  return (
    <>
      <P id="p-intro">
        no gpu, no opengl, just a <code>uint32_t</code> array and a loop. the whole renderer is
        about 600 lines of c.
      </P>
      <H2 id="pipeline">the pipeline</H2>
      <Block id="d-raster" kind="diagram" label="Fig. 1">
        <Figure index={1} caption="every stage is a plain function call per vertex or per pixel.">
          <Diagram
            nodes={[
              { id: 'v', label: 'vertices', x: 0, y: 0, shape: 'pill' },
              { id: 'mvp', label: 'transform', sub: 'model · view · proj', x: 1, y: 0 },
              { id: 'clip', label: 'clip + divide', x: 2, y: 0 },
              { id: 'rast', label: 'rasterize', sub: 'edge functions', x: 3, y: 0, tone: 'accent' },
              { id: 'z', label: 'depth test', x: 3, y: 1 },
              { id: 'px', label: 'pixels', x: 4, y: 1, shape: 'pill' },
            ]}
            edges={[
              { from: 'v', to: 'mvp' },
              { from: 'mvp', to: 'clip' },
              { from: 'clip', to: 'rast' },
              { from: 'rast', to: 'z' },
              { from: 'z', to: 'px' },
            ]}
          />
        </Figure>
      </Block>
      <H2 id="bary">barycentric coordinates</H2>
      <P id="p-bary">
        a pixel <Formula tex="p" /> is inside the triangle when all three weights are non-negative:
      </P>
      <Formula
        block
        number={1}
        tex="w_0 = \frac{E(v_1, v_2, p)}{E(v_0, v_1, v_2)}, \quad w_0 + w_1 + w_2 = 1"
      />
      <Block id="c-edge" kind="code" label="raster.c">
        <CodeBlock filename="raster.c" lang="c" code={EDGE_C} highlightLines={[11, 12, 13]} />
      </Block>
      <Details summary="why the + 0.5f?" meta="pixel centers">
        <p>
          a pixel is a square, and its sample point is its center. without the half-pixel offset,
          two triangles that share an edge can both claim — or both skip — the pixels along it.
        </p>
      </Details>
      <ContentTable
        columns={[
          'model',
          { label: 'triangles', numeric: true },
          { label: 'ms / frame', numeric: true },
        ]}
        rows={[
          ['cube', '12', '0.2'],
          ['suzanne', '968', '1.9'],
          ['stanford bunny', '69,451', '31.0'],
        ]}
      />
    </>
  );
}

/* ------------------------------------------------------------------ lsp */

const HOVER_JSON = `{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "textDocument/hover",
  "params": {
    "textDocument": { "uri": "file:///toy/main.toy" },
    "position": { "line": 3, "character": 9 }
  }
}`;

function LspBody() {
  return (
    <>
      <P id="p-intro">
        today i learned that a useful language server needs surprisingly little of the spec. hovers
        and go-to-definition are two request types and one symbol table.
      </P>
      <H2 id="wire">on the wire</H2>
      <P id="p-wire">
        it&apos;s json-rpc over stdin and stdout, each message prefixed with a{' '}
        <code>Content-Length</code> header. this is the whole hover request:
      </P>
      <Block id="c-hover" kind="code" label="hover request">
        <CodeBlock filename="hover.json" lang="json" code={HOVER_JSON} highlightLines={[4]} />
      </Block>
      <Block id="t-lsp" kind="demo" label="lsp log">
        <TerminalReplay
          title="toy-lsp — stderr"
          height={150}
          steps={[
            { cmd: 'toy-lsp --stdio' },
            { out: '→ initialize (capabilities: hover, definition)', tone: 'dim', delay: 400 },
            { out: '→ textDocument/didOpen main.toy', tone: 'dim' },
            { out: '→ textDocument/hover 3:9', delay: 600 },
            { out: '← fn add(a: int, b: int) -> int   (0.4 ms)', tone: 'ok' },
          ]}
        />
      </Block>
      <Block id="c-sync" kind="callout" label="sync mode">
        <Callout variant="tip" title="start with full sync">
          set <code>textDocumentSync</code> to <code>Full</code>. incremental sync is an
          optimisation you won&apos;t need until files are huge — and it&apos;s where all the bugs
          live.
        </Callout>
      </Block>
      <Block id="bq-lsp" kind="quote" label="quote">
        <Blockquote cite="the LSP spec, paraphrased">
          the protocol is designed so that a server can implement as little as it wants.
        </Blockquote>
      </Block>
      <Poll
        question="which feature should the toy language server get next?"
        options={[
          { label: 'completion', votes: 22 },
          { label: 'rename', votes: 9 },
          { label: 'semantic tokens', votes: 14 },
        ]}
      />
    </>
  );
}

export const wasm: ArticleDef = {
  toc: toc(['build', 'the first build', 2], ['budget', 'the size budget', 2]),
  Body: WasmBody,
  comments: [
    {
      id: 'w1',
      author: 'theo',
      time: '1mo ago',
      body: 'twiggy is the real hero here. `twiggy dominators` showed me fmt was 40% of my binary.',
      reactions: [{ type: '+1', count: 6 }],
    },
  ],
};

export const webgpu: ArticleDef = {
  toc: toc(['shader', 'the shader', 2], ['numbers', 'numbers', 2]),
  Body: WebgpuBody,
  comments: [],
};

export const raster: ArticleDef = {
  toc: toc(['pipeline', 'the pipeline', 2], ['bary', 'barycentric coordinates', 2]),
  Body: RasterBody,
  comments: [
    {
      id: 'r1',
      author: 'kai',
      time: '2mo ago',
      body: 'the top-left fill rule is the next rabbit hole. enjoy!',
      reactions: [{ type: 'laugh', count: 2 }],
    },
  ],
};

export const lsp: ArticleDef = {
  toc: toc(['wire', 'on the wire', 2]),
  Body: LspBody,
  comments: [],
};
