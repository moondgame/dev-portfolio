/**
 * Resolves local public/ asset paths against Vite's configured BASE_URL
 * so assets work both on localhost (/) and GitHub Pages (/dev-portfolio/).
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return path
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedPath = path.replace(/^\/+/, '')
  return `${normalizedBase}${normalizedPath}`
}
