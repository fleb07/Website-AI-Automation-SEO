// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

/**
 * SITE_URL is the canonical origin (e.g. https://www.dominio-scelto.it).
 * It is not decided yet: without it canonicals point to localhost and
 * robots.txt blocks indexing (see docs/DEPLOYMENT.md, docs/MISSING-INFO.md).
 */
const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';

// Pages that must never be indexed or listed in the sitemap.
const PRIVATE_ROUTES = ['/grazie', '/contatti/non-inviato', '/404'];

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  // Pages are static by default; only routes with `prerender = false` run on the server.
  output: 'static',
  adapter: node({ mode: 'middleware' }),
  integrations: [
    sitemap({
      filter: (page) => !PRIVATE_ROUTES.some((p) => new URL(page).pathname.replace(/\/$/, '') === p),
      changefreq: 'monthly',
    }),
  ],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  security: {
    checkOrigin: true,
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
    },
  },
  server: { host: true },
  devToolbar: { enabled: false },
  // No code blocks on the site; Shiki's inline styles would conflict with the CSP
  markdown: { syntaxHighlight: false },
});
