Inline stroke icon (**Tabler** geometry) that inherits `currentColor` — use anywhere a glyph is needed; no network/CDN dependency. In production this maps 1:1 to **`react-icons/tb`** (e.g. `<TbSearch/>`, `<TbBrandGithub/>`).

```jsx
<Icon name="search" size={18} />
<Icon name="github" size={20} strokeWidth={1.75} />
```

`name` is one of the registry keys (search, sun, moon, maximize, github, copy, check, chevron-*, hash, link, terminal, git-commit, message-square, …) — plus the 8 GitHub reaction glyphs: `thumb-up`, `thumb-down`, `mood-smile`, `confetti`, `mood-confused`, `heart`, `rocket`, `eye`. Pass `title` to expose it to assistive tech; otherwise it's `aria-hidden`.

To add a glyph: copy the Tabler icon's path data into the `ICONS` registry under a new key.
