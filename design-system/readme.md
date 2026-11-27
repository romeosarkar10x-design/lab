# romeosarkar10x-lab — Design System

A design system for **romeosarkar10x-lab**: a personal engineering blog / lab notebook where one developer publishes coding projects, experiments, learnings, and builds. Production target is a **static Astro site on Cloudflare Pages**.

The aesthetic is an **engineering lab notebook crossed with a terminal**: warm “paper” in light mode, deep “ink” in dark mode, monospace UI chrome, one electric‑chartreuse accent (“**Signal**”) used surgically, thin precise borders, a brutalist hard‑offset shadow for featured elements, and a subtle dotted engineering‑grid texture.

> **Greenfield brand.** There was no prior codebase, Figma, or brand kit — this system was designed from the brief. Everything here (palette, type pairing, logo, voice) is a proposal to react to and refine.

## Sources
- Brief: build a cool, unique blog UI for `romeosarkar10x-lab` — code blocks, tables, diagrams, callouts; fixed header (theme toggle, fullscreen, GitHub link, content search, version/commit SHA); left explorer sidebar; right table of contents with active‑section highlighting; giscus‑style comments. Astro + Cloudflare Pages, UI‑only with mocks.
- No external repos / Figma / assets were provided.

---

## How to use this system
- **Global CSS:** link `styles.css` (it `@import`s the token + base files). That alone gives you tokens, `@font-face`/webfont loading, element defaults, and the `.prose` / `.mono-label` / `.grid-texture` helpers.
- **Components:** load `_ds_bundle.js` (compiled) and read from `window.Romeosarkar10xLabDesignSystem_d68f04`. See each component’s `.prompt.md` for usage.
- **Reference screens:** `ui_kits/lab-blog/` — the full interactive blog.

---

## CONTENT FUNDAMENTALS

The voice is a working engineer writing notes to their future self. Honest, specific, a little dry.

- **Person & stance.** First person singular — “i built”, “i learned”, “this bit me”. Addresses the reader as a peer, occasionally “you” for shared experience. Never corporate “we”.
- **Casing.** Prose, titles, and post headlines are **lowercase** (“a rope from scratch”, “pitfalls i hit”). Sentence punctuation is normal. The only UPPERCASE is mono chrome labels (section kickers, badges) where it’s tracked out.
- **Tone.** Plain words over jargon; show the dead ends, not just the win. Concrete numbers (latency, allocation, LOC). Mild self‑deprecation (“my first version melted”). No hype, no growth‑speak.
- **Headlines** name the artifact and the lesson: “a tiny SQL query planner”, “a language server in a weekend”, “a thousand particles in webgpu”. Avoid Title Case and avoid “The Ultimate Guide to…”.
- **Microcopy** is mono and terse: `7 min read`, `v2.3.1`, `4a9f2c1`, `updated 3d ago`, `Fig. 01`, `passing`.
- **Emoji:** never used — not in brand copy, UI chrome, or even reactions. giscus‑style comment **reactions** render as stroke **icons** (see Iconography).
- **Do / don’t** (see `guidelines/foundations/brand-voice.html`):
  - ✅ “i built a tiny rope to learn how editors work. this took three tries — here’s what broke.”
  - ❌ “Leveraging Synergistic Data Structures: A Comprehensive Deep‑Dive 🚀”

---

## VISUAL FOUNDATIONS

### Color
- **Two themes.** Light = warm stone “paper” (`--bg: #f6f4ee`); Dark = warm near‑black “ink” (`--bg: #100f0d`). Both are *warm* neutrals (stone, never blue‑gray). Theme is driven by `data-theme="dark"` on the root; all tokens have semantic aliases that flip.
- **One accent — “Signal”** (`#c4f135`, electric chartreuse). Used surgically: active nav state, brand mark liquid, focus rings, highlighter link underlines, primary‑button fill, the `#` on tags. Never as large fills or backgrounds.
- **Accent text contrast.** On paper, accent *text* uses the deep `--accent-fg` (`#6e8410`); the bright `400` is for fills/marks only. In ink, accent text is `#c4f135`/`#d3f25e`.
- **Semantics:** success (green), warning (amber), danger (warm red), info (azure) — each with a paired tint background for callouts.
- **Syntax theme:** a custom, restrained scheme (rust keywords, olive strings, blue functions, amber numbers) defined per‑theme as `--syn-*`.
- Tokens: `tokens/colors.css`. Specimens: `guidelines/foundations/colors-*.html`.

### Type
- **Three families** (Google Fonts): **Space Grotesk** (display / headings / numerals), **IBM Plex Sans** (long‑form reading & UI), **JetBrains Mono** (code, labels, metadata, all chrome).
- Reading body is **18px / 1.72** for comfort; headings are tight (`-0.02em`…`-0.035em`) and bold.
- **Signature:** mono chrome labels — 11px, UPPERCASE, `0.14em` tracking (`.mono-label`).
- Tokens: `tokens/typography.css`. Specimens: `guidelines/foundations/type-*.html`.

### Spacing & layout
- **4px base grid** (`--space-*`). Reading measure `--content-max: 720px`.
- **Fixed rails** define the blog shell: `--header-h: 56px`, `--sidebar-left: 284px` (explorer), `--sidebar-right: 248px` (TOC). Header is sticky + blurred; both sidebars are sticky and independently scrollable.
- Tokens: `tokens/spacing.css`.

### Shape, depth & texture
- **Corner radii** are small/technical (2–10px; `--radius` 5px default); pills/avatars use full.
- **Borders** are thin and precise (1px). Emphasis = 2px or the ink border.
- **Shadows:** warm‑tinted and restrained for most surfaces (`--shadow-sm`/`--shadow`). The **brutalist hard offset** (`--shadow-hard: 3px 3px 0`) is the signature — reserved for featured CTAs and cards; pressing translates the element *into* the shadow.
- **Texture:** a subtle dotted engineering grid (`--grid-dot`, `.grid-texture`) and a ruled variant — used on the hero and `Figure` frames, never behind body text.

### Motion
- Short and snappy: `--dur-2: 140ms` typical, ease‑out (`--ease`). No bounce by default (a gentle `--ease-spring` exists but is rarely used). Honors `prefers-reduced-motion`.
- **Hover:** subtle background wash / slight lift. **Press:** 1px translate (or translate‑into‑shadow for hard elements). **Links:** a pale Signal “highlighter” wash fills behind the word.
- **Scroll‑spy:** the TOC active marker moves with a color/border transition as sections enter the viewport.

### Cards, links, focus
- **Cards:** `--surface` fill, 1px `--border`, `--radius-lg`, faint shadow; hover raises the border to Signal + a soft shadow + 2px lift.
- **Links:** foreground text with a 2px Signal underline (not blue); hover adds the highlighter wash. (Not colored link text — a deliberate departure from web defaults.)
- **Focus:** 2px Signal ring with a bg offset (`--focus-ring`), on every interactive element.

Full write‑ups render as cards in the **Design System** tab (groups: Type, Colors, Spacing, Effects, Brand).

---

## ICONOGRAPHY

- **Library:** [**react-icons**](https://react-icons.github.io/react-icons/) — specifically the **Tabler** set (`react-icons/tb`, e.g. `<TbSearch/>`, `<TbBrandGithub/>`). Clean, consistent **stroke** icons (24‑grid, 2px stroke, round caps/joins) that match the technical, line‑based aesthetic.
- **Delivery (this system):** the glyphs used across the kit are **inlined** into a single `Icon` component (`components/core/Icon.jsx`) as Tabler path data — **zero network/CDN dependency**, and every glyph inherits `currentColor`, so icons adapt to theme + context automatically. Render with `<Icon name="search" size={18} />`. Registry keys are stable, library‑agnostic names; in production swap the wrapper for `react-icons/tb` (or `@tabler/icons-react`) 1:1.
- **No emoji anywhere — including reactions.** UI chrome *and* giscus‑style comment **reactions** use stroke icons. The 8 GitHub reaction types each map to one icon: 👍 `thumb-up` · 👎 `thumb-down` · 😄 `mood-smile` · 🎉 `confetti` · 😕 `mood-confused` · ❤️ `heart` · 🚀 `rocket` · 👀 `eye` (see `GH_REACTIONS` in `CommentThread`; emoji shown here only to label the mapping).
- **Brand mark:** a custom minimal **Erlenmeyer‑flask** glyph (the “lab”) with Signal “liquid”. Files: `assets/logo-mark.svg` (outline = `currentColor`, theme‑adaptive when inlined), `assets/favicon.svg` (cream flask on an ink tile). The `Logo` component renders the mark + wordmark, with the “10x” in Signal.
- **No unicode‑as‑icon** in UI chrome (kept consistent with the stroke set).
- **Status uses dots,** not icons, where possible (build status, “now reading”).

> **Note:** Tabler (via react-icons) is the chosen library — comprehensive and on‑brand. Extend by adding an icon's path data to the `ICONS` registry, or swap to another `react-icons` set if you prefer.

---

## Index / manifest

**Root**
- `styles.css` — entry (`@import` manifest only).
- `base.css` — element defaults + `.prose`, `.mono-label`, `.grid-texture`.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.
- `assets/` — `logo-mark.svg`, `favicon.svg`.
- `SKILL.md` — Agent‑Skill manifest for use in Claude Code.
- `_ds_bundle.js`, `_ds_manifest.json` — **generated**, do not edit.

**Components** (`components/<group>/`, namespace `window.Romeosarkar10xLabDesignSystem_d68f04`)
- `core/` — `Icon`, `Logo`, `Button`, `IconButton`, `Badge`, `Tag`, `Kbd`, `Avatar`
- `forms/` — `Input`, `SearchBar`, `ThemeToggle`, `Checkbox`, `Slider`
- `content/` — `CodeBlock` (selectable, linkable line ranges), `Callout`, `ContentTable`, `Figure`, `Blockquote`, `Details`, `Footnote` + `FootnoteList`, `Term` (glossary), `Formula` (TeX subset), `TaskList`, `AnchorChip`
- `interactive/` — `CodeTabs`, `Playground` (runnable JS/TS), `DiffView`, `Chart`, `Diagram`, `TerminalReplay`, `Quiz`, `Poll`
- `navigation/` — `SidebarNav`, `TreeNav` (hierarchical, depth-capped), `TableOfContents`, `Breadcrumb`, `Pagination`, `CommitBadge`
- `feedback/` — `Tooltip`, `CommentThread` (anchored comments, embedded polls, quote-in-composer), `ContextMenu`, `Toast`

Each directory has a `*.card.html` (renders in the **Design System** tab) and each component a `.d.ts` + `.prompt.md`.

**Foundations** — `guidelines/foundations/*.html` (20 specimen cards).

**UI kit** — `ui_kits/lab-blog/` — the full interactive blog: `index.html` (shell + CSS) loading `data.jsx`, `chrome.jsx`, `anchors.jsx`, `post.jsx`, `app.jsx`. See its `README.md`.

**Anchoring model** — every linkable block in a post carries a stable `data-block` id. Links are URL hashes: `#b=<id>` (block), `#b=<id>&L=8-11` (code lines), `#b=<id>&r=2` (table row), `#b=<id>&q=<text>&qp=<prefix>&qs=<suffix>` (text quote; falls back to a whole-post search if the block moved). Opening a link scrolls the target to ~30% of the viewport and flashes a highlight that fades after ~3 s. Right-click opens `ContextMenu`; shift + right-click keeps the browser's menu.

---

## Known caveats
- **Fonts load from Google Fonts CDN.** For the production Astro/Cloudflare build, **self‑host** (woff2) and replace the `@import` in `tokens/fonts.css` with local `@font-face` rules.
- The chartreuse **Signal** accent and the type pairing are opinionated first proposals — easy to swap.
- `CommentThread` and `SearchBar`/command palette are **visual mocks**; wire to giscus / a real index (e.g. Pagefind) in production.
