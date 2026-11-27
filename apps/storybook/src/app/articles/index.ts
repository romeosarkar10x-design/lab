import type { ArticleRegistry } from './kit.tsx';
import { planner } from './planner.tsx';
import { rope } from './rope.tsx';
import { lsp, raster, wasm, webgpu } from './short.tsx';

/** Exhaustive: a post without an article body is a type error. */
export const ARTICLES: ArticleRegistry = { rope, webgpu, planner, raster, lsp, wasm };
