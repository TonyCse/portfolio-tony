/**
 * URL publique du site, pour les liens absolus (canonical, Open Graph, robots, sitemap).
 * Ordre de priorité : SITE_URL, puis l'URL de production Vercel, puis localhost en dev.
 */
export const SITE_URL =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
