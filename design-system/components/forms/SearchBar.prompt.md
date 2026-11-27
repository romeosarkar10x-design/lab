Header search field. By default it's a command-palette trigger (button look + shortcut keycaps); pass `onChange` to make it a live input.

```jsx
<SearchBar onClick={openPalette} />
<SearchBar placeholder="filter posts…" value={q} onChange={e => setQ(e.target.value)} shortcut="" />
```
