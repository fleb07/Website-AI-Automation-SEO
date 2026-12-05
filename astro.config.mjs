// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

/**
 * SITE_URL is the canonical origin (e.g. https://www.dominio-scelto.it).
 * It is not decided yet: without it canonicals point to localhost and
 * robots.txt blocks indexing (see docs/DEPLOYMENT.md, docs/MISSING-INFO.md).
 */
const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';

// Hosts whose Host header Astro may trust on server routes (origin check, Astro.url).
// Without this, same-origin form posts from browsers that send no Sec-Fetch-Site
// would be rejected. Add staging hosts here if you use them.
const ALLOWED_DOMAINS = [
  { hostname: new URL(SITE_URL).hostname },
  { hostname: 'localhost' },
  { hostname: '127.0.0.1' },
];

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
    allowedDomains: ALLOWED_DOMAINS,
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
  // Runtime secrets for the lead endpoint: read on the server at request time,
  // never inlined in the build or sent to the browser (docs/INTEGRATIONS.md).
  env: {
    schema: {
      LEAD_DRIVER: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_EMAIL_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_EMAIL_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_SIGNING_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_RATE_LIMIT: envField.number({ context: 'server', access: 'secret', optional: true, default: 5 }),
      TRUST_PROXY: envField.boolean({ context: 'server', access: 'secret', optional: true, default: false }),
    },
    validateSecrets: false,
  },
  server: { host: true },
  devToolbar: { enabled: false },
  // No code blocks on the site; Shiki's inline styles would conflict with the CSP
  markdown: { syntaxHighlight: false },
});
