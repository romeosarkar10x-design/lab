import { z } from 'zod';

import { ICON_NAMES } from '../components/core/icons.ts';

export const iconNameSchema = z.enum(ICON_NAMES);

export const crumbItemSchema = z
  .object({
    label: z.string().min(1),
    href: z.string().optional(),
    icon: iconNameSchema.optional(),
  })
  .readonly();
export type CrumbItem = z.infer<typeof crumbItemSchema>;

export const pagerPostSchema = z
  .object({ title: z.string().min(1), href: z.string().optional() })
  .readonly();
export type PagerPost = z.infer<typeof pagerPostSchema>;

export const sidebarItemSchema = z
  .object({
    label: z.string().min(1),
    href: z.string().optional(),
    icon: iconNameSchema.optional(),
    meta: z.string().optional(),
    active: z.boolean().optional(),
  })
  .readonly();
export const sidebarSectionSchema = z
  .object({
    label: z.string().optional(),
    count: z.int().nonnegative().optional(),
    items: z.array(sidebarItemSchema).readonly(),
  })
  .readonly();
export type SidebarSectionData = z.infer<typeof sidebarSectionSchema>;

export const tocItemSchema = z
  .object({
    /** id of the target heading element. */
    id: z.string().min(1),
    label: z.string().min(1),
    depth: z.union([z.literal(2), z.literal(3)]).optional(),
  })
  .readonly();
export type TocItem = z.infer<typeof tocItemSchema>;

/** Recursive tree node (Zod 4 getter recursion). */
export const treeNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  icon: iconNameSchema.optional(),
  href: z.string().optional(),
  meta: z.string().optional(),
  defaultOpen: z.boolean().optional(),
  get children() {
    return z.array(treeNodeSchema).optional();
  },
});
export type TreeNodeData = z.infer<typeof treeNodeSchema>;
