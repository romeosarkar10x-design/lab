import type { IconName } from '@romeosarkar10x-lab/ui';
import { createContext, use, type ComponentProps, type ReactNode } from 'react';

import { toHref, type Route } from './router.ts';

export interface ToastInput {
  readonly message: ReactNode;
  readonly detail?: string;
  readonly icon?: IconName;
  readonly action?: { readonly label: string; readonly run: () => void };
}

export interface AppApi {
  readonly route: Route;
  readonly navigate: (to: Route) => void;
  readonly toast: (t: ToastInput) => void;
  readonly openPalette: (query?: string) => void;
}

export const AppContext = createContext<AppApi | null>(null);

export function useApp(): AppApi {
  const api = use(AppContext);
  if (api === null) throw new Error('useApp() must be used inside <LabApp>');
  return api;
}

export type LinkProps = Omit<ComponentProps<'a'>, 'href'> & { readonly to: Route };

/**
 * An in-app link. It renders a real `<a href="#/…">`; `<LabApp>` intercepts clicks on any such
 * href, so links rendered by design-system components (Tag, Breadcrumb, Pagination…) route too.
 */
export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={toHref(to)} {...rest}>
      {children}
    </a>
  );
}
