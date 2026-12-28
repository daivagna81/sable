/**
 * Resolves a public asset path safely against Vite's configured base URL
 * (works both at `/` in local dev and `/sable/` on GitHub Pages).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
