#!/usr/bin/env node
/**
 * Pre-launch check: lists what still blocks the public launch.
 *
 *   SITE_URL=https://www.dominio.it npm run build:fast && npm run check:launch
 *
 * Reads the environment (and .env when present), src/config/site.ts and the
 * built pages in dist/client. Prints BLOCCANTE (blocking) and AVVISO (warning)
 * lines in Italian; exit code 1 while anything blocks. It reads values only to
 * say whether they are set: no secret is ever printed.
 * The full list with owners lives in docs/MISSING-INFO.md and docs/LAUNCH-CHECKLIST.md.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative } from 'node:path';

try {
  process.loadEnvFile('.env');
} catch {
  /* no .env: use the process environment only */
}

const { site, features, pricing, analytics } = await import('../src/config/site.ts');

const blocking = [];
const warnings = [];
const ok = [];
const env = (k) => (process.env[k] ?? '').trim();

/* 1. Domain and canonical origin */
const siteUrl = env('SITE_URL');
if (!siteUrl) blocking.push('SITE_URL non impostato: canonical, sitemap e robots puntano a localhost.');
else if (!/^https:\/\//.test(siteUrl)) blocking.push(`SITE_URL deve usare https (ora: ${siteUrl}).`);
else if (/localhost|127\.0\.0\.1/.test(siteUrl))
  blocking.push(`SITE_URL punta a un indirizzo locale (${siteUrl}).`);
else ok.push(`SITE_URL: ${siteUrl}`);

/* 2. Lead delivery */
const driver = env('LEAD_DRIVER').toLowerCase();
if (driver === 'webhook') {
  if (!/^https:\/\//.test(env('LEAD_WEBHOOK_URL'))) blocking.push('LEAD_WEBHOOK_URL mancante o non https.');
  if (env('LEAD_WEBHOOK_SECRET').length < 32)
    blocking.push('LEAD_WEBHOOK_SECRET mancante o più corto di 32 caratteri.');
} else if (driver === 'resend') {
  for (const k of ['RESEND_API_KEY', 'LEAD_EMAIL_TO', 'LEAD_EMAIL_FROM'])
    if (!env(k)) blocking.push(`${k} mancante (driver resend).`);
} else if (driver === 'file') {
  blocking.push('LEAD_DRIVER=file è solo per lo sviluppo: in produzione usa webhook o resend.');
} else {
  blocking.push(
    'LEAD_DRIVER non impostato o "none": il modulo risponde "invio non disponibile" e nessuna richiesta arriva.',
  );
}
if (['webhook', 'resend'].includes(driver) && !blocking.some((b) => b.includes('LEAD_')))
  ok.push(`Invio richieste: driver ${driver} configurato`);
if (env('LEAD_SIGNING_SECRET').length < 32)
  blocking.push('LEAD_SIGNING_SECRET mancante o più corto di 32 caratteri (firma della pagina /grazie).');

/* 3. Business facts that the law or the pages need */
const legal = site.legal;
const need = [
  [legal.companyName, 'ragione sociale (site.legal.companyName)'],
  [legal.vatNumber, 'partita IVA (site.legal.vatNumber): obbligatoria sul sito di un’impresa'],
  [legal.registeredOffice, 'sede legale (site.legal.registeredOffice)'],
  [site.contacts.email, 'email di contatto (site.contacts.email): serve a privacy e cookie policy'],
];
for (const [value, label] of need) if (!value) blocking.push(`Manca ${label}.`);
if (!site.contacts.phone)
  warnings.push('Nessun telefono: il sito lo nasconde, nessun problema se è una scelta.');
if (!site.social.length) warnings.push('Nessun profilo social: la sezione resta nascosta.');

/* 4. Commercial switches */
if (features.pricing && !pricing.plans.length)
  blocking.push('features.pricing è attivo ma pricing.plans è vuoto.');
if (features.pricing)
  warnings.push('Prezzi pubblici attivi: verifica che siano approvati e con IVA indicata.');
if (features.analytics) {
  if (!analytics.provider || !analytics.scriptUrl)
    blocking.push('features.analytics è attivo ma provider o scriptUrl non sono impostati.');
  warnings.push(
    'Analytics attivo: servono base giuridica, cookie policy aggiornata e CSP (connect-src, script-src).',
  );
}

/* 4b. Fictitious demo content (src/data/demo.ts) */
const demo = await import('../src/data/demo.ts');
const fictitious = Object.entries(demo)
  .filter(([, v]) => v && typeof v === 'object' && v.fictitious === true)
  .map(([k]) => k);
if (features.demoContent && fictitious.length)
  blocking.push(
    `Contenuti FITTIZI attivi (${fictitious.join(', ')}): recensioni, clienti e risultati inventati non si pubblicano. Sostituiscili con dati reali e consensi scritti in src/data/demo.ts, oppure metti features.demoContent a false.`,
  );

/* 5. Built pages */
const dist = 'dist/client';
if (!existsSync(join(dist, 'index.html'))) {
  blocking.push('Nessuna build in dist/client: esegui prima "npm run build" con SITE_URL impostato.');
} else {
  const html = [];
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith('.html')) html.push(p);
    }
  };
  walk(dist);
  const todos = new Map();
  for (const file of html) {
    for (const m of readFileSync(file, 'utf8').matchAll(/data-todo="([^"]+)"/g)) {
      const page =
        '/' +
        relative(dist, file)
          .replace(/\.html$/, '')
          .replace(/^index$/, '');
      const set = todos.get(m[1]) ?? new Set();
      set.add(page);
      todos.set(m[1], set);
    }
  }
  const demoPages = new Map();
  for (const file of html) {
    for (const m of readFileSync(file, 'utf8').matchAll(/data-demo="([^"]+)"/g)) {
      const page =
        '/' +
        relative(dist, file)
          .replace(/\.html$/, '')
          .replace(/^index$/, '');
      const set = demoPages.get(m[1]) ?? new Set();
      set.add(page);
      demoPages.set(m[1], set);
    }
  }
  for (const [label, pages] of demoPages)
    blocking.push(`Blocco fittizio "${label}" ancora nelle pagine: ${[...pages].join(', ')}.`);
  if (!demoPages.size) ok.push('Nessun contenuto fittizio nelle pagine');

  for (const [label, pages] of todos)
    blocking.push(
      label === 'legal-draft'
        ? `Avviso "Bozza" ancora visibile su ${[...pages].join(', ')}: sparisce quando ragione sociale, partita IVA ed email sono in src/config/site.ts.`
        : `Segnaposto "${label} da completare" su ${[...pages].join(', ')}.`,
    );
  if (!todos.size) ok.push('Nessun segnaposto [da completare] nelle pagine');

  const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
  if (/^Disallow:\s*\/\s*$/m.test(robots))
    blocking.push('robots.txt blocca tutto il sito: la build è un’anteprima (manca SITE_URL alla build).');
  const home = readFileSync(join(dist, 'index.html'), 'utf8');
  if (/name="robots" content="noindex/.test(home)) blocking.push('La home ha noindex: build di anteprima.');
  if (siteUrl && !home.includes(`href="${siteUrl.replace(/\/$/, '')}/"`))
    blocking.push('Il canonical della home non usa SITE_URL: rifai la build con SITE_URL impostato.');
}

/* 6. Repository hygiene */
try {
  const tracked = execFileSync('git', ['ls-files', '.env', '.data'], { encoding: 'utf8' }).trim();
  if (tracked) blocking.push(`File sensibili tracciati da git: ${tracked.split('\n').join(', ')}.`);
  else ok.push('Nessun .env o archivio richieste nel repository');
} catch {
  warnings.push('git non disponibile: controllo dei file sensibili saltato.');
}

/* 7. Things no script can verify */
warnings.push('Privacy e cookie policy: da far rivedere a un consulente prima della pubblicazione.');
warnings.push('Dopo la pubblicazione: Search Console, sitemap inviata, test del modulo dal dominio reale.');

const line = (tag, text) => console.log(`${tag} ${text}`);
console.log('\nControllo pre-lancio Orqestra\n');
ok.forEach((t) => line('  OK        ', t));
warnings.forEach((t) => line('  AVVISO    ', t));
blocking.forEach((t) => line('  BLOCCANTE ', t));
console.log(
  `\n${blocking.length ? `${blocking.length} punti bloccano il lancio.` : 'Nessun punto bloccante.'} ${warnings.length} avvisi. Dettagli: docs/LAUNCH-CHECKLIST.md\n`,
);
process.exit(blocking.length ? 1 : 0);
