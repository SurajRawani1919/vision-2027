import { useMemo, useSyncExternalStore } from 'react';

/**
 * Tiny hash router. No server configuration is needed, so the built
 * app works from any static host (or straight from the file system).
 *
 *   #/            → home
 *   #/goals       → goal selection
 *   #/details     → goal details
 *   #/editor      → vision board editor
 *   #/preview     → clean preview
 *   #how-it-works → home, scrolled to that section (no leading slash)
 */
export type RouteName = 'home' | 'goals' | 'details' | 'editor' | 'preview' | 'not-found';

export interface Route {
  name: RouteName;
  path: string;
  params: URLSearchParams;
  /** In-page section id on the home page, e.g. "inspiration". */
  section: string | null;
}

const PATHS: Record<string, RouteName> = {
  '/': 'home',
  '/goals': 'goals',
  '/details': 'details',
  '/editor': 'editor',
  '/preview': 'preview',
};

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '');
  if (!raw) return { name: 'home', path: '/', params: new URLSearchParams(), section: null };

  if (!raw.startsWith('/')) {
    return { name: 'home', path: '/', params: new URLSearchParams(), section: decodeURIComponent(raw) };
  }

  const [pathPart, query = ''] = raw.split('?');
  const path = pathPart.replace(/\/+$/, '') || '/';
  return { name: PATHS[path] ?? 'not-found', path, params: new URLSearchParams(query), section: null };
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const getHash = () => window.location.hash;

export function useHashRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getHash, () => '');
  return useMemo(() => parseHash(hash), [hash]);
}

export function navigate(to: string) {
  const target = to.startsWith('#') ? to : `#${to}`;
  if (window.location.hash !== target) window.location.hash = target;
}
