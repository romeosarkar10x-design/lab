# UI Kit — Lab Blog

The flagship product: **romeosarkar10x-lab**, a personal engineering-blog/notebook built (in production) with **Astro** and hosted on **Cloudflare Pages**. This kit is a high-fidelity, interactive recreation that composes the design-system primitives — it is the reference for what a real page should look and feel like.

## Run / preview
Open `index.html`. It loads the compiled DS bundle (`_ds_bundle.js`) for the component primitives, then mounts an interactive app.

## Structure
The whole kit lives in **`index.html`** as one self-contained file: product-layout CSS in `<style>`, then a single `<script type="text/babel">` holding the mock data (`POSTS`, `BUILDS`), the shell (`LabHeader`, `LabLeftSidebar`, `LabCommandPalette`, `ReadingProgress`), the views (`HomeView`, `PostView`, with `PostCard`/`BuildCard`/`BarChart`), and the `App` orchestrator. Primitives come from `window.Romeosarkar10xLabDesignSystem_d68f04`.

> **Why one file (not split .jsx):** the design-system compiler bundles every `*.jsx` in the project into `_ds_bundle.js`. Standalone kit files (with a top-level `ReactDOM.render`) would run at bundle-load and contaminate every consumer page, so the kit is authored inline instead — the same proven pattern the component `*.card.html` files use. Mounts into `#app-root` to stay clear of card `#root`s.

## What it demonstrates
- **Fixed header** — logo, command-palette search, `CommitBadge` (version + commit SHA + build status), `ThemeToggle` (light/ink), fullscreen, GitHub link. Blurred, sticky.
- **Reading progress bar** — a thin Signal bar under the header that tracks scroll on a post.
- **Left explorer sidebar** — a hierarchical **`TreeNav`**: a **Topics** tree (learnings + experiments grouped together) and a separate **Builds** tree (projects). Expand/collapse topics → subtopics with a **3-level display cap** (deeper nodes collapse into their depth-3 parent, shown as a heading + count). Depth-3 leaves that match a post open it; the active post auto-highlights and its ancestors auto-expand. Plus a tag cloud and feed/github footer; sticky and independently scrollable.
- **Reading view** — `.prose` article using every content primitive: `CodeBlock` (copy + line highlights), `Callout`, `ContentTable`, `Figure` (with a CSS bar chart), `Blockquote`, inline code, highlighter links. Headings reveal a `#` **anchor link** on hover.
- **Right table of contents** — `TableOfContents` with live scroll-spy highlighting the section in view.
- **⌘K command palette** — title/tag search over posts with **real keyboard nav** (↑/↓ to move, ↵ to open, Esc to close).
- **Comments** — `CommentThread`, a giscus-style mock with **icon reactions** (the 8 GitHub reaction types) + reaction picker and a markdown composer, to wire to GitHub Discussions in production.
- **Prev/next** post navigation and a breadcrumb.

## Interactions
- Click a note (sidebar, home card, or palette) → opens the post view.
- Click the logo → home.
- Press **⌘K / Ctrl-K** → command palette; arrow keys + enter to open. Toggle theme in the header. Scroll a post → the TOC + progress bar track.

## Fidelity notes (intentional shortcuts)
- All notes open the same fully-written “rope” article (the post body is representative); only the header metadata changes per post.
- Fullscreen uses the Fullscreen API where allowed and falls back to a state flip inside sandboxed frames.
- Search, reactions, and the composer are client-side mocks.
