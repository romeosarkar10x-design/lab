/**
 * Typed in-memory router. Routes are a discriminated union; `toHref` and `parseHref` are inverses
 * for every valid route, and slugs are validated with zod so an unknown slug becomes `not-found`
 * instead of a crash. The router never touches `location` — each story starts from its own route.
 */
import { z } from 'zod';

import {
  BUILD_SLUGS,
  EXPERIMENT_SLUGS,
  POST_SLUGS,
  type BuildSlug,
  type ExperimentSlug,
  type PostSlug,
} from './data/content.ts';

export type Route =
  | { readonly page: 'home' }
  | { readonly page: 'notes'; readonly tag?: string | undefined }
  | { readonly page: 'post'; readonly slug: PostSlug }
  | { readonly page: 'lab' }
  | { readonly page: 'experiment'; readonly slug: ExperimentSlug }
  | { readonly page: 'builds' }
  | { readonly page: 'build'; readonly slug: BuildSlug }
  | { readonly page: 'about' }
  | { readonly page: 'not-found'; readonly path: string };

export type Href = `#/${string}`;

export function toHref(r: Route): Href {
  switch (r.page) {
    case 'home':
      return '#/';
    case 'notes':
      return r.tag === undefined ? '#/notes' : `#/tags/${encodeURIComponent(r.tag)}`;
    case 'post':
      return `#/notes/${r.slug}`;
    case 'lab':
      return '#/lab';
    case 'experiment':
      return `#/lab/${r.slug}`;
    case 'builds':
      return '#/builds';
    case 'build':
      return `#/builds/${r.slug}`;
    case 'about':
      return '#/about';
    case 'not-found':
      return `#/${r.path}`;
  }
}

const postSlug = z.enum(POST_SLUGS);
const experimentSlug = z.enum(EXPERIMENT_SLUGS);
const buildSlug = z.enum(BUILD_SLUGS);

export function parseHref(href: string): Route {
  const path = href.replace(/^#?\/?/, '').replace(/\/$/, '');
  const notFound: Route = { page: 'not-found', path };
  const [section = '', id, ...rest] = path.split('/');
  if (rest.length > 0) return notFound;

  switch (section) {
    case '':
      return { page: 'home' };
    case 'notes': {
      if (id === undefined) return { page: 'notes' };
      const slug = postSlug.safeParse(id);
      return slug.success ? { page: 'post', slug: slug.data } : notFound;
    }
    case 'tags':
      return id === undefined ? { page: 'notes' } : { page: 'notes', tag: decodeURIComponent(id) };
    case 'lab': {
      if (id === undefined) return { page: 'lab' };
      const slug = experimentSlug.safeParse(id);
      return slug.success ? { page: 'experiment', slug: slug.data } : notFound;
    }
    case 'builds': {
      if (id === undefined) return { page: 'builds' };
      const slug = buildSlug.safeParse(id);
      return slug.success ? { page: 'build', slug: slug.data } : notFound;
    }
    case 'about':
      return id === undefined ? { page: 'about' } : notFound;
    default:
      return notFound;
  }
}

/** Stable identity for a route, used as a React key so each page mounts fresh. */
export const routeKey = (r: Route): string => toHref(r);
