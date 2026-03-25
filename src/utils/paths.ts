/**
 * Safely join a base URL with a path, ensuring exactly one slash between them.
 * Works regardless of whether BASE_URL has a trailing slash (dev vs build).
 */
export function assetPath(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : base + '/';
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return normalizedBase + normalizedPath;
}
