Square icon-only control — header chrome, toolbars, card actions. Always pass `label` (drives aria-label + native tooltip).

```jsx
<IconButton icon="sun" label="Toggle theme" />
<IconButton icon="maximize" label="Fullscreen" variant="outline" />
<IconButton icon="hash" label="Copy link" active />
```

`variant`: `ghost` (default) or `outline`. `active` shows the Signal wash for toggled state.
