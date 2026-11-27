(() => {
const NS = window.Romeosarkar10xLabDesignSystem_d68f04;
/* ================= mock data ================= */
const POSTS = [
  { slug:'rope', title:'a rope from scratch', date:'May 28, 2026', month:'May', read:7,
    status:{label:'new',variant:'accent'}, tags:['rust','editors','systems'],
    excerpt:'building the data structure every text editor secretly runs on — and the two unicode bugs that ate an evening each.' },
  { slug:'webgpu', title:'a thousand particles in webgpu', date:'Apr 14, 2026', month:'Apr', read:9,
    tags:['webgpu','graphics'],
    excerpt:'a compute-shader particle system that stays at 120fps. notes on storage buffers, workgroups, and why my first version melted.' },
  { slug:'planner', title:'a tiny SQL query planner', date:'Mar 30, 2026', month:'Mar', read:11,
    tags:['databases','compilers'],
    excerpt:'from parse tree to physical plan in ~800 lines. cost models, join ordering, and the moment it beat my hand-written loop.' },
  { slug:'raster', title:'a software rasterizer, no gpu', date:'Mar 02, 2026', month:'Mar', read:8,
    tags:['graphics','c'],
    excerpt:'triangles, barycentric coordinates, and a depth buffer — drawing a spinning model with nothing but a pixel array.' },
  { slug:'lsp', title:'a language server in a weekend', date:'Feb 11, 2026', month:'Feb', read:6,
    status:{label:'updated',variant:'info'}, tags:['tooling','rust'],
    excerpt:'just enough of the LSP spec to get hovers and go-to-definition working in vscode for a toy language.' },
  { slug:'wasm', title:'shipping rust to the browser', date:'Jan 22, 2026', month:'Jan', read:5,
    tags:['rust','wasm'],
    excerpt:'wasm-bindgen, the size budget, and getting a 1.2MB binary down to 90KB without losing my mind.' },
];
const BUILDS = [
  { title:'pidgin', desc:'a toy relational db with a real query planner.', lang:'Rust', color:'#d97706', stars:412, wip:true },
  { title:'raster', desc:'cpu triangle rasterizer in ~600 loc.', lang:'C', color:'#6b7280', stars:188 },
  { title:'flick', desc:'frame-accurate gif & video scrubber.', lang:'TypeScript', color:'#2d7ff9', stars:96 },
  { title:'ropey-notes', desc:'the editor experiments from these notes.', lang:'Rust', color:'#d97706', stars:233 },
];

/* Topic hierarchy — learnings + experiments share one tree (same category).
   Depth-3 leaves whose id matches a post slug navigate to that post; nodes
   deeper than 3 collapse into their depth-3 parent (heading + count). */
const TOPIC_TREE = [
  { id:'learnings', label:'learnings', icon:'book-open', defaultOpen:true, children:[
    { id:'t-systems', label:'systems', defaultOpen:true, children:[
      { id:'rope', label:'a rope from scratch', icon:'file-text' },
      { id:'t-mem', label:'memory & allocators', children:[
        { id:'t-arenas', label:'arena allocators', children:[
          { id:'t-bump', label:'bump pointers' }, { id:'t-reset', label:'reset & scopes' },
        ]},
        { id:'t-slabs', label:'slab allocators' },
      ]},
      { id:'t-concurrency', label:'concurrency', children:[
        { id:'t-locks', label:'locks vs lock-free' }, { id:'t-channels', label:'channels' },
      ]},
    ]},
    { id:'t-graphics', label:'graphics', children:[
      { id:'raster', label:'a software rasterizer', icon:'file-text' },
      { id:'t-shading', label:'shading models', children:[
        { id:'t-brdf', label:'brdf basics' }, { id:'t-pbr', label:'physically-based' },
      ]},
    ]},
  ]},
  { id:'experiments', label:'experiments', icon:'zap', defaultOpen:true, children:[
    { id:'x-webgpu', label:'webgpu', defaultOpen:true, children:[
      { id:'webgpu', label:'a thousand particles', icon:'file-text' },
      { id:'x-reduce', label:'parallel reduce' },
    ]},
    { id:'x-compilers', label:'compilers', children:[
      { id:'planner', label:'a tiny SQL query planner', icon:'file-text' },
      { id:'lsp', label:'a language server', icon:'file-text' },
    ]},
    { id:'x-wasm', label:'wasm', children:[
      { id:'wasm', label:'shipping rust to the browser', icon:'file-text' },
    ]},
  ]},
];
/* Builds — projects, each a tree of concepts; kept in their own branch. */
const BUILD_TREE = [
  { id:'b-pidgin', label:'pidgin', icon:'folder', meta:'WIP', defaultOpen:true, children:[
    { id:'b-planner', label:'query planner', children:[
      { id:'b-cost', label:'cost model' }, { id:'b-join', label:'join ordering' },
    ]},
    { id:'b-storage', label:'storage engine' },
  ]},
  { id:'b-raster', label:'raster', icon:'folder', children:[
    { id:'b-trisetup', label:'triangle setup' },
  ]},
  { id:'b-flick', label:'flick', icon:'folder' },
  { id:'b-ropey', label:'ropey-notes', icon:'folder' },
];
const POST_SLUGS = new Set(POSTS.map((p) => p.slug));


Object.assign(window, { POSTS, BUILDS, TOPIC_TREE, BUILD_TREE, POST_SLUGS });

})();
