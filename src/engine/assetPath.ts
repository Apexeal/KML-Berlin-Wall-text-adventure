/**
 * Resolves a public static asset path relative to the current deployment base URL
 * (supporting both domain root and GitHub Pages repository subpaths such as /flucht/).
 */
export function resolvePublicAssetPath(rawPath: string): string {
  const trimmed = rawPath.trim();
  if (!trimmed) return trimmed;
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  const normalizedRelative = trimmed.replace(/^\/+/, '');
  const metaBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL
      ? (import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL
      : './';

  const baseWithSlash = metaBase.endsWith('/') ? metaBase : `${metaBase}/`;
  return `${baseWithSlash}${normalizedRelative}`;
}
