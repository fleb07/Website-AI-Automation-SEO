/** Sitemap, robots, structured data and head tags. */
import { expect, test } from '@playwright/test';
import { NOINDEX, ROUTES } from './routes';

test.skip(() => test.info().project.name !== 'desktop', 'server output, one viewport');

test('sitemap lists every published page and nothing private', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  const loc = [...(await index.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');
  let urls: string[] = [];
  for (const l of loc) {
    const res = await request.get(new URL(l).pathname);
    urls = urls.concat(
      [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1] ?? '').pathname),
    );
  }
  for (const r of ROUTES) expect(urls, r).toContain(r === '/' ? '/' : r);
  for (const r of [...NOINDEX, '/404', '/api/contact']) expect(urls).not.toContain(r);
  // No draft content collections are published
  expect(urls.some((u) => /^\/(risorse|soluzioni|lp|zone)\//.test(u))).toBe(false);
});

test('robots.txt: closed on a preview build, open with the sitemap on the real domain', async ({
  request,
  page,
}) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/User-agent: \*/);
  await page.goto('/');
  const robots = await page.locator('meta[name="robots"]').getAttribute('content');
  if (body.includes('SITE_URL is not set')) {
    // Built without a domain: nothing may be indexed, by robots.txt and meta alike
    expect(body).toMatch(/Disallow: \/\s*$/m);
    expect(robots).toMatch(/noindex/);
  } else {
    expect(body).toMatch(/Sitemap: .+sitemap-index\.xml/);
    expect(body).toMatch(/Disallow: \/api\//);
    expect(robots).toMatch(/^index/);
  }
});

test('titles and descriptions are unique', async ({ page }) => {
  const titles = new Set<string>();
  const descs = new Set<string>();
  for (const r of ROUTES) {
    await page.goto(r);
    titles.add(await page.title());
    descs.add((await page.locator('meta[name="description"]').getAttribute('content')) ?? '');
  }
  expect(titles.size).toBe(ROUTES.length);
  expect(descs.size).toBe(ROUTES.length);
});

test('structured data is truthful: no invented ratings, reviews or addresses', async ({ page }) => {
  for (const r of ROUTES) {
    await page.goto(r);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const all = blocks.join('\n');
    expect(all, r).not.toMatch(/aggregateRating|"review"|"telephone"|streetAddress|"vatID"/);
  }
});

test('service pages carry Service, BreadcrumbList and FAQPage data', async ({ page }) => {
  await page.goto('/servizi/automazioni-ai');
  const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => {
    const j = JSON.parse(t);
    return (Array.isArray(j) ? j : (j['@graph'] ?? [j])).map((x: { '@type': string }) => x['@type']);
  });
  expect(types).toEqual(expect.arrayContaining(['Service', 'BreadcrumbList', 'FAQPage']));
});

test('open graph image exists', async ({ page, request }) => {
  await page.goto('/');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  const res = await request.get(new URL(og!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toMatch(/image\//);
});
