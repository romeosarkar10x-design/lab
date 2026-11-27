Topic tag / filter chip with a Signal `#` — post tags, tag clouds, archive filters.

```jsx
<Tag href="/tags/rust">rust</Tag>
<Tag count={12}>webgpu</Tag>
<Tag active>systems</Tag>     {/* filter applied */}
```

`count` shows a post count; `active` is the selected/filtering state. Renders as `<a>` by default — pass `as="button"` for client-side filters.
