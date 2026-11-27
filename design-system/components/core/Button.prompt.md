Primary action control with a monospace label — use for any button. Mono casing keeps it in the "lab chrome" voice.

```jsx
<Button variant="primary">run build</Button>
<Button variant="secondary" leadingIcon="github">view source</Button>
<Button variant="primary" hard trailingIcon="arrow-right">read the notes</Button>
<Button variant="ghost" size="sm">cancel</Button>
```

Variants: `primary` (Signal fill) · `secondary` (bordered, default) · `ghost` · `danger` (outline). `hard` adds the brutalist offset shadow for featured CTAs. `block` for full width. `as="a"` to render a link.
