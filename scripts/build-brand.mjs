#!/usr/bin/env node
/**
 * Builds every brand asset from source geometry (src/brand/*):
 *   public/brand/*.svg      symbol + logo variants (dark, light, mono)
 *   public/favicon.svg      adaptive favicon
 *   public/icons/*.png      apple-touch-icon and PWA icons
 *   public/og/default.png   Open Graph image 1200x630
 * Rasters are rendered by headless Chromium (Playwright). Run: npm run brand
 */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { markSvg, markGeometry } from '../src/brand/mark.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p) => resolve(root, p);
const wordmark = JSON.parse(readFileSync(out('src/brand/wordmark.json'), 'utf8'));

const C = {
  ink: '#F5F7FA',
  bg: '#0B0D12',
  accent: '#9692FF',
  inkLight: '#0B0D12',
  accentLight: '#5A52DB',
};

for (const d of ['public/brand', 'public/icons', 'public/og']) mkdirSync(out(d), { recursive: true });

// ---- Symbol variants
const symbols = {
  'orqestra-symbol-dark.svg': markSvg({ ink: C.ink, accent: C.accent }),
  'orqestra-symbol-light.svg': markSvg({ ink: C.inkLight, accent: C.accentLight }),
  'orqestra-symbol-mono-white.svg': markSvg({ ink: '#FFFFFF', accent: '#FFFFFF' }),
  'orqestra-symbol-mono-black.svg': markSvg({ ink: '#000000', accent: '#000000' }),
  'orqestra-symbol-tile.svg': markSvg({ ink: C.ink, accent: C.accent, tile: C.bg }),
};

// ---- Horizontal logo: symbol + outlined wordmark (units: wordmark em = 1000)
function logoSvg({ ink, accent, title = 'Orqestra' }) {
  const g = markGeometry('full');
  const S = 1000; // symbol box size in wordmark units
  const capMid = -wordmark.capHeight / 2;
  const symY = capMid - S / 2;
  const gap = 250;
  const wx = S + gap;
  const width = Math.ceil(wx + wordmark.width);
  const top = Math.floor(symY);
  const height = Math.ceil(Math.max(symY + S, 230) - top);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${width} ${height}" role="img" aria-label="${title}">` +
    `<title>${title}</title>` +
    `<svg x="0" y="${symY}" width="${S}" height="${S}" viewBox="${g.viewBox}">` +
    `<g fill="${ink}">${g.dots.map((d) => `<circle cx="${d.cx}" cy="${d.cy}" r="${d.r}"/>`).join('')}</g>` +
    `<circle cx="${g.core.cx}" cy="${g.core.cy}" r="${g.core.r}" fill="${accent}"/></svg>` +
    `<path transform="translate(${wx} 0)" fill="${ink}" d="${wordmark.path}"/>` +
    `</svg>`
  );
}

const logos = {
  'orqestra-logo-dark.svg': logoSvg({ ink: C.ink, accent: C.accent }),
  'orqestra-logo-light.svg': logoSvg({ ink: C.inkLight, accent: C.accentLight }),
  'orqestra-logo-mono-white.svg': logoSvg({ ink: '#FFFFFF', accent: '#FFFFFF' }),
  'orqestra-logo-mono-black.svg': logoSvg({ ink: '#000000', accent: '#000000' }),
};

// ---- Wordmark alone
const wm = (fill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -760 ${Math.ceil(wordmark.width)} 990" role="img" aria-label="Orqestra"><title>Orqestra</title><path fill="${fill}" d="${wordmark.path}"/></svg>`;

const files = {
  ...symbols,
  ...logos,
  'orqestra-wordmark-dark.svg': wm(C.ink),
  'orqestra-wordmark-light.svg': wm(C.inkLight),
};
for (const [name, svg] of Object.entries(files)) writeFileSync(out(`public/brand/${name}`), svg + '\n');

// ---- Favicon: small-size geometry on the brand tile (readable on any tab colour)
const favicon = markSvg({ variant: 'small', ink: C.ink, accent: C.accent, tile: C.bg, title: null });
writeFileSync(out('public/favicon.svg'), favicon + '\n');

// ---- Rasters through headless Chromium
const { chromium } = await import('playwright').catch(async () => import('@playwright/test'));
const browser = await chromium.launch();
const page = await browser.newPage();

async function rasterSvg(svg, size, file) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`,
  );
  await page.screenshot({
    path: out(file),
    omitBackground: true,
    clip: { x: 0, y: 0, width: size, height: size },
  });
}

const iconTile = markSvg({ variant: 'small', ink: C.ink, accent: C.accent, tile: C.bg, title: null });
await rasterSvg(iconTile, 180, 'public/icons/apple-touch-icon.png');
await rasterSvg(iconTile, 192, 'public/icons/icon-192.png');
await rasterSvg(iconTile, 512, 'public/icons/icon-512.png');
await rasterSvg(iconTile, 32, 'public/icons/favicon-32.png');

// ---- Open Graph image
const fontUrl =
  'data:font/woff2;base64,' +
  readFileSync(out('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')).toString(
    'base64',
  );
const g = markGeometry('full');
const lanes = Array.from({ length: 9 }, (_, i) => {
  const y0 = 60 + i * 64;
  return `<path d="M 600 ${y0} C 820 ${y0}, 900 315, 1030 315" />`;
}).join('');
const og = `<!doctype html><html><head><style>
@font-face{font-family:Geist;src:url(${fontUrl}) format('woff2');font-weight:100 900}
html,body{margin:0;width:1200px;height:630px;background:${C.bg};font-family:Geist,sans-serif;color:${C.ink};overflow:hidden}
.lanes{position:absolute;inset:0}
.lanes path{fill:none;stroke:url(#fade);stroke-width:1.2}
.lanes .dir{stroke:${C.accent};stroke-width:2.4;fill:none}
.wrap{position:absolute;left:80px;top:72px;right:80px;bottom:72px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:18px;font-size:34px;font-weight:520;letter-spacing:-0.035em}
.brand svg{width:56px;height:56px}
h1{margin:0;font-size:60px;line-height:1.05;letter-spacing:-0.045em;font-weight:500;max-width:760px}
p{margin:0;font-size:26px;color:#A0A7B5;letter-spacing:-0.01em}
</style></head><body>
<svg class="lanes" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="600" y1="0" x2="1030" y2="0"><stop offset="0" stop-color="#3a4152" stop-opacity="0"/><stop offset="0.45" stop-color="#3a4152"/></linearGradient></defs>${lanes}<path class="dir" d="M 1030 315 L 1220 315"/><circle cx="1030" cy="315" r="7" fill="${C.accent}"/></svg>
<div class="wrap">
<div class="brand"><svg viewBox="${g.viewBox}">${`<g fill="${C.ink}">${g.dots.map((d) => `<circle cx="${d.cx}" cy="${d.cy}" r="${d.r}"/>`).join('')}</g><circle cx="0" cy="0" r="${g.core.r}" fill="${C.accent}"/>`}</svg>Orqestra</div>
<h1>Orchestriamo la tecnologia.<br>Trasformiamo il tuo business.</h1>
<p>Many intelligences. One direction.</p>
</div></body></html>`;
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out('public/og/default.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });

await browser.close();
console.log('brand assets written:', Object.keys(files).length + 1, 'svg, 4 icons, 1 og image');
