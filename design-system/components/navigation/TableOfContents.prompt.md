Right-rail table of contents with scroll-spy. Pass headings as `items`; it tracks the active one as the reader scrolls and highlights it.

```jsx
<TableOfContents
  offset={72}
  items={[
    { id: 'intro', label: 'Why a rope?', depth: 2 },
    { id: 'split', label: 'Splitting', depth: 2 },
    { id: 'bench', label: 'Benchmarks', depth: 3 },
  ]}
/>
```

Heading elements must have matching `id`s. Pass `scrollContainer` (selector/element) when the article scrolls inside a panel rather than the window. Supply `activeId` to control it yourself.
