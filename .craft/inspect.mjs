// Craft-anything style observation of live reference pages (read-only).
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
const sites = { atelier:'g7ensj2tqrynu', kestrel:'hhvlljw4ptzui', dusk:'q37rumfwcy6ke', stack:'dxe3x7n6euhaa', groove:'yioiblcgw63u4' };
const b = await chromium.launch();
const out = {};
for (const [name, h] of Object.entries(sites)) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 0.5 });
  const hosts = new Set();
  p.on('request', (r) => hosts.add(new URL(r.url()).host));
  try { await p.goto(`https://${h}.ok.kimi.link/`, { waitUntil: 'networkidle', timeout: 45000 }); } catch (e) { out[name] = { error: String(e).slice(0,200) }; continue; }
  await p.waitForTimeout(1500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const shots = [];
  for (const f of [0, 0.15, 0.3, 0.45, 0.6, 0.8]) {
    await p.evaluate((y) => window.scrollTo(0, y), Math.round(H * f));
    await p.waitForTimeout(900);
    const file = `.craft/shots/${name}-${Math.round(f*100)}.png`;
    await p.screenshot({ path: file }); shots.push(file);
  }
  out[name] = await p.evaluate(() => {
    const cs = (s) => { const e = document.querySelector(s); return e ? getComputedStyle(e) : null; };
    const sheets = [...document.styleSheets];
    let keyframes = [], rootVars = [], easing = new Set(), bgs = new Set();
    for (const s of sheets) { try { for (const r of s.cssRules) {
      if (r.type === 7) keyframes.push(r.name);
      if (r.selectorText === ':root') rootVars.push(r.style.cssText.slice(0, 600));
      const t = r.cssText || '';
      (t.match(/cubic-bezier\([^)]*\)/g) || []).forEach((x) => easing.add(x));
      if (/gradient|backdrop-filter|mix-blend|noise|grain/.test(t) && bgs.size < 12) bgs.add(t.slice(0, 160));
    } } catch {} }
    const g = window;
    return {
      title: document.title,
      fonts: [...new Set([...document.querySelectorAll('h1,h2,p,body,button')].map((e) => getComputedStyle(e).fontFamily.split(',')[0]))].slice(0, 6),
      h1: document.querySelector('h1')?.textContent.trim().slice(0, 90),
      h1size: cs('h1')?.fontSize, h1weight: cs('h1')?.fontWeight, h1ls: cs('h1')?.letterSpacing,
      bodyBg: cs('body')?.backgroundColor, bodyColor: cs('body')?.color,
      sections: [...document.querySelectorAll('section, main > div > div')].length,
      headings: [...document.querySelectorAll('h2')].map((e) => e.textContent.trim().slice(0, 60)).slice(0, 16),
      libs: { gsap: !!g.gsap, ScrollTrigger: !!g.ScrollTrigger, lenis: !!(g.lenis || g.Lenis || document.documentElement.classList.contains('lenis')), three: !!g.THREE, framer: !!document.querySelector('[style*="transform"][data-projection-id], [data-framer-name]') },
      canvas: document.querySelectorAll('canvas').length, video: document.querySelectorAll('video').length,
      imgs: document.images.length, svgs: document.querySelectorAll('svg').length,
      fixedEls: [...document.querySelectorAll('body *')].filter((e) => getComputedStyle(e).position === 'fixed').map((e) => e.className.toString().slice(0, 50)).slice(0, 8),
      keyframes: keyframes.slice(0, 30), easing: [...easing].slice(0, 6), rootVars: rootVars.join(' ').slice(0, 700), bgs: [...bgs],
      scripts: [...document.scripts].map((s) => s.src.split('/').pop()).filter(Boolean),
      height: document.documentElement.scrollHeight,
    };
  });
  out[name].hosts = [...hosts]; out[name].shots = shots;
  await p.close();
}
await b.close();
writeFileSync('.craft/findings.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
