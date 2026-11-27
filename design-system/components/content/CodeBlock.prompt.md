Syntax-highlighted code block — the centerpiece content component. Filename bar, language tag, copy button, line-number gutter, and line highlighting.

```jsx
<CodeBlock
  filename="rope.ts" lang="ts" highlightLines={[2]}
  code={`function split(rope, i) {\n  const left = rope.slice(0, i)\n  return [left, rope.slice(i)]\n}`}
/>
```

The built-in tokenizer covers comments/strings/numbers/keywords/calls. In Astro, highlight server-side (Shiki) and pass the markup via `html` to bypass it. `showLineNumbers={false}` for one-liners; `copyable={false}` to hide copy.
