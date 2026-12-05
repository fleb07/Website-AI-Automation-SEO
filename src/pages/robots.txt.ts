/**
 * robots.txt, built with the site. Without a real SITE_URL the whole site is
 * closed to crawlers, so a preview can never be indexed by mistake.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const live = site && site.hostname !== 'localhost';
  const body = live
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /grazie',
        'Disallow: /contatti/non-inviato',
        '',
        `Sitemap: ${new URL('/sitemap-index.xml', site).toString()}`,
        '',
      ].join('\n')
    : [
        '# Preview build: SITE_URL is not set, indexing is disabled.',
        'User-agent: *',
        'Disallow: /',
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
