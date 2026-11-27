import { err, ok, type Result } from 'neverthrow';
import type { z } from 'zod';

/** Validate unknown data (JSON, frontmatter, CMS payloads) against a schema without throwing. */
export function parseWith<S extends z.ZodType>(
  schema: S,
  input: unknown,
): Result<z.output<S>, z.ZodError<z.output<S>>> {
  const r = schema.safeParse(input);
  return r.success ? ok(r.data) : err(r.error);
}
