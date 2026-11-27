import { z } from 'zod';

import { commentAnchorSchema } from './anchor.ts';
import { pollSchema } from './interactive.ts';

export const GITHUB_REACTION_TYPES = [
  '+1',
  '-1',
  'laugh',
  'hooray',
  'confused',
  'heart',
  'rocket',
  'eyes',
] as const;
export const reactionTypeSchema = z.enum(GITHUB_REACTION_TYPES);
export type GitHubReactionType = z.infer<typeof reactionTypeSchema>;

export const reactionSchema = z
  .object({ type: reactionTypeSchema, count: z.int().nonnegative(), mine: z.boolean().optional() })
  .readonly();
export type Reaction = z.infer<typeof reactionSchema>;

const commentFields = {
  id: z.string().min(1),
  author: z.string().min(1),
  avatar: z.url().optional(),
  time: z.string(),
  /** Plain text — rendered as text, never as HTML. */
  body: z.string(),
  isAuthor: z.boolean().optional(),
  op: z.boolean().optional(),
  reactions: z.array(reactionSchema).readonly().optional(),
  anchor: commentAnchorSchema.optional(),
  poll: pollSchema.optional(),
  isNew: z.boolean().optional(),
};

/** A reply — replies don't nest further. */
export const replySchema = z.object(commentFields).readonly();

/** Serializable top-level comment (e.g. fetched from a discussions API). */
export const commentSchema = z
  .object({ ...commentFields, replies: z.array(replySchema).readonly().optional() })
  .readonly();
export type CommentData = z.infer<typeof commentSchema>;
