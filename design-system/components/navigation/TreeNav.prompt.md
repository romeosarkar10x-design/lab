Hierarchical (tree) navigation for the left sidebar — topics → subtopics → … and project trees. Expand/collapse folders; the active node's ancestors auto-expand.

Renders up to `maxDepth` levels (default **3**). A node deeper than that collapses into its depth-3 ancestor, which shows just its **heading + a count** of what's inside — you navigate into it to see the rest (re-rooting the tree on its own page). The data can nest arbitrarily deep; only the display is capped.

```jsx
<TreeNav
  activeId="raster"
  items={[
    { id:'learnings', label:'learnings', icon:'book-open', defaultOpen:true, children:[
      { id:'systems', label:'systems', defaultOpen:true, children:[
        { id:'memory', label:'memory & allocators', children:[   // depth 3 → capped (heading + count)
          { id:'arenas', label:'arena allocators' },             // depth 4 — hidden until you open `memory`
          { id:'slabs',  label:'slab allocators' },
        ]},
        { id:'io', label:'async i/o' },                          // depth 3 leaf
      ]},
      { id:'graphics', label:'graphics', children:[
        { id:'raster', label:'rasterization' },                  // active
      ]},
    ]},
  ]}
/>
```

Group same-category trees (learnings, experiments) under one `TreeNav`, and keep `builds` (projects) in a separate one. `maxDepth` is configurable (2, 4, …). Leaves call `onNavigate(node)`; capped parents navigate too (to re-root deeper).
