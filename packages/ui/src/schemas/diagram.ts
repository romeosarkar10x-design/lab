import { z } from 'zod';

export const diagramNodeSchema = z
  .object({
    id: z.string().min(1),
    label: z.string(),
    sub: z.string().optional(),
    /** Grid column (0-based). */
    x: z.int().nonnegative(),
    /** Grid row (0-based). */
    y: z.int().nonnegative(),
    tone: z.enum(['default', 'accent', 'muted']).optional(),
    shape: z.enum(['box', 'pill']).optional(),
  })
  .readonly();
export type DiagramNode = z.infer<typeof diagramNodeSchema>;

export const diagramEdgeSchema = z
  .object({
    from: z.string().min(1),
    to: z.string().min(1),
    label: z.string().optional(),
    dashed: z.boolean().optional(),
    dir: z.enum(['forward', 'none']).optional(),
  })
  .readonly();
export type DiagramEdge = z.infer<typeof diagramEdgeSchema>;

/** Whole graph: node ids are unique and every edge endpoint exists. */
export const diagramSchema = z
  .object({
    nodes: z.array(diagramNodeSchema).readonly(),
    edges: z.array(diagramEdgeSchema).readonly().default([]),
  })
  .superRefine(({ nodes, edges }, ctx) => {
    const ids = new Set<string>();
    nodes.forEach((n, i) => {
      if (ids.has(n.id))
        ctx.addIssue({
          code: 'custom',
          path: ['nodes', i, 'id'],
          message: `duplicate node id "${n.id}"`,
        });
      ids.add(n.id);
    });
    edges.forEach((e, i) => {
      for (const end of ['from', 'to'] as const) {
        if (!ids.has(e[end])) {
          ctx.addIssue({
            code: 'custom',
            path: ['edges', i, end],
            message: `unknown node "${e[end]}"`,
          });
        }
      }
    });
  });
export type DiagramGraph = z.infer<typeof diagramSchema>;
