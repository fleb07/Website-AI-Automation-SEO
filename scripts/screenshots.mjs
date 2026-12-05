#!/usr/bin/env node
/**
 * Visual QA captures. Usage:
 *   node scripts/screenshots.mjs [baseUrl] [--paths /,/servizi] [--widths 375,1440] [--full] [--out shots]
 * Waits for fonts, settles the hero entrance, captures each path at each width.
 */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
const base = args.find((a) => a.startsWith('http')) || 'http://localhost:4321';
const paths = opt('paths', '/').split(',');
const widths = opt('widths', '375,390,768,1024,1440,1920').split(',').map(Number);
const full = args.includes('--full');
const out = opt('out', 'shots');
const heights = { 375: 812, 390: 844, 768: 1024, 820: 1180, 1024: 768, 1280: 800, 1440: 900, 1920: 1080 };
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const results = [];
for (const w of widths) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: heights[w] || 900 },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1800);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const name = `${out}/${p === '/' ? 'home' : p.replace(/\//g, '_').replace(/^_/, '')}-${w}.png`;
    await page.screenshot({ path: name, fullPage: full });
    results.push({ path: p, width: w, overflowX: overflow, errors: [...errors] });
    errors.length = 0;
  }
  await ctx.close();
}
await browser.close();
console.table(results.map((r) => ({ ...r, errors: r.errors.join(' | ').slice(0, 120) })));
