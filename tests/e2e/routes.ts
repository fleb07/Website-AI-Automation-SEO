/** The published routes. Keep in sync with src/pages (drafts are never built). */
export const ROUTES = [
  '/',
  '/servizi',
  '/servizi/siti-web',
  '/servizi/seo',
  '/servizi/automazioni-ai',
  '/chi-siamo',
  '/progetti',
  '/contatti',
  '/privacy-policy',
  '/cookie-policy',
] as const;

/** Routes that exist but must stay out of search engines. */
export const NOINDEX = ['/grazie', '/contatti/non-inviato'] as const;

export const WIDTHS = [375, 390, 768, 1024, 1440, 1920] as const;
