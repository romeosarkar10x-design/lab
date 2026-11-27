import { z } from 'zod';

/** Serializable poll (e.g. from a comment's frontmatter). */
export const pollSchema = z
  .object({
    question: z.string().min(1),
    options: z
      .array(
        z.object({ label: z.string().min(1), votes: z.int().nonnegative().optional() }).readonly(),
      )
      .min(2)
      .readonly(),
    multi: z.boolean().optional(),
    closes: z.string().optional(),
  })
  .readonly();
export type PollData = z.infer<typeof pollSchema>;

/** Serializable quiz: exactly one option is `correct`. */
export const quizSchema = z
  .object({
    question: z.string().min(1),
    options: z
      .array(
        z
          .object({
            label: z.string().min(1),
            correct: z.literal(true).optional(),
            why: z.string().optional(),
          })
          .readonly(),
      )
      .min(2)
      .max(9, 'keys 1–9 answer, so at most 9 options')
      .readonly()
      .refine((opts) => opts.filter((o) => o.correct === true).length === 1, {
        error: 'exactly one option must be correct',
      }),
    explanation: z.string().optional(),
  })
  .readonly();
export type QuizData = z.infer<typeof quizSchema>;

export const terminalStepSchema = z.union([
  z.strictObject({ cmd: z.string() }).readonly(),
  z
    .strictObject({
      out: z.string(),
      tone: z.enum(['ok', 'err', 'dim']).optional(),
      /** Pause before the next step, ms. */
      delay: z.number().nonnegative().optional(),
    })
    .readonly(),
]);
export type TerminalStep = z.infer<typeof terminalStepSchema>;
export const terminalScriptSchema = z.array(terminalStepSchema).readonly();
