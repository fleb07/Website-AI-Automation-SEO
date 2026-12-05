#!/usr/bin/env node
/**
 * Lighthouse lab run on every published page, mobile and desktop.
 *
 *   SITE_URL=http://127.0.0.1:4321 npm run build:fast && npm start   # a production build
 *   npm run lighthouse [-- --base http://127.0.0.1:4321] [--paths /,/contatti] [--runs 1]
 *
 * Writes reports/lighthouse/summary.json and reports/lighthouse/REPORT.md
 * (HTML reports per page are written too, and git-ignored).
 * Build with SITE_URL equal to the address under test: a build without it is
 * a preview, marked noindex on purpose, and the SEO score would say so.
 * Lab numbers on this machine are indicative; field data comes from real
 * visitors (Search Console, CrUX) once the site is online.
 * Exit code 1 if any category is under the target (95).
 */
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
const base = opt('base', 'http://127.0.0.1:4321').replace(/\/$/, '');
const paths = opt(
  'paths',
  '/,/servizi,/servizi/siti-web,/servizi/seo,/servizi/automazioni-ai,/chi-siamo,/progetti,/contatti,/privacy-policy,/cookie-policy',
).split(',');
const runs = Number(opt('runs', '1'));
const TARGET = 95;
const OUT = 'reports/lighthouse';
mkdirSync(OUT, { recursive: true });

const chromePath =
  process.env.CHROME_PATH || ['/opt/pw-browsers/chromium'].find((p) => existsSync(p)) || undefined;

const chrome = await chromeLauncher.launch({
  chromePath,
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
});

const desktop = {
  extends: 'lighthouse:default',
  settings: {
    formFactor: 'desktop',
    screenEmulation: { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false },
    throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 },
  },
};

const cats = ['performance', 'accessibility', 'best-practices', 'seo'];
const rows = [];
const failures = [];

try {
  for (const form of ['mobile', 'desktop']) {
    for (const path of paths) {
      const scores = [];
      let lhr;
      for (let r = 0; r < runs; r++) {
        const result = await lighthouse(
          base + path,
          { port: chrome.port, output: 'html', logLevel: 'error', onlyCategories: cats },
          form === 'desktop' ? desktop : undefined,
        );
        lhr = result.lhr;
        scores.push(lhr);
        if (r === runs - 1) {
          const name = `${form}-${path === '/' ? 'home' : path.slice(1).replace(/\//g, '_')}.html`;
          writeFileSync(`${OUT}/${name}`, result.report);
        }
      }
      // Median performance run
      scores.sort((a, b) => a.categories.performance.score - b.categories.performance.score);
      lhr = scores[Math.floor(scores.length / 2)];
      const a = lhr.audits;
      const row = {
        form,
        path,
        ...Object.fromEntries(cats.map((c) => [c, Math.round(lhr.categories[c].score * 100)])),
        lcp: a['largest-contentful-paint'].numericValue,
        cls: a['cumulative-layout-shift'].numericValue,
        tbt: a['total-blocking-time'].numericValue,
        fcp: a['first-contentful-paint'].numericValue,
        bytes: a['total-byte-weight'].numericValue,
        failed: Object.values(a)
          .filter(
            (x) =>
              x.score !== null &&
              x.score < 0.9 &&
              x.scoreDisplayMode !== 'informative' &&
              x.scoreDisplayMode !== 'manual' &&
              x.scoreDisplayMode !== 'notApplicable',
          )
          .map((x) => x.id),
      };
      rows.push(row);
      for (const c of cats) if (row[c] < TARGET) failures.push(`${form} ${path} ${c} ${row[c]}`);
      console.log(
        `${form.padEnd(7)} ${path.padEnd(26)} ${cats.map((c) => String(row[c]).padStart(3)).join(' ')}  LCP ${(row.lcp / 1000).toFixed(2)}s CLS ${row.cls.toFixed(3)} TBT ${Math.round(row.tbt)}ms`,
      );
    }
  }
} finally {
  await chrome.kill();
}

const when = new Date().toISOString();
writeFileSync(`${OUT}/summary.json`, JSON.stringify({ when, base, runs, target: TARGET, rows }, null, 2));

const md = [
  '# Lighthouse, report di laboratorio',
  '',
  `Data: ${when.slice(0, 16).replace('T', ' ')} UTC · indirizzo: ${base} · esecuzioni per pagina: ${runs}`,
  '',
  'Misure di laboratorio (Lighthouse, Chromium headless, rete e CPU simulate). Sono indicative: i Core Web Vitals reali arriveranno dai visitatori (Search Console, CrUX) dopo la pubblicazione.',
  '',
  '| Dispositivo | Pagina | Performance | Accessibilità | Best practice | SEO | LCP | CLS | TBT | Peso |',
  '|---|---|---|---|---|---|---|---|---|---|',
  ...rows.map(
    (r) =>
      `| ${r.form} | ${r.path} | ${r.performance} | ${r.accessibility} | ${r['best-practices']} | ${r.seo} | ${(r.lcp / 1000).toFixed(2)} s | ${r.cls.toFixed(3)} | ${Math.round(r.tbt)} ms | ${Math.round(r.bytes / 1024)} KB |`,
  ),
  '',
  failures.length
    ? `## Sotto l’obiettivo (${TARGET})\n\n${failures.map((f) => `- ${f}`).join('\n')}`
    : `Tutte le categorie sono ≥ ${TARGET} su tutte le pagine.`,
  '',
  '## Controlli sotto 0,9 per pagina',
  '',
  ...rows.filter((r) => r.failed.length).map((r) => `- ${r.form} ${r.path}: ${r.failed.join(', ')}`),
  '',
].join('\n');
writeFileSync(`${OUT}/REPORT.md`, md);
console.log(
  `\n${OUT}/REPORT.md written. ${failures.length ? `${failures.length} under target` : 'All on target.'}`,
);
process.exit(failures.length ? 1 : 0);
