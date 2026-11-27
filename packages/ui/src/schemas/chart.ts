import { z } from 'zod';

export const chartPointSchema = z
  .object({ x: z.union([z.string(), z.number()]), y: z.number() })
  .readonly();
export type ChartPoint = z.infer<typeof chartPointSchema>;

/** One line; every series in a chart must share the same x values (checked by `chartSeriesListSchema`). */
export const chartSeriesSchema = z
  .object({
    name: z.string().min(1),
    /** CSS color; defaults to the Signal/azure/amber/red palette. */
    color: z.string().optional(),
    data: z.array(chartPointSchema).readonly(),
  })
  .readonly();
export type ChartSeries = z.infer<typeof chartSeriesSchema>;

export const chartSeriesListSchema = z
  .array(chartSeriesSchema)
  .readonly()
  .superRefine((list, ctx) => {
    const names = new Set<string>();
    const first = list[0]?.data.map((d) => d.x);
    list.forEach((s, i) => {
      if (names.has(s.name))
        ctx.addIssue({
          code: 'custom',
          path: [i, 'name'],
          message: `duplicate series "${s.name}"`,
        });
      names.add(s.name);
      const xs = s.data.map((d) => d.x);
      if (
        first !== undefined &&
        (xs.length !== first.length || xs.some((x, k) => x !== first[k]))
      ) {
        ctx.addIssue({ code: 'custom', path: [i, 'data'], message: 'series must share x values' });
      }
    });
  });

export const chartBarSchema = z
  .object({
    label: z.string().min(1),
    v: z.number().nonnegative(),
    /** Paint the bar in the accent. */
    hl: z.boolean().optional(),
  })
  .readonly();
export type ChartBar = z.infer<typeof chartBarSchema>;
