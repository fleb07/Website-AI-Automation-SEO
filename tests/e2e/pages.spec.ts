/**
 * Every published page: loads, has one h1, a title and description, a
 * canonical URL, valid JSON-LD; no console errors, no third-party requests,
 * no cookies, no browser storage.
 */
import { expect, test } from '@playwright/test';
import { ROUTES } from './routes';

for (const path of ROUTES) {
  test(`page ${path}`, async ({ page, context, baseURL }) => {
    const errors: string[] = [];
    const foreign: string[] = [];
    const origin = new URL(baseURL!).origin;
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('request', (r) => {
      const u = r.url();
      if (!u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:')) foreign.push(u);
    });

    const res = await page.goto(path, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/Orqestra/);
    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc?.length ?? 0).toBeGreaterThan(70);
    expect(desc!.length).toBeLessThanOrEqual(165);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

    // Every JSON-LD block parses
    for (const raw of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(() => JSON.parse(raw)).not.toThrow();
    }

    // Skip link reaches the main content
    await expect(page.locator('a.skip-link')).toHaveAttribute('href', '#contenuto');
    await expect(page.locator('#contenuto')).toHaveCount(1);

    // Every image has an alt attribute (empty is fine for decorative ones)
    expect(await page.locator('img:not([alt])').count()).toBe(0);

    // Scroll to the end so lazy parts and moments run
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });

    expect(errors, 'console errors').toEqual([]);
    expect(foreign, 'third-party requests').toEqual([]);
    expect(await context.cookies(), 'cookies').toEqual([]);
    const storage = await page.evaluate(() => localStorage.length + sessionStorage.length);
    expect(storage, 'browser storage').toBe(0);
  });
}

test('unknown page answers 404 with the custom page', async ({ page }) => {
  const res = await page.goto('/pagina-che-non-esiste');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText(/non (c’è|esiste)|non trovata/i);
  await expect(page.getByRole('link', { name: /home/i }).first()).toBeVisible();
});

test('trailing slash redirects to the canonical URL', async ({ request }) => {
  const res = await request.get('/servizi/', { maxRedirects: 0 });
  expect(res.status()).toBe(301);
  expect(res.headers()['location']).toMatch(/\/servizi$/);
});

test('security headers are sent', async ({ request }) => {
  const res = await request.get('/');
  const h = res.headers();
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['referrer-policy']).toBeTruthy();
  expect(h['permissions-policy']).toBeTruthy();
  expect(h['x-frame-options'] ?? h['content-security-policy']).toBeTruthy();
});

test('pages without a request are noindex', async ({ request }) => {
  for (const path of ['/grazie', '/contatti/non-inviato']) {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(res.headers()['x-robots-tag'] ?? (await res.text())).toMatch(/noindex/);
  }
});
