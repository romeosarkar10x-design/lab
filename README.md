# romeosarkar10x-lab

pnpm workspace for the romeosarkar10x-lab design system.

| path             | what                                                                                    |
| ---------------- | --------------------------------------------------------------------------------------- |
| `design-system/` | Untouched export from claude.ai/design (reference only — not built, not linted).        |
| `packages/ui`    | `@romeosarkar10x-lab/ui` — the components ported to strict TSX, tokens, zod schemas.    |
| `apps/storybook` | `@romeosarkar10x-lab/storybook` — Storybook 10 showcase; every story is a browser test. |

## Commands

```sh
pnpm install
pnpm exec playwright install chromium   # once, for story tests (run inside apps/storybook)

pnpm storybook         # dev server on :6006
pnpm build-storybook   # static build → apps/storybook/storybook-static
pnpm test              # unit tests (jsdom) + all stories in Chromium (play + axe)
pnpm check             # typecheck + lint + format check + tests
```

## App demo

`apps/storybook/src/app/` is the full lab blog built only from `@romeosarkar10x-lab/ui`, shown under
**App / Lab blog** in Storybook (one story per route, each a browser test):

- **Pages:** home, field notes (search + tag filter), six posts, the lab (five interactive experiments), builds with readmes,
  about (zod-validated subscribe form), 404.
- **Shell:** sticky header, `SidebarNav` + two `TreeNav`s, ⌘K / `/` command palette (`<dialog>` + ARIA combobox),
  right-click block menu (copy link / quote in comment), giscus-style comments, toasts, mobile drawer.
- **Typed routing:** `router.ts` is a discriminated union with `toHref` / `parseHref`. Slugs are validated with zod, and
  content registries are `Record<Slug, …>`, so a missing post, experiment or build is a type error.

## Deploy

`.github/workflows/storybook-pages.yml` runs the full check (typecheck, lint, format, unit + story tests) on
every push and PR, then builds Storybook and deploys it to GitHub Pages from `main`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

## Type-safety choices

- `tsconfig.base.json`: `strict`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`,
  `noPropertyAccessFromIndexSignature`, `noImplicitOverride`, `verbatimModuleSyntax`, `erasableSyntaxOnly`.
- Library code (`packages/ui/tsconfig.lib.json`) has no Node types, so browser code can't reach for Node APIs.
- ESLint: `typescript-eslint` strict + stylistic type-checked, `strict-boolean-expressions`,
  `switch-exhaustiveness-check`, `react-x` strict, `react-hooks`, `jsx-a11y` strict, `--max-warnings 0`.
- Props are discriminated unions where modes exclude each other (`Button as`, `Chart type`, `CodeBlock selectable`,
  `Figure src/alt`, `SearchBar` trigger/live, `Poll multi`, `Playground code/languages`, `Toast action/onAction`…).
- `TrustedHtml` brand: raw HTML is only accepted through `trustedHtml()`.
- `neverthrow` for fallible work (TeX parsing, clipboard, storage, snippet execution, schema parsing).
- `zod` schemas for every data-shaped prop; `schemas/compat.typecheck.ts` fails `tsc` if a schema drifts from its prop type.
- `tokens.ts` lists every CSS custom property as a literal type (`cssVar('accent')`); a test fails if it drifts from the CSS.

## Known gaps

- **Color contrast:** in the light theme, `--text-subtle` (stone-500, about 3.5:1), `--text-faint` (stone-400, about 2.4:1)
  and `--accent-fg` (signal-700, about 3.6:1) are below WCAG AA (4.5:1) for small text. The axe `color-contrast` rule is
  turned off in `apps/storybook/.storybook/preview.tsx` until the tokens are tuned. All other axe rules still fail the tests.
- **Storybook arg typing:** `StoryObj<typeof meta>` collapses some union-typed props to `never`. For those components
  the meta is typed against one branch (e.g. `Meta<CodeBlockStaticProps>`), and the other branch is shown with `render`.
- **CSS:** kept byte-identical to `design-system/`, plus small focus/reset rules appended to `CodeBlock.css`,
  `DiffView.css` and `TreeNav.css`, and one escape fix in `Blockquote.css` (upstream's `"\\201C"` lives in a JS string). Fonts are self-hosted through Fontsource instead of the Google Fonts CDN.
