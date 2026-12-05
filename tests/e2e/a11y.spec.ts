/** WCAG 2.2 AA automated checks (axe-core) on every page, both viewports. */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ROUTES } from './routes';

/** @axe-core/playwright types its page against its own playwright-core copy; the runtime object is the same. */
const axe = (page: Page) =>
  new AxeBuilder({ page } as unknown as ConstructorParameters<typeof AxeBuilder>[0]);

for (const path of [...ROUTES, '/grazie', '/contatti/non-inviato?motivo=invalid&campi=email']) {
  test(`axe ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path, { waitUntil: 'networkidle' });
    const results = await axe(page)
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}): ${v.nodes.length}× ${v.nodes[0]?.target}`,
    );
    expect(summary).toEqual([]);
  });
}

test('the form error state passes axe too', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contatti', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Invia la richiesta' }).click();
  await expect(page.locator('[data-summary]')).toBeVisible();
  const results = await axe(page).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('reduced motion: nothing is left hidden by an entrance animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('h1, h2, .lead, .btn')]
      .filter((el) => el.offsetParent !== null && Number(getComputedStyle(el).opacity) < 0.99)
      .map((el) => el.textContent?.trim().slice(0, 40)),
  );
  expect(hidden).toEqual([]);
});
