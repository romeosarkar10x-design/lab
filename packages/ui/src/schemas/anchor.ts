import { z } from 'zod';

export const anchorKindSchema = z.enum(['lines', 'text', 'block', 'heading', 'row', 'figure']);
export type AnchorKind = z.infer<typeof anchorKindSchema>;

/** A pointer to a spot in a post (code lines, a highlight, a block…). */
export const commentAnchorSchema = z
  .object({
    kind: anchorKindSchema,
    label: z.string().min(1),
    quote: z.string().optional(),
    /** URL hash that resolves to the spot, e.g. "#a=b-split:L8-11". */
    hash: z.string().startsWith('#').optional(),
  })
  .readonly();
export type CommentAnchor = z.infer<typeof commentAnchorSchema>;

/** 1-based, inclusive line range `[start, end]` with `start <= end`. */
export const lineRangeSchema = z
  .tuple([z.int().positive(), z.int().positive()])
  .refine(([a, b]) => a <= b, { error: 'start must be <= end' })
  .readonly();
export type LineRange = z.infer<typeof lineRangeSchema>;
