/**
 * Zod schemas for every data-shaped prop. Use them at trust boundaries
 * (JSON, MDX frontmatter, Astro content collections, CMS payloads):
 *
 *   parseWith(diagramSchema, json).match(render, reportError)
 */
export * from './anchor.ts';
export * from './chart.ts';
export * from './comments.ts';
export * from './diagram.ts';
export * from './interactive.ts';
export * from './navigation.ts';
export { parseWith } from '../lib/parse.ts';
