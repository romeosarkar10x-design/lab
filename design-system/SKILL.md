---
name: romeosarkar10x-lab-design
description: Use this skill to generate well-branded interfaces and assets for romeosarkar10x-lab — a personal engineering blog / lab notebook (Astro + Cloudflare Pages) — for production or throwaway prototypes/mocks. Contains the design guidelines, colors, type, fonts, assets, and UI-kit components for prototyping the blog and its content (code blocks, callouts, tables, figures, TOC, comments, command palette).
user-invocable: true
---

Read `readme.md` in this skill first — it is the full design guide (content voice, visual foundations, iconography, and a manifest). Then explore the other files as needed.

## What's here
- `styles.css` → links the whole token + base layer (`tokens/`, `base.css`). Tokens cover the two themes (`data-theme="dark"`), the one **Signal** accent, type, spacing, the blog layout rails, effects, and a custom syntax-highlighting scheme.
- `components/<group>/` → React primitives (`Button`, `CodeBlock`, `Callout`, `ContentTable`, `Figure`, `SidebarNav`, `TableOfContents`, `CommitBadge`, `CommentThread`, `ThemeToggle`, …). Each has a `.d.ts` (props) and a `.prompt.md` (one-line + usage). Icons are an inlined Lucide set in `components/core/Icon.jsx`.
- `ui_kits/lab-blog/` → the full interactive blog (home + post, fixed header, explorer, scroll-spy TOC, ⌘K search, giscus-style comments). The reference for real pages.
- `assets/` → flask logo mark + favicon.
- `guidelines/foundations/*.html` → foundation specimen cards.

## How to work
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets you need out of this skill and produce **static HTML** the user can open. Link `styles.css`, set the theme via `data-theme`, and reuse the patterns from `ui_kits/lab-blog/` and the component `.prompt.md` files. Use real Lucide icons via the `Icon` component (or copy the path data).
- **Production code** (the Astro site): copy assets and read the rules here to design on-brand. Port the token CSS directly; self-host the fonts (see the caveat in `readme.md`) instead of the Google Fonts `@import`; reimplement components against the same tokens/classes. Use Shiki for code blocks (feed the highlighted HTML to `CodeBlock` via its `html` prop), Pagefind for search, and giscus for comments.

## Brand guardrails (quick)
- Voice: first-person, **lowercase** prose & titles, plain + specific, show the dead ends; no hype, no emoji anywhere (even comment reactions use icons).
- Color: warm paper / ink neutrals + one chartreuse **Signal** accent used surgically; accent *text* uses the deep shade on light. Links are foreground text with a Signal highlighter underline (not blue).
- Type: Space Grotesk (display) · IBM Plex Sans (reading) · JetBrains Mono (code + all UI chrome / labels, UPPERCASE tracked).
- Shape: small radii, thin borders, restrained shadows + one brutalist hard-offset for featured elements; subtle dotted grid texture (never behind body text).
- Icons: **react-icons** (Tabler set), `currentColor` stroke — including comment reactions (the 8 GitHub reaction types each map to an icon).

If invoked without specifics, ask what the user wants to build (a post, a landing section, a component, the whole site, a slide, a mock), ask a few clarifying questions, then act as an expert designer for this brand — output HTML artifacts or production code as appropriate.
