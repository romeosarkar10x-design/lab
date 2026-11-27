// Utilities
export { cx, type ClassValue } from './lib/cx.ts';
export { trustedHtml, escapeHtml, type TrustedHtml } from './lib/html.ts';
export { copyText, type ClipboardError } from './lib/clipboard.ts';
export { parseWith } from './lib/parse.ts';

// Core
export * from './components/core/Avatar.tsx';
export * from './components/core/Badge.tsx';
export * from './components/core/Button.tsx';
export * from './components/core/Icon.tsx';
export * from './components/core/IconButton.tsx';
export * from './components/core/Kbd.tsx';
export * from './components/core/Logo.tsx';
export * from './components/core/Tag.tsx';

// Forms
export * from './components/forms/Checkbox.tsx';
export * from './components/forms/Input.tsx';
export * from './components/forms/SearchBar.tsx';
export * from './components/forms/Slider.tsx';
export * from './components/forms/ThemeToggle.tsx';

// Content
export * from './components/content/AnchorChip.tsx';
export * from './components/content/Blockquote.tsx';
export * from './components/content/Callout.tsx';
export * from './components/content/CodeBlock.tsx';
export * from './components/content/ContentTable.tsx';
export * from './components/content/Details.tsx';
export * from './components/content/Figure.tsx';
export * from './components/content/Footnote.tsx';
export * from './components/content/Formula.tsx';
export * from './components/content/TaskList.tsx';
export * from './components/content/Term.tsx';
export {
  parseTex,
  describeTexError,
  type TexNode,
  type TexError,
} from './components/content/tex.ts';

// Interactive
export * from './components/interactive/Chart.tsx';
export * from './components/interactive/CodeTabs.tsx';
export * from './components/interactive/Diagram.tsx';
export * from './components/interactive/DiffView.tsx';
export * from './components/interactive/Playground.tsx';
export * from './components/interactive/Poll.tsx';
export * from './components/interactive/Quiz.tsx';
export * from './components/interactive/TerminalReplay.tsx';

// Navigation
export * from './components/navigation/Breadcrumb.tsx';
export * from './components/navigation/CommitBadge.tsx';
export * from './components/navigation/Pagination.tsx';
export * from './components/navigation/SidebarNav.tsx';
export * from './components/navigation/TableOfContents.tsx';
export * from './components/navigation/TreeNav.tsx';

// Feedback
export * from './components/feedback/CommentThread.tsx';
export * from './components/feedback/ContextMenu.tsx';
export * from './components/feedback/Toast.tsx';
export * from './components/feedback/Tooltip.tsx';
export * from './tokens.ts';

// Schemas (also available from `@romeosarkar10x-lab/ui/schemas`)
export * from './schemas/index.ts';
