/** Header, menus, links and calls to action. */
import { expect, test } from '@playwright/test';
import { ROUTES } from './routes';

test('every internal link on every page resolves', async ({ page, request }) => {
  test.skip(test.info().project.name !== 'desktop', 'links are the same on every viewport');
  const seen = new Set<string>();
  for (const path of ROUTES) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((as) =>
        as.map((a) => (a as HTMLAnchorElement).href).filter((h) => h.startsWith(location.origin)),
      );
    hrefs.forEach((h) => seen.add(h.split('#')[0] ?? h));
  }
  for (const url of seen) {
    const res = await request.get(url);
    expect(res.status(), url).toBe(200);
  }
  expect(seen.size).toBeGreaterThan(ROUTES.length - 1);
});

test('in-page anchors point to existing ids', async ({ page }) => {
  for (const path of ROUTES) {
    await page.goto(path);
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]')]
        .filter((a) => a.pathname === location.pathname && a.hash.length > 1)
        .map((a) => a.hash.slice(1))
        .filter((id) => !document.getElementById(decodeURIComponent(id))),
    );
    expect(missing, path).toEqual([]);
  }
});

test('primary call to action leads to the contact page', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('[data-track="cta_hero"]').first();
  await expect(cta).toBeVisible();
  await cta.click();
  await expect(page).toHaveURL(/\/contatti/);
  await expect(page.locator('form[data-lead-form]')).toBeVisible();
});

test('desktop services menu opens, closes with Escape and keeps focus', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'desktop navigation only');
  await page.goto('/');
  const trigger = page.locator('[aria-controls="nav-servizi"]');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#nav-servizi')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});

test('mobile menu opens as a dialog, closes with Escape and returns focus', async ({ page }) => {
  test.skip(test.info().project.name !== 'mobile', 'mobile navigation only');
  await page.goto('/');
  const open = page.locator('[aria-controls="menu-mobile"]');
  await open.click();
  const dialog = page.locator('#menu-mobile');
  await expect(dialog).toBeVisible();
  await expect(open).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();

  // Following a link closes the menu and navigates
  await open.click();
  await dialog.getByRole('link', { name: 'Progetti', exact: true }).click();
  await expect(page).toHaveURL(/\/progetti$/);
  await expect(page.locator('#menu-mobile')).toBeHidden();
});

test('skip link moves focus to the main content', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'keyboard test');
  await page.goto('/servizi');
  await page.keyboard.press('Tab');
  const skip = page.locator('a.skip-link');
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenuto$/);
});

test('current page is marked in the navigation', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'desktop navigation only');
  await page.goto('/progetti');
  await expect(page.locator('.site-nav a[aria-current="page"]')).toHaveText(/Progetti/);
});

test('FAQ items open and close', async ({ page }) => {
  await page.goto('/');
  const item = page.locator('#faq details').first();
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).not.toHaveAttribute('open', '');
});
