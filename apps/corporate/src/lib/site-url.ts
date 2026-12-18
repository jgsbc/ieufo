const configuredPath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

if (configuredPath && !/^\/[a-z\d-]+(?:\/[a-z\d-]+)*$/i.test(configuredPath)) {
  throw new Error('NEXT_PUBLIC_BASE_PATH doit être vide ou un préfixe du type /rodeoh-recette.');
}

export const basePath = configuredPath;
const defaultOrigin = 'http://127.0.0.1:4173';
const configuredOrigin = process.env.RODEOH_SITE_ORIGIN;
export const siteOrigin = new URL(configuredOrigin ?? defaultOrigin);

if (
  !['http:', 'https:'].includes(siteOrigin.protocol) ||
  siteOrigin.username || siteOrigin.password || siteOrigin.pathname !== '/' ||
  siteOrigin.search || siteOrigin.hash
) throw new Error('RODEOH_SITE_ORIGIN doit être une origine web seule.');

export function href(path: string) {
  return `${basePath}${path}`;
}

export function absolute(path: string) {
  return new URL(href(path), siteOrigin).href;
}
