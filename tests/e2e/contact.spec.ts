/**
 * The lead form and its endpoint.
 * :4321 runs without a delivery driver (the production default), :4322 with
 * the local file driver. The test lead is written to the OS temp dir and deleted.
 */
import { expect, test, type Page } from '@playwright/test';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { LEAD_DIR } from '../../playwright.config';

const WITH_DRIVER = 'http://127.0.0.1:4322';
const LEAD_FILE = join(LEAD_DIR, '.data/leads.jsonl');

const valid = {
  nome: 'Prova Automatica',
  azienda: 'Impresa di prova',
  email: 'prova@example.com',
  messaggio: 'Messaggio di prova inviato dai test automatici del sito, da ignorare.',
};

async function fillValid(page: Page, extra: Record<string, string> = {}) {
  const v = { ...valid, ...extra };
  await page.locator('#f-nome').fill(v.nome);
  await page.locator('#f-azienda').fill(v.azienda);
  await page.locator('#f-email').fill(v.email);
  await page.locator('#f-servizio').selectOption('SEO');
  await page.locator('#f-messaggio').fill(v.messaggio);
}

test.describe('contact form, client side', () => {
  test('empty submit shows the error summary and marks every required field', async ({ page }) => {
    let posted = false;
    page.on('request', (r) => r.url().includes('/api/contact') && (posted = true));
    await page.goto('/contatti');
    await page.getByRole('button', { name: 'Invia la richiesta' }).click();

    const summary = page.locator('[data-summary]');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(summary).toContainText('5 campi da correggere');
    for (const name of ['nome', 'azienda', 'email', 'servizio', 'messaggio']) {
      await expect(page.locator(`#f-${name}`)).toHaveAttribute('aria-invalid', 'true');
      await expect(page.locator(`#e-${name}`)).not.toBeEmpty();
    }
    // Optional fields are not flagged
    await expect(page.locator('#f-telefono')).toHaveAttribute('aria-invalid', 'false');
    expect(posted, 'nothing is sent while the form is invalid').toBe(false);

    // A summary link moves focus to its field
    await summary.getByRole('link', { name: /Email/ }).click();
    await expect(page.locator('#f-email')).toBeFocused();
  });

  test('a wrong email gets a specific message that clears once fixed', async ({ page }) => {
    await page.goto('/contatti');
    await fillValid(page, { email: 'non-una-email' });
    await page.getByRole('button', { name: 'Invia la richiesta' }).click();
    await expect(page.locator('#e-email')).toContainText(/email/i);
    await page.locator('#f-email').fill('prova@example.com');
    await page.locator('#f-messaggio').focus();
    await expect(page.locator('#e-email')).toBeEmpty();
    await expect(page.locator('#f-email')).toHaveAttribute('aria-invalid', 'false');
  });

  test('consents: privacy notice linked, marketing optional and unticked', async ({ page }) => {
    await page.goto('/contatti');
    const form = page.locator('form[data-lead-form]');
    await expect(form.getByRole('link', { name: /privacy/i })).toHaveAttribute('href', '/privacy-policy');
    const marketing = form.locator('input[name="marketing"]');
    await expect(marketing).not.toBeChecked();
    expect(await marketing.getAttribute('required')).toBeNull();
    // The honeypot is out of reach for people
    await expect(form.locator('#f-hp')).toHaveAttribute('tabindex', '-1');
  });

  test('service pages preselect their service', async ({ page }) => {
    await page.goto('/servizi/seo');
    await page.locator('a[href="/contatti?servizio=seo"]').first().click();
    await expect(page.locator('#f-servizio')).toHaveValue('SEO');
  });
});

test.describe('contact form, delivery', () => {
  test('without a configured driver the visitor is told it was NOT sent', async ({ page }) => {
    await page.goto('/contatti');
    await fillValid(page);
    await page.waitForTimeout(3100); // the minimum fill time of a person
    const answer = page.waitForResponse('**/api/contact');
    await page.getByRole('button', { name: 'Invia la richiesta' }).click();
    expect((await answer).status()).toBe(503);
    const status = page.locator('[data-status]');
    await expect(status).toContainText('non è stata inviata');
    await expect(status).toHaveAttribute('data-kind', 'error');
    await expect(page).toHaveURL(/\/contatti$/);
    await expect(page.getByRole('button', { name: 'Invia la richiesta' })).toBeEnabled();
  });

  test('with a driver the lead is stored and /grazie confirms it', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'one real delivery is enough');
    rmSync(LEAD_FILE, { force: true });
    await page.goto(`${WITH_DRIVER}/contatti?servizio=seo`);
    await fillValid(page);
    await page.locator('input[name="marketing"]').check({ force: true });
    await page.waitForTimeout(3100);
    await page.getByRole('button', { name: 'Invia la richiesta' }).click();
    await expect(page).toHaveURL(/\/grazie\?t=/);
    await expect(page.locator('h1')).not.toContainText('Nessuna richiesta');

    expect(existsSync(LEAD_FILE)).toBe(true);
    const lines = readFileSync(LEAD_FILE, 'utf8').trim().split('\n');
    const lead = JSON.parse(lines.at(-1)!);
    expect(lead).toMatchObject({ email: valid.email, servizio: 'SEO', marketing: true });
    expect(lead.consents).toEqual({ privacyNoticeShown: true, marketing: true });
    rmSync(LEAD_FILE, { force: true });

    // The confirmation cannot be forged or replayed with a changed token
    const url = new URL(page.url());
    const forged = url.searchParams.get('t')!.replace(/.$/, (c) => (c === 'a' ? 'b' : 'a'));
    await page.goto(`${WITH_DRIVER}/grazie?t=${encodeURIComponent(forged)}`);
    await expect(page.locator('h1')).toContainText('Nessuna richiesta da confermare');
  });

  test('/grazie without a token confirms nothing', async ({ page }) => {
    await page.goto('/grazie');
    await expect(page.locator('h1')).toContainText('Nessuna richiesta da confermare');
  });
});

test.describe('contact form without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  // The post and the redirects happen on the server, whatever the viewport.
  // (Playwright's stability check does not settle in mobile emulation with JS off.)
  test.skip(() => test.info().project.name !== 'desktop', 'server-side flow, one viewport');

  test('the browser posts the form and lands on an honest result page', async ({ page }) => {
    await page.goto('/contatti');
    await fillValid(page);
    await page.getByRole('button', { name: 'Invia la richiesta' }).click();
    await expect(page).toHaveURL(/\/contatti\/non-inviato\?motivo=unavailable/);
    await expect(page.locator('h1')).toContainText('non è stata inviata');
  });

  test('invalid fields are listed on the result page', async ({ page }) => {
    await page.goto('/contatti');
    await page.locator('#f-nome').fill('A');
    // Skip the browser's own checks to reach the server-side validation
    await page
      .locator('form[data-lead-form]')
      .evaluate((f) => (f as HTMLFormElement).setAttribute('novalidate', ''));
    await page.getByRole('button', { name: 'Invia la richiesta' }).click();
    await expect(page).toHaveURL(/motivo=invalid/);
    await expect(page.locator('main')).toContainText('Nome e cognome');
  });
});

test.describe('contact API', () => {
  test.skip(() => test.info().project.name !== 'desktop', 'server behaviour, one viewport');

  const origin = 'http://127.0.0.1:4321';
  const json = { Accept: 'application/json', Origin: origin };
  const base = () => ({ ...valid, servizio: 'SEO', avviato: String(Date.now() - 10_000) });

  test('rejects other methods', async ({ request }) => {
    const res = await request.get('/api/contact');
    expect(res.status()).toBe(405);
  });

  test('rejects cross-site posts', async ({ request }) => {
    const res = await request.post('/api/contact', {
      form: base(),
      headers: { Accept: 'application/json', Origin: 'https://example.com' },
    });
    expect(res.status()).toBe(403);
  });

  test('rejects the honeypot and too-fast submissions', async ({ request }) => {
    const hp = await request.post('/api/contact', { form: { ...base(), fax_aziendale: 'x' }, headers: json });
    expect(hp.status()).toBe(400);
    const fast = await request.post('/api/contact', {
      form: { ...base(), avviato: String(Date.now()) },
      headers: json,
    });
    expect(fast.status()).toBe(400);
  });

  test('returns field errors for invalid data', async ({ request }) => {
    const res = await request.post('/api/contact', {
      form: { ...base(), email: 'x', servizio: 'Altro' },
      headers: json,
    });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(Object.keys(body.errors)).toEqual(expect.arrayContaining(['email', 'servizio']));
  });

  test('refuses oversized bodies', async ({ request }) => {
    const res = await request.post('/api/contact', {
      form: { ...base(), messaggio: 'x'.repeat(30_000) },
      headers: json,
    });
    expect(res.status()).toBe(413);
  });

  test('never answers success without delivery', async ({ request }) => {
    const res = await request.post('/api/contact', { form: base(), headers: json });
    expect(res.status()).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });
});
